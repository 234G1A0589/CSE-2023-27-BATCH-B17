from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import *
@admin.register(User)
class CodePulseUserAdmin(UserAdmin):
    fieldsets=UserAdmin.fieldsets+(("CodePulse",{"fields":("role","approval","roll_number","department","section")}),)
for model in [Department,Section,Language,Topic,Question,TestCase,Assessment,Assignment,Submission,CaseResult,CodeDraft,DiagnosticLabel,Benchmark,AuditLog]:
    admin.site.register(model)
