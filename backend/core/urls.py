from django.urls import path,include
from rest_framework.routers import DefaultRouter
from . import views as v
router=DefaultRouter()
for name,view in [("departments",v.DepartmentView),("sections",v.SectionView),("languages",v.LanguageView),("topics",v.TopicView),("users",v.UserView),("questions",v.QuestionView),("test-cases",v.TestCaseView),("assessments",v.AssessmentView),("submissions",v.SubmissionView),("diagnostics",v.DiagnosticView),("benchmarks",v.BenchmarkView),("audit-logs",v.AuditView)]:router.register(name,view,basename=name)
urlpatterns=[path("questions/generate/",v.generate_question),path("chatbot/",v.chatbot),path("practice/<int:pk>/",v.practice),path("health/",v.health),path("auth/register/",v.register),path("auth/login/",v.login),path("auth/logout/",v.logout),path("me/",v.me),path("dashboard/",v.dashboard),path("analysis/",v.analysis),path("my-assignments/",v.assignments),path("my-assignments/<int:pk>/start/",v.start),path("my-assignments/<int:pk>/draft/<int:question_id>/",v.draft),path("my-assignments/<int:pk>/execute/",v.execute),path("my-assignments/<int:pk>/submit/",v.submit),path("my-assignments/<int:pk>/finish/",v.finish),path("",include(router.urls))]
