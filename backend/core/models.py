from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Department(models.Model):
    code=models.CharField(max_length=15,unique=True)
    name=models.CharField(max_length=150)
    def __str__(self): return self.code

class Section(models.Model):
    department=models.ForeignKey(Department,on_delete=models.PROTECT)
    year=models.PositiveSmallIntegerField(validators=[MinValueValidator(1),MaxValueValidator(4)])
    name=models.CharField(max_length=15)
    class Meta:
        constraints=[models.UniqueConstraint(fields=["department","year","name"],name="unique_section")]
    def __str__(self): return f"{self.department} {self.year}{self.name}"

class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN="admin","Admin"
        FACULTY="faculty","Faculty"
        STUDENT="student","Student"
    class Approval(models.TextChoices):
        PENDING="pending","Pending"
        APPROVED="approved","Approved"
        REJECTED="rejected","Rejected"
    email=models.EmailField(unique=True)
    role=models.CharField(max_length=10,choices=Role.choices,default=Role.STUDENT)
    approval=models.CharField(max_length=10,choices=Approval.choices,default=Approval.PENDING)
    roll_number=models.CharField(max_length=30,unique=True,null=True,blank=True)
    department=models.ForeignKey(Department,on_delete=models.PROTECT,null=True,blank=True)
    section=models.ForeignKey(Section,on_delete=models.PROTECT,null=True,blank=True)

class Language(models.Model):
    name=models.CharField(max_length=20,unique=True,choices=[(x,x) for x in ["Python","Java","C"]])
    active=models.BooleanField(default=True)
    def __str__(self): return self.name

class Topic(models.Model):
    language=models.ForeignKey(Language,on_delete=models.PROTECT)
    name=models.CharField(max_length=120)
    class Meta:
        constraints=[models.UniqueConstraint(fields=["language","name"],name="unique_topic")]
    def __str__(self): return f"{self.language} / {self.name}"

class Question(models.Model):
    class Difficulty(models.TextChoices):
        EASY="Easy","Easy"
        MEDIUM="Medium","Medium"
        HARD="Hard","Hard"
    owner=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT)
    topic=models.ForeignKey(Topic,on_delete=models.PROTECT)
    title=models.CharField(max_length=200)
    description=models.TextField()
    input_format=models.TextField(blank=True)
    output_format=models.TextField(blank=True)
    constraints_text=models.TextField(blank=True)
    difficulty=models.CharField(max_length=10,choices=Difficulty.choices)
    marks=models.PositiveSmallIntegerField(default=10,validators=[MinValueValidator(1),MaxValueValidator(100)])
    approved=models.BooleanField(default=False)
    practice=models.BooleanField(default=False)
    created_at=models.DateTimeField(auto_now_add=True)

class TestCase(models.Model):
    question=models.ForeignKey(Question,related_name="test_cases",on_delete=models.CASCADE)
    name=models.CharField(max_length=120)
    stdin=models.TextField(blank=True)
    expected_output=models.TextField(blank=True)
    public=models.BooleanField(default=False)
    weight=models.PositiveSmallIntegerField(default=1,validators=[MinValueValidator(1),MaxValueValidator(100)])
    cpu_limit=models.FloatField(default=2,validators=[MinValueValidator(.1),MaxValueValidator(5)])
    memory_kb=models.PositiveIntegerField(default=128000,validators=[MinValueValidator(16000),MaxValueValidator(256000)])

class Assessment(models.Model):
    owner=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT)
    title=models.CharField(max_length=200)
    description=models.TextField(blank=True)
    instructions=models.TextField(blank=True)
    questions=models.ManyToManyField(Question)
    duration_minutes=models.PositiveIntegerField(default=60,validators=[MinValueValidator(1),MaxValueValidator(240)])
    opens_at=models.DateTimeField(null=True,blank=True)
    closes_at=models.DateTimeField(null=True,blank=True)
    published=models.BooleanField(default=False)
    recovery=models.BooleanField(default=False)
    created_at=models.DateTimeField(auto_now_add=True)

