from django.db import transaction, IntegrityError
from django.db.models import Count, Sum
from django.db.models.functions import ExtractMonth
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.utils import timezone
from datetime import timedelta
from django.shortcuts import get_object_or_404
from rest_framework import viewsets, status, serializers
from rest_framework.decorators import api_view,permission_classes,action,throttle_classes
from rest_framework.permissions import AllowAny,IsAuthenticated
from rest_framework.exceptions import PermissionDenied,ValidationError
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from .serializers import *
from .judge import run_case,JudgeUnavailable
from .analytics import student_analysis,readiness

def role(u): return "admin" if u.is_superuser else u.role
def require(request,*roles):
    if role(request.user) not in roles or (not request.user.is_superuser and request.user.approval!="approved"): raise PermissionDenied("This action is not permitted for your role.")
def audit(u,action,detail=""): AuditLog.objects.create(actor=u,action=action,detail=str(detail)[:250])
def staff(request): require(request,"admin","faculty")
def owned_queryset(qs,u,field="owner"):
    return qs if role(u)=="admin" else qs.filter(**{field:u})
def ensure_question_editable(q):
    if q.assessment_set.exists(): raise ValidationError("Question is used in an assessment; create a new version instead.")
def ensure_assessment_editable(a):
    if a.assignments.filter(started_at__isnull=False).exists() or a.published: raise ValidationError("Assessment cannot be modified after it starts or results are published.")
class AuthThrottle(ScopedRateThrottle):
    def allow_request(self,request,view):
        view.throttle_scope="auth"
        return super().allow_request(request,view)
class ExecThrottle(ScopedRateThrottle):
    def allow_request(self,request,view):
        view.throttle_scope="execute"
        return super().allow_request(request,view)

@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    from django.conf import settings
    return Response({"status":"ok","judge0_configured":bool(settings.JUDGE0_URL),"ml_artifact_present":settings.ML_MODEL_PATH.is_file()})
@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthThrottle])
def register(request):
    ser=RegisterSerializer(data=request.data);ser.is_valid(raise_exception=True)
    try:
        with transaction.atomic(): user=ser.save()
    except IntegrityError: raise ValidationError("Account already exists.")
    return Response({"message":"Registration submitted. Await admin approval.","user_id":user.id},status=201)

def session_details(user, token):
    data = UserSerializer(user).data
    data["role"] = role(user)
    data["signed_in_at"] = token.created.isoformat() if token else None
    return data


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([AuthThrottle])
def login(request):
    email=request.data.get("email","")
    password=request.data.get("password","")
    if not isinstance(email,str) or not isinstance(password,str): raise ValidationError("Enter an email and password.")
    u=User.objects.filter(email__iexact=email.strip()).first()
    u=authenticate(request,username=u.username if u else email,password=password)
    if not u or (not u.is_superuser and u.approval!="approved") or (request.data.get("role") and str(request.data["role"]).lower()!=role(u)):
        raise ValidationError("Invalid credentials, role, or account not approved.")
    with transaction.atomic():
        Token.objects.filter(user=u).delete()
        token = Token.objects.create(user=u)
        audit(u, "login")
    return Response({"token": token.key, "user": session_details(u, token)})
@api_view(["POST"])
def logout(request):
    if request.auth:
        Token.objects.filter(user=request.user, key=request.auth.key).delete()
    return Response({"message":"Logged out."})
@api_view(["GET","PATCH"])
def me(request):
    require(request,"admin","faculty","student")
    if request.method=="PATCH":
        allowed={k:v for k,v in request.data.items() if k in ("first_name","last_name")}
        ser=UserSerializer(request.user,data=allowed,partial=True);ser.is_valid(raise_exception=True);ser.save()
    return Response(session_details(request.user, request.auth))

