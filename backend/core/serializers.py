from rest_framework import serializers as s
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import get_user_model
from django.db import transaction
from django.core.exceptions import ValidationError as DjangoValidationError
from .models import *
User=get_user_model()

class UserSerializer(s.ModelSerializer):
    full_name=s.SerializerMethodField()
    department_code=s.CharField(source="department.code",read_only=True,default=None)
    department_name=s.CharField(source="department.name",read_only=True,default=None)
    year=s.IntegerField(source="section.year",read_only=True,default=None)
    section_name=s.CharField(source="section.name",read_only=True,default=None)
    class Meta:
        model=User
        fields=["id","email","first_name","last_name","full_name","department_code","department_name","year","section_name","role","roll_number","department","section","approval","is_active","date_joined"]
        read_only_fields=["id","role","email","roll_number","approval","is_active","date_joined"]
    def get_full_name(self,u): return u.get_full_name() or u.email

class RegisterSerializer(s.Serializer):
    email=s.EmailField()
    roll_number=s.CharField(max_length=30)
    password=s.CharField(write_only=True,max_length=128)
    def validate(self,d):
        d["email"]=d["email"].lower()
        d["roll_number"]=d["roll_number"].upper()
        if User.objects.filter(email__iexact=d["email"]).exists() or User.objects.filter(roll_number=d["roll_number"]).exists():
            raise s.ValidationError("That account or roll number is already registered.")
        try: validate_password(d["password"],User(email=d["email"],username=d["email"]))
        except DjangoValidationError as e: raise s.ValidationError(list(e.messages))
        return d
    def create(self,d):
        return User.objects.create_user(username=d["email"],role="student",approval="pending",is_active=False,**d)

class DepartmentSerializer(s.ModelSerializer):
    class Meta: model=Department;fields="__all__"
class SectionSerializer(s.ModelSerializer):
    class Meta: model=Section;fields="__all__"
class LanguageSerializer(s.ModelSerializer):
    class Meta: model=Language;fields="__all__"
class TopicSerializer(s.ModelSerializer):
    language_name=s.CharField(source="language.name",read_only=True)
    class Meta: model=Topic;fields="__all__"
class TestCaseSerializer(s.ModelSerializer):
    class Meta: model=TestCase;fields="__all__"
class PublicCaseSerializer(s.ModelSerializer):
    class Meta: model=TestCase;fields=["id","name","stdin","expected_output"]
class QuestionSerializer(s.ModelSerializer):
    language=s.CharField(source="topic.language.name",read_only=True)
    topic_name=s.CharField(source="topic.name",read_only=True)
    test_cases=s.SerializerMethodField()
    class Meta:
        model=Question
        fields="__all__"
        read_only_fields=["owner","approved","created_at"]
    def get_test_cases(self,obj):
        u=self.context["request"].user
        qs=obj.test_cases.all()
        if u.role=="student" and not u.is_superuser: return PublicCaseSerializer(qs.filter(public=True),many=True).data
        return TestCaseSerializer(qs,many=True).data
class AssessmentSerializer(s.ModelSerializer):
    question_details=s.SerializerMethodField()
    class Meta:
        model=Assessment
        fields="__all__"
        read_only_fields=["owner","published","created_at"]
    def get_question_details(self,obj):
        return QuestionSerializer(obj.questions.all(),many=True,context=self.context).data
    def validate(self,d):
        a=self.instance
        start=d.get("opens_at",a.opens_at if a else None)
        end=d.get("closes_at",a.closes_at if a else None)
        if (start is None)!=(end is None) or (start and end<=start): raise s.ValidationError("Provide a start and a later end, or leave both blank.")
        qs=d.get("questions")
        if qs is not None and (not qs or any(not q.approved or not q.test_cases.exists() or not q.topic.language.active for q in qs)):
            raise s.ValidationError("Select approved questions with test cases and active languages.")
        return d

class AssignmentSerializer(s.ModelSerializer):
    assessment_title=s.CharField(source="assessment.title",read_only=True)
    class Meta: model=Assignment;fields="__all__";read_only_fields=["started_at","completed_at"]
class SubmissionSerializer(s.ModelSerializer):
    question_title=s.CharField(source="question.title",read_only=True)
    published=s.BooleanField(source="assignment.assessment.published",read_only=True)
    case_results=s.SerializerMethodField()
    class Meta: model=Submission;fields="__all__";read_only_fields=[f.name for f in Submission._meta.fields]
    def get_case_results(self,obj):
        u=self.context["request"].user
        qs=obj.case_results.all()
        if u.role=="student" and not u.is_superuser:
            if not obj.assignment.assessment.published: return []
            return [{"test_case":r.test_case_id,"status":r.status,"passed":r.passed,"runtime":r.runtime,"memory_kb":r.memory_kb,**({"stdout":r.stdout,"stderr":r.stderr,"compiler_output":r.compiler_output} if r.test_case.public else {})} for r in qs]
        return list(qs.values("test_case_id","status","passed","runtime","memory_kb","stdout","stderr","compiler_output"))
    def to_representation(self,obj):
        d=super().to_representation(obj)
        if self.context["request"].user.role=="student" and not self.context["request"].user.is_superuser and not obj.assignment.assessment.published:
            for key in ["score","passed","total","runtime","error_count","feedback","reviewed_feedback","graded_at"]: d.pop(key,None)
        return d
class DiagnosticSerializer(s.ModelSerializer):
    class Meta: model=DiagnosticLabel;fields="__all__";read_only_fields=["reviewed_by","created_at"]
class BenchmarkSerializer(s.ModelSerializer):
    topic_name=s.CharField(source="topic.name",read_only=True)
    class Meta: model=Benchmark;fields="__all__";read_only_fields=["owner"]
class AuditSerializer(s.ModelSerializer):
    class Meta: model=AuditLog;fields="__all__"