class Assignment(models.Model):
    assessment=models.ForeignKey(Assessment,on_delete=models.CASCADE,related_name="assignments")
    student=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT)
    started_at=models.DateTimeField(null=True,blank=True)
    completed_at=models.DateTimeField(null=True,blank=True)
    class Meta:
        constraints=[models.UniqueConstraint(fields=["assessment","student"],name="unique_assignment")]

class Submission(models.Model):
    class State(models.TextChoices):
        QUEUED="queued","Queued"
        RUNNING="running","Running"
        GRADED="graded","Graded"
        ERROR="error","Execution service error"
    assignment=models.ForeignKey(Assignment,on_delete=models.PROTECT,related_name="submissions")
    question=models.ForeignKey(Question,on_delete=models.PROTECT)
    source_code=models.TextField()
    state=models.CharField(max_length=10,choices=State.choices,default=State.QUEUED)
    score=models.FloatField(null=True,blank=True)
    passed=models.PositiveSmallIntegerField(default=0)
    total=models.PositiveSmallIntegerField(default=0)
    runtime=models.FloatField(default=0)
    error_count=models.PositiveSmallIntegerField(default=0)
    feedback=models.TextField(blank=True)
    reviewed_feedback=models.TextField(blank=True)
    created_at=models.DateTimeField(auto_now_add=True)
    graded_at=models.DateTimeField(null=True,blank=True)

class CaseResult(models.Model):
    submission=models.ForeignKey(Submission,related_name="case_results",on_delete=models.CASCADE)
    test_case=models.ForeignKey(TestCase,on_delete=models.PROTECT)
    token=models.CharField(max_length=120,blank=True)
    status=models.CharField(max_length=100)
    passed=models.BooleanField(default=False)
    runtime=models.FloatField(default=0)
    memory_kb=models.PositiveIntegerField(default=0)
    stdout=models.TextField(blank=True)
    stderr=models.TextField(blank=True)
    compiler_output=models.TextField(blank=True)
    class Meta:
        constraints=[models.UniqueConstraint(fields=["submission","test_case"],name="unique_case_result")]

class CodeDraft(models.Model):
    assignment=models.ForeignKey(Assignment,on_delete=models.CASCADE)
    question=models.ForeignKey(Question,on_delete=models.PROTECT)
    source_code=models.TextField(blank=True)
    updated_at=models.DateTimeField(auto_now=True)
    class Meta:
        constraints=[models.UniqueConstraint(fields=["assignment","question"],name="unique_draft")]

class DiagnosticLabel(models.Model):
    student=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT,related_name="diagnoses")
    topic=models.ForeignKey(Topic,on_delete=models.PROTECT)
    source_assessment=models.ForeignKey(Assessment,on_delete=models.PROTECT)
    needs_support=models.BooleanField()
    evidence=models.TextField()
    reviewed_by=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT,related_name="diagnostics_reviewed")
    created_at=models.DateTimeField(auto_now_add=True)
    class Meta:
        constraints=[models.UniqueConstraint(fields=["student","topic","source_assessment"],name="unique_diagnostic")]

class Benchmark(models.Model):
    owner=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.PROTECT)
    role_name=models.CharField(max_length=100)
    topic=models.ForeignKey(Topic,on_delete=models.PROTECT)
    target=models.FloatField(validators=[MinValueValidator(1),MaxValueValidator(100)])
    class Meta:
        constraints=[models.UniqueConstraint(fields=["owner","role_name","topic"],name="unique_benchmark")]

class AuditLog(models.Model):
    actor=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.SET_NULL,null=True)
    action=models.CharField(max_length=120)
    detail=models.CharField(max_length=250,blank=True)
    created_at=models.DateTimeField(auto_now_add=True)
