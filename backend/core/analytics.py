from collections import defaultdict,Counter
from django.conf import settings
from .models import Submission,Question,Benchmark

FEATURES=["pass_rate","attempts","errors","avg_runtime","avg_difficulty"]
def feature_row(rows):
    n=len(rows)
    if not n: return None
    return [sum(x.passed for x in rows)/max(1,sum(x.total for x in rows)),n,sum(x.error_count for x in rows),sum(x.runtime for x in rows)/n,sum({"Easy":1,"Medium":2,"Hard":3}[x.question.difficulty] for x in rows)/n]
def student_analysis(student,faculty=None):
    qs=Submission.objects.filter(assignment__student=student,state="graded",assignment__assessment__published=True).select_related("question__topic","question__topic__language").order_by("created_at")
    if faculty is not None: qs=qs.filter(assignment__assessment__owner=faculty)
    groups=defaultdict(list)
    for x in qs: groups[x.question.topic_id].append(x)
    model=None
    if settings.ML_MODEL_PATH.is_file():
        try:
            import joblib
            bundle=joblib.load(settings.ML_MODEL_PATH)
            if bundle["features"]==FEATURES: model=bundle["model"]
        except Exception: model=None
    result=[]
    for topic_id,rows in groups.items():
        features=feature_row(rows); topic=rows[0].question.topic
        if model is None:
            needs=features[0]<.65; method="diagnostic_rule"
        else:
            needs=bool(model.predict([features])[0]);method="random_forest"
        result.append({"topic_id":topic_id,"topic":topic.name,"language":topic.language.name,"pass_rate":round(features[0]*100,1),"attempts":features[1],"failed_cases":features[2],"avg_runtime":round(features[3],3),"needs_support":needs,"method":method,"recommended_questions":list(Question.objects.filter(topic_id=topic_id,approved=True,practice=True).values("id","title","difficulty")[:5]) if needs else []})
    return result

def readiness(student,faculty=None,*,skills=None):
    if skills is None: skills=student_analysis(student,faculty)
    scores={x["topic_id"]:x["pass_rate"] for x in skills}
    benchmarks=Benchmark.objects.select_related("topic")
    if faculty is not None: benchmarks=benchmarks.filter(owner=faculty)
    else: benchmarks=benchmarks.filter(owner__department=student.department) if student.department_id else benchmarks.none()
    roles=defaultdict(list)
    for b in benchmarks:
        score=scores.get(b.topic_id)
        roles[b.role_name].append({"topic":b.topic.name,"target":b.target,"score":score,"met":score is not None and score>=b.target})
    return [{"role":role,"coverage":round(100*sum(x["score"] is not None for x in items)/len(items),1),"readiness":round(100*sum(x["met"] for x in items)/len(items),1),"topics":items,"advisory":True} for role,items in roles.items()]