class Catalog(viewsets.ModelViewSet):
    def initial(self,request,*args,**kwargs):
        super().initial(request,*args,**kwargs)
        require(request,"admin","faculty","student") if request.method in ("GET","HEAD","OPTIONS") else require(request,"admin")
    def perform_create(self,serializer):
        x=serializer.save();audit(self.request.user,"create "+x.__class__.__name__,x.pk)
    def perform_update(self,serializer):
        x=serializer.save();audit(self.request.user,"update "+x.__class__.__name__,x.pk)
    def perform_destroy(self,instance):
        from django.db.models.deletion import ProtectedError
        try: instance.delete()
        except ProtectedError: raise ValidationError("Referenced record cannot be deleted.")
class DepartmentView(Catalog): queryset=Department.objects.all();serializer_class=DepartmentSerializer
class SectionView(Catalog): queryset=Section.objects.all();serializer_class=SectionSerializer
class LanguageView(Catalog): queryset=Language.objects.all();serializer_class=LanguageSerializer
class TopicView(Catalog): queryset=Topic.objects.select_related("language");serializer_class=TopicSerializer

class UserView(viewsets.ReadOnlyModelViewSet):
    serializer_class=UserSerializer
    def get_queryset(self):
        staff(self.request)
        u=self.request.user
        users = User.objects.select_related("department", "section")
        if role(u) == "admin":
            return users.exclude(is_superuser=True)
        if not u.department_id:
            return users.none()
        return users.filter(role="student",department=u.department,approval="approved",is_active=True)
    @action(detail=False,methods=["post"])
    def faculty(self,request):
        require(request,"admin")
        d=request.data;email=serializers.EmailField().run_validation(d.get("email")).lower()
        password=serializers.CharField(max_length=128).run_validation(d.get("password"))
        try: validate_password(password,User(email=email,username=email))
        except DjangoValidationError as e: raise ValidationError(list(e.messages))
        dept=get_object_or_404(Department,pk=d.get("department"))
        if User.objects.filter(email__iexact=email).exists(): raise ValidationError("Account already exists.")
        u=User.objects.create_user(username=email,email=email,password=password,role="faculty",approval="approved",department=dept,first_name=str(d.get("first_name",""))[:150],last_name=str(d.get("last_name",""))[:150])
        audit(request.user,"create faculty",u.id);return Response(UserSerializer(u).data,status=201)
    @action(detail=True,methods=["post"])
    def approval(self,request,pk=None):
        require(request,"admin");u=self.get_object();d=request.data
        if u.role!="student": raise ValidationError("Only students require approval.")
        approval=d.get("approval")
        if approval not in ("approved","rejected","pending"): raise ValidationError("Invalid approval value.")
        if approval=="approved":
            section=get_object_or_404(Section,pk=d.get("section"))
            u.department=section.department;u.section=section
        u.approval=approval;u.is_active=approval=="approved";u.save()
        if not u.is_active: Token.objects.filter(user=u).delete()
        audit(request.user,"student approval",u.id);return Response(UserSerializer(u).data)
    @action(detail=True,methods=["post"])
    def active(self,request,pk=None):
        require(request,"admin");u=self.get_object()
        if not isinstance(request.data.get("active"),bool):raise ValidationError("active must be boolean.")
        if u.role=="student" and u.approval!="approved" and request.data["active"]:raise ValidationError("Approve student first.")
        u.is_active=request.data["active"];u.save(update_fields=["is_active"])
        if not u.is_active:Token.objects.filter(user=u).delete()
        audit(request.user,"account status",u.id);return Response(UserSerializer(u).data)

class QuestionView(viewsets.ModelViewSet):
    serializer_class=QuestionSerializer
    def get_queryset(self):
        u=self.request.user;require(self.request,"admin","faculty","student")
        qs=Question.objects.select_related("topic__language","owner")
        if role(u)=="student":
            return (qs.filter(approved=True,practice=True) | qs.filter(assessment__assignments__student=u,assessment__assignments__started_at__isnull=False)).distinct()
        return owned_queryset(qs,u).distinct()
    def perform_create(self,ser):staff(self.request);ser.save(owner=self.request.user)
    def perform_update(self,ser):staff(self.request);ensure_question_editable(ser.instance);ser.save(approved=False)
    def perform_destroy(self,obj):staff(self.request);ensure_question_editable(obj);obj.delete()
    @action(detail=True,methods=["post"])
    def approve(self,request,pk=None):
        staff(request);q=self.get_object();ensure_question_editable(q)
        if not q.test_cases.exists(): raise ValidationError("Add test cases before approving.")
        q.approved=True;q.save(update_fields=["approved"]);audit(request.user,"question approved",q.pk)
        return Response(self.get_serializer(q).data)

