import time
from django.core.management.base import BaseCommand
from core.models import Submission
from core.judge import grade_submission
class Command(BaseCommand):
    help="Run a separate single Judge0 submission worker."
    def add_arguments(self,p):p.add_argument("--once",action="store_true")
    def handle(self,*args,**options):
        self.stdout.write("CodePulse evaluation worker started.")
        while True:
            pk=Submission.objects.filter(state="queued").order_by("created_at").values_list("pk",flat=True).first()
            if pk:
                result=grade_submission(pk);self.stdout.write(f"Submission {pk}: {result.state}")
            elif options["once"]:return
            else:time.sleep(2)
