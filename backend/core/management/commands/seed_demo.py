from datetime import timedelta
from django.core.management.base import BaseCommand,CommandError
from django.utils import timezone
from django.conf import settings
from django.contrib.auth.password_validation import validate_password
from core.models import *
import os
import getpass
class Command(BaseCommand):
    help="Create local fictional demo records. Does not overwrite existing records."
    def handle(self,*args,**kwargs):
        if not settings.DEBUG:raise CommandError("Demo seed only works with DEBUG=1.")
        password=os.getenv("DEMO_PASSWORD")
        if not password:
            if User.objects.filter(username="demo-admin@example.test").exists():
                self.stdout.write("Demo accounts already exist; use the original password.")
                return
            password=getpass.getpass("Choose a strong local demo password: ")
            if password!=getpass.getpass("Confirm demo password: "):raise CommandError("Passwords do not match.")
        try: validate_password(password)
        except Exception as e: raise CommandError(str(e))
        dept,_=Department.objects.get_or_create(code="CSE",defaults={"name":"Computer Science and Engineering"})
        section,_=Section.objects.get_or_create(department=dept,year=3,name="A")
        users={}
        for r in ["admin","faculty","student"]:
            username=f"demo-{r}@example.test"
            user=User.objects.filter(username=username).first()
            if not user:
                user=User.objects.create_user(username=username,email=username,password=password,first_name="Demo",last_name=r.title(),role=r,approval="approved",department=dept,section=section if r=="student" else None,roll_number="DEMO001" if r=="student" else None,is_staff=r=="admin",is_superuser=r=="admin")
            users[r]=user
        for name in ["Python","Java","C"]:Language.objects.get_or_create(name=name)
        topic,_=Topic.objects.get_or_create(language=Language.objects.get(name="Python"),name="Arithmetic")
        q,new=Question.objects.get_or_create(owner=users["faculty"],topic=topic,title="Add two numbers",defaults={"description":"Read two integers and print their sum.","input_format":"Two space separated integers.","output_format":"Print their sum.","difficulty":"Easy","marks":10,"approved":True})
        if new:
            TestCase.objects.create(question=q,name="Sample",stdin="2 3",expected_output="5",public=True)
            TestCase.objects.create(question=q,name="Negative",stdin="-4 7",expected_output="3",public=False)
        now=timezone.now()
        a,new=Assessment.objects.get_or_create(owner=users["faculty"],title="Demo coding assessment",defaults={"opens_at":now-timedelta(minutes=5),"closes_at":now+timedelta(days=1),"duration_minutes":60})
        if new:a.questions.set([q])
        Assignment.objects.get_or_create(assessment=a,student=users["student"])
        Benchmark.objects.get_or_create(owner=users["faculty"],topic=topic,role_name="Junior developer",defaults={"target":70})
        self.stdout.write("Demo accounts: demo-admin@example.test, demo-faculty@example.test, demo-student@example.test. Existing users and assessments were not reset.")