class TestCaseView(viewsets.ModelViewSet):
    serializer_class=TestCaseSerializer
    def get_queryset(self):
        staff(self.request);return owned_queryset(TestCase.objects.all(),self.request.user,"question__owner")
    def validate_question(self,q):
        if role(self.request.user)!="admin" and q.owner!=self.request.user: raise PermissionDenied()
        ensure_question_editable(q)
    def perform_create(self,ser):
        staff(self.request);q=ser.validated_data["question"];self.validate_question(q)
        if q.test_cases.count()>=10: raise ValidationError("Maximum ten cases per question.")
        ser.save();Question.objects.filter(pk=q.pk).update(approved=False)
    def perform_update(self,ser):
        q=ser.instance.question;self.validate_question(q)
        if ser.validated_data.get("question",q)!=q:raise ValidationError("Cannot move case to another question.")
        ser.save();Question.objects.filter(pk=q.pk).update(approved=False)
    def perform_destroy(self,obj):
        self.validate_question(obj.question);Question.objects.filter(pk=obj.question_id).update(approved=False);obj.delete()

class AssessmentView(viewsets.ModelViewSet):
    serializer_class=AssessmentSerializer
    def get_queryset(self):
        staff(self.request);return owned_queryset(Assessment.objects.all(),self.request.user)
    def check_questions(self,ser):
        questions=ser.validated_data.get("questions",[])
        if role(self.request.user)!="admin" and any(q.owner!=self.request.user for q in questions):raise PermissionDenied("Use your own approved questions.")
    def perform_create(self,ser):staff(self.request);self.check_questions(ser);ser.save(owner=self.request.user)
    def perform_update(self,ser):ensure_assessment_editable(ser.instance);self.check_questions(ser);ser.save()
    def perform_destroy(self,obj):ensure_assessment_editable(obj);obj.delete()
    @action(detail=True,methods=["post"])
    def assign(self,request,pk=None):
        a=self.get_object();ensure_assessment_editable(a)
        ids=serializers.ListField(child=serializers.IntegerField(min_value=1),max_length=300,allow_empty=False).run_validation(request.data.get("student_ids"))
        students=User.objects.filter(pk__in=ids,role="student",approval="approved",is_active=True)
        if role(request.user)!="admin":
            if not request.user.department_id: raise PermissionDenied("Faculty department required.")
            students=students.filter(department=request.user.department)
        if students.count()!=len(set(ids)): raise ValidationError("One or more students are invalid or outside your department.")
        with transaction.atomic():
            for u in students: Assignment.objects.get_or_create(assessment=a,student=u)
        return Response({"assigned":students.count()})
    @action(detail=True,methods=["post"])
    def publish(self,request,pk=None):
        a=self.get_object()
        if not a.closes_at or a.closes_at>timezone.now():raise ValidationError("Wait until the assessment window closes before publishing.")
        if a.assignments.filter(submissions__state__in=["queued","running","error"]).exists(): raise ValidationError("Resolve pending or failed evaluations first.")
        a.published=True;a.save(update_fields=["published"]);audit(request.user,"publish results",a.pk)
        return Response({"published":True})

def assignment_for(request,pk):
    require(request,"student");return get_object_or_404(Assignment.objects.select_related("assessment"),pk=pk,student=request.user)
def live(a):
    now=timezone.now();asmt=a.assessment
    if a.completed_at or asmt.published or not asmt.opens_at or not asmt.closes_at or not (asmt.opens_at<=now<asmt.closes_at): raise ValidationError("Assessment is not open.")
    if a.started_at and now>=min(asmt.closes_at,a.started_at+timedelta(minutes=asmt.duration_minutes)):raise ValidationError("Your assessment time has ended.")
