"""Judge0 remote adapter. Never runs untrusted code on the Django host."""
import time
import requests
from django.conf import settings
from django.utils import timezone
from django.db import transaction
from .models import Submission,CaseResult

class JudgeUnavailable(Exception): pass
def call(method,path,**kw):
    if not settings.JUDGE0_URL: raise JudgeUnavailable("Judge0 CE is not configured.")
    headers={"Accept":"application/json"}
    if settings.JUDGE0_AUTH_TOKEN: headers[settings.JUDGE0_AUTH_HEADER]=settings.JUDGE0_AUTH_TOKEN
    try:
        r=requests.request(method,settings.JUDGE0_URL+path,headers=headers,timeout=(3,8),allow_redirects=False,**kw)
        if not 200<=r.status_code<300: raise JudgeUnavailable(f"Judge0 returned HTTP {r.status_code}.")
        return r.json()
    except (requests.RequestException,ValueError) as e: raise JudgeUnavailable("Judge0 connection or response failed.") from e

def run_case(source,language,stdin,expected=None,cpu=2,memory=128000):
    language_id=settings.JUDGE0_LANGUAGE_IDS.get(language)
    if not language_id: raise JudgeUnavailable("Unsupported Judge0 language.")
    data={"source_code":source,"language_id":language_id,"stdin":stdin,"cpu_time_limit":cpu,"wall_time_limit":min(10,cpu*3),"memory_limit":memory,"enable_network":False}
    if expected is not None: data["expected_output"]=expected
    token=call("POST","/submissions",params={"base64_encoded":"false","wait":"false"},json=data).get("token")
    if not token: raise JudgeUnavailable("Judge0 did not return a token.")
    for _ in range(20):
        res=call("GET","/submissions/"+token,params={"base64_encoded":"false","fields":"token,status,stdout,stderr,compile_output,time,memory"})
        status=res.get("status",{})
        if status.get("id") not in (1,2):
            if status.get("id") in (None,13,14): raise JudgeUnavailable("Judge0 did not complete the evaluation reliably.")
            return {"token":token,"status":str(status.get("description","Unknown"))[:100],"passed":status.get("id")==3,"runtime":float(res.get("time") or 0),"memory_kb":int(res.get("memory") or 0),"stdout":str(res.get("stdout") or "")[:10000],"stderr":str(res.get("stderr") or "")[:10000],"compiler_output":str(res.get("compile_output") or "")[:10000]}
        time.sleep(.5)
    raise JudgeUnavailable("Judge0 timed out; retry evaluation later.")

def grade_submission(submission_id):
    with transaction.atomic():
        sub=Submission.objects.select_for_update().get(pk=submission_id)
        if sub.state not in ("queued","error"): return sub
        sub.state="running";sub.save(update_fields=["state"])
    try:
        cases=list(sub.question.test_cases.all())
        if not cases: raise JudgeUnavailable("No test cases configured.")
        if len(cases)>10: raise JudgeUnavailable("A question supports at most 10 test cases.")
        results=[(c,run_case(sub.source_code,sub.question.topic.language.name,c.stdin,c.expected_output,c.cpu_limit,c.memory_kb)) for c in cases]
        weight=sum(c.weight for c,r in results)
        passed_weight=sum(c.weight for c,r in results if r["passed"])
        with transaction.atomic():
            sub=Submission.objects.select_for_update().get(pk=submission_id)
            sub.case_results.all().delete()
            for case,result in results: CaseResult.objects.create(submission=sub,test_case=case,**result)
            sub.passed=sum(r["passed"] for c,r in results);sub.total=len(results)
            sub.score=round(sub.question.marks*passed_weight/weight,2)
            sub.runtime=sum(r["runtime"] for c,r in results)
            sub.error_count=sum(not r["passed"] for c,r in results)
            sub.feedback=f"{sub.passed}/{sub.total} test cases passed. Review the problem requirements and practice {sub.question.topic.name}." if sub.passed<sub.total else "All approved test cases passed."
            sub.state="graded";sub.graded_at=timezone.now();sub.save()
    except (JudgeUnavailable,ValueError,TypeError):
        sub.state="error";sub.feedback="Execution service unavailable. No marks were assigned; faculty may retry.";sub.save(update_fields=["state","feedback"])
    return sub
