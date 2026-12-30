from django.core.management.base import BaseCommand,CommandError
from django.conf import settings
from django.utils import timezone
from core.models import DiagnosticLabel,Submission
from core.analytics import FEATURES,feature_row
class Command(BaseCommand):
    help="Train a Random Forest on prior platform evidence and later reviewed labels."
    def handle(self,*args,**opts):
        import joblib
        from sklearn.ensemble import RandomForestClassifier
        from sklearn.model_selection import GroupShuffleSplit
        from sklearn.metrics import balanced_accuracy_score
        X=[];y=[];groups=[]
        for label in DiagnosticLabel.objects.select_related("source_assessment"):
            baseline=label.source_assessment.opens_at
            if baseline is None:continue
            rows=list(Submission.objects.filter(assignment__student=label.student,question__topic=label.topic,state="graded",assignment__assessment__published=True,graded_at__lt=baseline).exclude(assignment__assessment=label.source_assessment).select_related("question"))
            features=feature_row(rows)
            if features is not None:X.append(features);y.append(int(label.needs_support));groups.append(label.student_id)
        if len(X)<100 or len(set(groups))<20 or min(y.count(0),y.count(1))<20:raise CommandError("Insufficient reviewed data: need >=100 examples, >=20 students and >=20 labels per class. Keep diagnostic rules.")
        split=GroupShuffleSplit(n_splits=1,test_size=.25,random_state=42)
        train,test=next(split.split(X,y,groups))
        if len({y[i] for i in train})<2 or len({y[i] for i in test})<2:raise CommandError("Both training and holdout need both classes.")
        model=RandomForestClassifier(n_estimators=150,max_depth=8,min_samples_leaf=4,random_state=42,class_weight="balanced")
        model.fit([X[i] for i in train],[y[i] for i in train])
        score=balanced_accuracy_score([y[i] for i in test],model.predict([X[i] for i in test]))
        if score<.65:raise CommandError(f"Holdout balanced accuracy {score:.3f} below prototype threshold .65; keep rules.")
        path=settings.ML_MODEL_PATH;path.parent.mkdir(parents=True,exist_ok=True)
        tmp=path.with_suffix(".tmp")
        joblib.dump({"model":model,"features":FEATURES,"balanced_accuracy":score,"training_examples":len(train),"holdout_examples":len(test),"trained_at":timezone.now().isoformat()},tmp);tmp.replace(path)
        self.stdout.write(f"Model saved; grouped holdout balanced accuracy {score:.3f}. This is not a production validation.")
