from datetime import timedelta
from unittest.mock import patch
from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import override_settings
from django.utils import timezone
from rest_framework.test import APITestCase
from .models import *
from .judge import grade_submission
from .analytics import student_analysis
class CodePulseTests(APITestCase):
    @classmethod
    def setUpTestData(cls):
        cls.dept=Department.objects.create(code="CSE",name="CSE")
        cls.sec=Section.objects.create(department=cls.dept,year=3,name="A")
        cls.pw="Testing-Strong-Pass-123"
        cls.a=User.objects.create_user(username="admin",email="admin@example.test",password=cls.pw,role="admin",approval="approved")
        cls.f=User.objects.create_user(username="faculty",email="faculty@example.test",password=cls.pw,role="faculty",approval="approved",department=cls.dept)
        cls.s=User.objects.create_user(username="student",email="student@example.test",password=cls.pw,role="student",approval="approved",department=cls.dept,section=cls.sec)
        cls.other=User.objects.create_user(username="other",email="other@example.test",password=cls.pw,role="student",approval="approved")
        cls.lang=Language.objects.create(name="Python")
        cls.topic=Topic.objects.create(language=cls.lang,name="Arrays")
        cls.q=Question.objects.create(owner=cls.f,topic=cls.topic,title="Sum",description="Sum integers",difficulty="Easy",marks=20,approved=True)
        cls.c1=TestCase.objects.create(question=cls.q,name="Public",stdin="1 2",expected_output="3",public=True)
        cls.c2=TestCase.objects.create(question=cls.q,name="Hidden",stdin="777 888",expected_output="1665")
        now=timezone.now()
        cls.ass=Assessment.objects.create(owner=cls.f,title="Demo",opens_at=now-timedelta(hours=1),closes_at=now+timedelta(hours=1))
        cls.ass.questions.add(cls.q)
        cls.assignment=Assignment.objects.create(assessment=cls.ass,student=cls.s)
    def login_as(self,u):
        self.client.force_authenticate(user=u)
    def test_register_and_approval(self):
        r=self.client.post("/api/auth/register/",{"email":"new@example.test","roll_number":"DEMO002","password":self.pw});self.assertEqual(r.status_code,201,r.data)
        uid=r.data["user_id"]
        self.assertFalse(User.objects.get(pk=uid).is_active)
        self.assertEqual(self.client.post("/api/auth/login/",{"email":"new@example.test","password":self.pw}).status_code,400)
        self.login_as(self.a);r=self.client.post(f"/api/users/{uid}/approval/",{"approval":"approved","section":self.sec.pk});self.assertEqual(r.status_code,200,r.data)
        self.client.force_authenticate(user=None)
        r=self.client.post("/api/auth/login/",{"email":"new@example.test","password":self.pw,"role":"student"});self.assertEqual(r.status_code,200,r.data)
        self.client.credentials(HTTP_AUTHORIZATION="Token "+r.data["token"])
        self.assertEqual(self.client.get("/api/me/").data["role"],"student")
        self.assertEqual(self.client.post("/api/auth/logout/").status_code,200)
        self.assertEqual(self.client.get("/api/me/").status_code,401)
    def test_role_and_ownership(self):
        self.login_as(self.s)
        self.assertEqual(self.client.post("/api/departments/",{"code":"IT","name":"IT"}).status_code,403)
        self.assertEqual(self.client.get("/api/test-cases/").status_code,403)
        self.assertEqual(self.client.get("/api/assessments/").status_code,403)
        self.login_as(self.other)
        self.assertEqual(self.client.post(f"/api/my-assignments/{self.assignment.pk}/start/").status_code,404)
        self.login_as(self.f)
        self.assertEqual(self.client.get("/api/users/").status_code,200)
        ids=[u["id"] for u in self.client.get("/api/users/").data]
        self.assertNotIn(self.other.pk,ids)
    def test_assessment_lifecycle(self):
        self.login_as(self.s)
        start=self.client.post(f"/api/my-assignments/{self.assignment.pk}/start/")
        self.assertEqual(start.status_code,200,start.data)
        self.assertNotIn("1665",str(start.data))
        self.assertNotIn("777 888",str(start.data))
        r=self.client.put(f"/api/my-assignments/{self.assignment.pk}/draft/{self.q.pk}/",{"source_code":"print(3)"})
        self.assertEqual(r.status_code,200,r.data);self.assertEqual(r.data["source_code"],"print(3)")
        r=self.client.post(f"/api/my-assignments/{self.assignment.pk}/submit/",{"question_id":self.q.pk,"source_code":"print(3)"})
        self.assertEqual(r.status_code,202,r.data);sub_id=r.data["submission_id"]
        def mocked(*args,**kw):
            passed=args[2]=="1 2"
            return {"token":"fake-token","status":"Accepted" if passed else "Wrong Answer","passed":passed,"runtime":.02,"memory_kb":2000,"stdout":"3","stderr":"","compiler_output":""}
        with patch("core.judge.run_case",side_effect=mocked):sub=grade_submission(sub_id)
        self.assertEqual(sub.state,"graded");self.assertEqual(sub.score,10)
        r=self.client.get(f"/api/submissions/{sub_id}/");self.assertNotIn("score",r.data)
        self.login_as(self.f)
        self.assertEqual(self.client.post(f"/api/assessments/{self.ass.pk}/publish/").status_code,400)
        Assessment.objects.filter(pk=self.ass.pk).update(closes_at=timezone.now()-timedelta(seconds=1))
        self.assertEqual(self.client.post(f"/api/assessments/{self.ass.pk}/publish/").status_code,200)
        self.login_as(self.s)
        r=self.client.get(f"/api/submissions/{sub_id}/");self.assertEqual(r.data["score"],10)
        hidden=[case for case in r.data["case_results"] if case["test_case"]==self.c2.pk][0]
        self.assertNotIn("stdout",hidden); self.assertNotIn("1665",str(r.data))
        result=self.client.get("/api/analysis/").data
        self.assertEqual(result["topics"][0]["pass_rate"],50)
        self.assertTrue(result["topics"][0]["needs_support"])
    @override_settings(JUDGE0_URL="")
    def test_missing_judge_is_not_fake_success(self):
        self.login_as(self.s)
        self.client.post(f"/api/my-assignments/{self.assignment.pk}/start/")
        r=self.client.post(f"/api/my-assignments/{self.assignment.pk}/execute/",{"question_id":self.q.pk,"source_code":"print(3)"})
        self.assertEqual(r.status_code,503,r.data)
        sub=Submission.objects.create(assignment=self.assignment,question=self.q,source_code="print(3)")
        result=grade_submission(sub.pk)
        self.assertEqual(result.state,"error");self.assertIsNone(result.score)
    def test_training_refuses_empty_dataset(self):
        with self.assertRaises(CommandError):call_command("train_skill_model")
    def test_question_lock_and_creator(self):
        self.login_as(self.f)
        r=self.client.patch(f"/api/questions/{self.q.pk}/",{"title":"New"})
        self.assertEqual(r.status_code,400,r.data)
        r=self.client.post("/api/questions/",{"topic":self.topic.pk,"title":"Draft","description":"Practice","difficulty":"Easy","marks":10})
        self.assertEqual(r.status_code,201,r.data);self.assertFalse(r.data["approved"])
        qid=r.data["id"]
        self.assertEqual(self.client.post(f"/api/questions/{qid}/approve/").status_code,400)
        cr=self.client.post("/api/test-cases/",{"question":qid,"name":"one","stdin":"","expected_output":"1","public":True})
        self.assertEqual(cr.status_code,201,cr.data)
        self.assertEqual(self.client.post(f"/api/questions/{qid}/approve/").status_code,200)
    @override_settings(AI_API_URL="",AI_API_KEY="",AI_MODEL="")
    def test_no_ai_config_returns_explicit_error(self):
        self.login_as(self.f)
        r=self.client.post("/api/questions/generate/",{"topic":self.topic.pk,"difficulty":"Easy"})
        self.assertEqual(r.status_code,503,r.data)

    def test_portal_identity_and_role_specific_counts(self):
        for account in [self.a, self.f, self.s]:
            with self.subTest(role=account.role):
                login = self.client.post("/api/auth/login/", {
                    "email": account.email, "password": self.pw, "role": account.role,
                })
                self.assertEqual(login.status_code, 200)
                self.assertEqual(login.data["user"]["role"], account.role)
                self.client.credentials(HTTP_AUTHORIZATION="Token " + login.data["token"])
                self.assertEqual(self.client.get("/api/me/").data, login.data["user"])
                result = self.client.get("/api/dashboard/")
                self.assertEqual(result.status_code, 200)
                if account == self.a:
                    self.assertEqual(result.data["languages"], 1)
                    self.assertEqual(result.data["departments"], 1)
                    self.assertEqual(result.data["activity"][0]["action"], "login")
                elif account == self.f:
                    self.assertEqual(result.data["assigned_students"], 1)
                    self.assertEqual(result.data["sections"], 1)
                    self.assertEqual(result.data["questions"], 1)
                    self.assertNotIn("activity", result.data)
                else:
                    self.assertEqual(login.data["user"]["section_name"], "A")
                    self.assertEqual(result.data["assigned"], 1)
                    self.assertNotIn("students", result.data)
                    self.assertNotIn("activity", result.data)
                self.assertEqual(self.client.post("/api/auth/logout/").status_code, 200)
                self.assertEqual(self.client.get("/api/dashboard/").status_code, 401)
                self.client.credentials()

    def test_invalid_role_and_unpublished_dashboard(self):
        wrong = self.client.post("/api/auth/login/", {
            "email": self.s.email, "password": self.pw, "role": "faculty",
        })
        self.assertEqual(wrong.status_code, 400)
        self.assertNotIn("token", wrong.data)
        self.login_as(self.s)
        Submission.objects.create(assignment=self.assignment, question=self.q, source_code="pass",
                                  state="graded", score=16, passed=1, total=2)
        data = self.client.get("/api/dashboard/").data
        self.assertIsNone(data["average_score"])
        self.assertIsNone(data["skill_score"])
        self.assertEqual(data["skills"], [])
        self.ass.published = True
        self.ass.save()
        data = self.client.get("/api/dashboard/").data
        self.assertEqual(data["average_score"], 80)
        self.assertEqual(data["skill_score"], 50)