def question_for(a,question_id):
    return get_object_or_404(a.assessment.questions.filter(approved=True,topic__language__active=True),pk=question_id)
def code_value(request):
    return serializers.CharField(max_length=32000,trim_whitespace=False,allow_blank=False).run_validation(request.data.get("source_code"))

@api_view(["GET"])
def assignments(request):
    require(request,"student")
    return Response([{"id":a.pk,"assessment_id":a.assessment_id,"title":a.assessment.title,"description":a.assessment.description,"opens_at":a.assessment.opens_at,"closes_at":a.assessment.closes_at,"duration_minutes":a.assessment.duration_minutes,"started_at":a.started_at,"completed_at":a.completed_at,"published":a.assessment.published,"recovery":a.assessment.recovery} for a in Assignment.objects.filter(student=request.user).select_related("assessment")])
@api_view(["POST"])
def start(request,pk):
    with transaction.atomic():
        require(request,"student")
        a=get_object_or_404(Assignment.objects.select_for_update().select_related("assessment"),pk=pk,student=request.user);live(a)
        if not a.started_at:a.started_at=timezone.now();a.save(update_fields=["started_at"])
    return Response({"id":a.pk,"started_at":a.started_at,"deadline":min(a.assessment.closes_at,a.started_at+timedelta(minutes=a.assessment.duration_minutes)),"assessment":AssessmentSerializer(a.assessment,context={"request":request}).data})
@api_view(["GET","PUT"])
def draft(request,pk,question_id):
    a=assignment_for(request,pk);live(a)
    if not a.started_at:raise ValidationError("Start assessment first.")
    q=question_for(a,question_id)
    if request.method=="PUT":
        code=serializers.CharField(max_length=32000,allow_blank=True,trim_whitespace=False).run_validation(request.data.get("source_code"))
        CodeDraft.objects.update_or_create(assignment=a,question=q,defaults={"source_code":code})
    d=CodeDraft.objects.filter(assignment=a,question=q).first()
    return Response({"source_code":d.source_code if d else ""})
@api_view(["POST"])
@throttle_classes([ExecThrottle])
def execute(request,pk):
    a=assignment_for(request,pk);live(a)
    if not a.started_at:raise ValidationError("Start assessment first.")
    q=question_for(a,request.data.get("question_id"));code=code_value(request)
    stdin=serializers.CharField(max_length=16000,allow_blank=True,trim_whitespace=False).run_validation(request.data.get("stdin",""))
    try:
        r=run_case(code,q.topic.language.name,stdin)
        return Response({k:v for k,v in r.items() if k not in ("token","passed")})
    except JudgeUnavailable as e:return Response({"detail":str(e)},status=503)
@api_view(["POST"])
@throttle_classes([ExecThrottle])
def submit(request,pk):
    require(request,"student")
    with transaction.atomic():
        a=get_object_or_404(Assignment.objects.select_for_update().select_related("assessment"),pk=pk,student=request.user);live(a)
        if not a.started_at:raise ValidationError("Start assessment first.")
        q=question_for(a,request.data.get("question_id"));code=code_value(request)
        if a.submissions.filter(question=q,state__in=["queued","running"]).exists(): raise ValidationError("Previous submission is still being evaluated.")
        if a.submissions.filter(question=q).count()>=20:raise ValidationError("Attempt limit reached.")
        sub=Submission.objects.create(assignment=a,question=q,source_code=code)
    return Response({"submission_id":sub.pk,"state":sub.state,"message":"Evaluation queued."},status=202)
@api_view(["POST"])
def finish(request,pk):
    a=assignment_for(request,pk)
    if not a.started_at:raise ValidationError("Start assessment first.")
    if not a.completed_at:a.completed_at=timezone.now();a.save(update_fields=["completed_at"])
    return Response({"completed":True})

class SubmissionView(viewsets.ReadOnlyModelViewSet):
    serializer_class=SubmissionSerializer
    def get_queryset(self):
        u=self.request.user;require(self.request,"admin","faculty","student")
        qs=Submission.objects.select_related("assignment__assessment","question")
        if role(u)=="student":return qs.filter(assignment__student=u)
        return owned_queryset(qs,u,"assignment__assessment__owner")
    @action(detail=True,methods=["post"])
    def retry(self,request,pk=None):
        staff(request);sub=self.get_object()
        if sub.assignment.assessment.published or sub.state!="error":raise ValidationError("Only failed unpublished submissions can be retried.")
        sub.state="queued";sub.save(update_fields=["state"]);return Response({"state":"queued"})
    @action(detail=True,methods=["post"])
    def feedback(self,request,pk=None):
        staff(request);sub=self.get_object()
        if sub.state!="graded" or sub.assignment.assessment.published:raise ValidationError("Feedback may be reviewed only before publication.")
        sub.reviewed_feedback=serializers.CharField(max_length=4000).run_validation(request.data.get("feedback"));sub.save(update_fields=["reviewed_feedback"])
        return Response(self.get_serializer(sub).data)

class DiagnosticView(viewsets.ModelViewSet):
    serializer_class=DiagnosticSerializer
    def get_queryset(self):
        staff(self.request);return owned_queryset(DiagnosticLabel.objects.all(),self.request.user,"reviewed_by")
    def perform_create(self,ser):
        d=ser.validated_data;a=d["source_assessment"]
        if role(self.request.user)!="admin" and a.owner!=self.request.user:raise PermissionDenied()
        if not a.recovery or not a.published or not Submission.objects.filter(assignment__assessment=a,assignment__student=d["student"],question__topic=d["topic"],state="graded").exists():raise ValidationError("Use a published recovery/diagnostic assessment with graded evidence.")
        ser.save(reviewed_by=self.request.user)
    def perform_update(self,ser):raise ValidationError("Diagnostic labels are immutable. Delete and add a reviewed correction.")
class BenchmarkView(viewsets.ModelViewSet):
    serializer_class=BenchmarkSerializer
    def get_queryset(self):staff(self.request);return owned_queryset(Benchmark.objects.all(),self.request.user)
    def perform_create(self,ser):ser.save(owner=self.request.user)
class AuditView(viewsets.ReadOnlyModelViewSet):
    serializer_class=AuditSerializer
    def get_queryset(self):require(self.request,"admin");return AuditLog.objects.order_by("-created_at")

def analytics_student(request):
    u=request.user;require(request,"admin","faculty","student")
    if role(u)=="student":return u,None
    s=get_object_or_404(User,pk=request.query_params.get("student"),role="student")
    if role(u)=="faculty" and (not u.department_id or s.department_id!=u.department_id):raise PermissionDenied()
    return s,u if role(u)=="faculty" else None
@api_view(["GET"])
def analysis(request):
    s,f=analytics_student(request);return Response({"student_id":s.id,"topics":student_analysis(s,f),"placement_readiness":readiness(s,f)})
def score_percent(submissions):
    totals = submissions.aggregate(scored=Sum("score"), possible=Sum("question__marks"))
    if not totals["possible"] or totals["scored"] is None:
        return None
    return round(100 * totals["scored"] / totals["possible"], 1)


@api_view(["GET"])
def dashboard(request):
    u = request.user
    require(request, "admin", "faculty", "student")
    if role(u) == "student":
        assignments = Assignment.objects.filter(student=u)
        published = assignments.filter(assessment__published=True)
        # Do not reveal scores or skill information before publication.
        graded = Submission.objects.filter(assignment__in=published, state="graded")
        skills = student_analysis(u)
        benchmarks = readiness(u, skills=skills)
        return Response({
            "assigned": assignments.count(),
            "completed": assignments.filter(completed_at__isnull=False).count(),
            "published": published.count(),
            "skills": skills,
            "average_score": score_percent(graded),
            "skill_score": round(sum(x["pass_rate"] for x in skills) / len(skills), 1) if skills else None,
            "readiness": benchmarks,
        })

    assessments = owned_queryset(Assessment.objects.all(), u)
    submissions = Submission.objects.filter(assignment__assessment__in=assessments)
    graded = submissions.filter(state="graded")
    students = User.objects.filter(role="student", is_superuser=False)
    if role(u) == "faculty":
        students = students.filter(department_id=u.department_id) if u.department_id else students.none()
    data = {
        "students": students.filter(approval="approved").count(),
        "pending_students": students.filter(approval="pending").count(),
        "assessments": assessments.count(),
        "submissions": submissions.count(),
        "graded": graded.count(),
        "faculty": None,
    }
    if role(u) == "faculty":
        assigned = Assignment.objects.filter(assessment__in=assessments)
        data.update({
            "assigned_students": assigned.values("student_id").distinct().count(),
            "sections": assigned.exclude(student__section=None).values("student__section").distinct().count(),
            "questions": Question.objects.filter(owner=u).count(),
            "pending_evaluations": submissions.filter(state__in=["queued", "running"]).count(),
            "average_score": score_percent(graded),
        })
    else:
        year = timezone.localdate().year
        monthly = assessments.filter(created_at__year=year).values(
            month=ExtractMonth("created_at")
        ).annotate(total=Count("id"))
        data.update({
            "faculty": User.objects.filter(role="faculty", is_superuser=False).count(),
            "departments": Department.objects.count(),
            "languages": Language.objects.filter(active=True).count(),
            "year": year,
            "monthly": {item["month"]: item["total"] for item in monthly},
            "activity": [
                {"id": entry.pk, "action": entry.action, "date": entry.created_at,
                 "user": (entry.actor.get_full_name() or entry.actor.email) if entry.actor else "System"}
                for entry in AuditLog.objects.select_related("actor").order_by("-created_at", "-pk")[:5]
            ],
        })
    return Response(data)

@api_view(["POST"])
@throttle_classes([ExecThrottle])
def generate_question(request):
    staff(request)
    from .generative import draft_question,AIUnavailable
    topic=get_object_or_404(Topic,pk=request.data.get("topic"),language__active=True)
    difficulty=serializers.ChoiceField(choices=["Easy","Medium","Hard"]).run_validation(request.data.get("difficulty"))
    marks=serializers.IntegerField(min_value=1,max_value=100).run_validation(request.data.get("marks",10))
    try: fields=draft_question(topic,difficulty)
    except AIUnavailable as e:return Response({"detail":str(e)},status=503)
    ser=QuestionSerializer(data={**fields,"topic":topic.pk,"difficulty":difficulty,"marks":marks},context={"request":request})
    ser.is_valid(raise_exception=True);q=ser.save(owner=request.user,approved=False)
    return Response(ser.data,status=201)

@api_view(["POST"])
@throttle_classes([ExecThrottle])
def chatbot(request):
    require(request,"student")
    from .generative import complete,AIUnavailable
    message=serializers.CharField(max_length=1500).run_validation(request.data.get("message"))
    try:response=complete("You are a programming tutor. Provide concise conceptual guidance, not complete solutions to active examinations. Do not request personal information. You have no tools or access to student records.",message)
    except AIUnavailable as e:return Response({"detail":str(e)},status=503)
    return Response({"reply":response,"advisory":True})

@api_view(["POST"])
@throttle_classes([ExecThrottle])
def practice(request,pk):
    require(request,"student")
    q=get_object_or_404(Question,pk=pk,approved=True,practice=True,topic__language__active=True)
    code=code_value(request)
    cases=list(q.test_cases.all())
    try:
        rs=[(c,run_case(code,q.topic.language.name,c.stdin,c.expected_output,c.cpu_limit,c.memory_kb)) for c in cases]
    except JudgeUnavailable as e:return Response({"detail":str(e)},status=503)
    return Response({"passed":sum(r["passed"] for c,r in rs),"total":len(rs),"public_results":[{"name":c.name,"status":r["status"],"stdout":r["stdout"],"stderr":r["stderr"],"compiler_output":r["compiler_output"]} for c,r in rs if c.public],"message":"Practice result; not included in assessment marks."})
