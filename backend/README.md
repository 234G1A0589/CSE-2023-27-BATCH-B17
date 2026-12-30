# CodePulse SRIT · Django backend

The React application is already connected. Start with [the local setup guide](../README_START_HERE.md). The following notes cover the API and optional services.

## Windows setup (PowerShell)

Install Python 3.12 or 3.13. Extract the ZIP. Open PowerShell inside **backend**, where manage.py is located.

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
.\.venv\Scripts\python.exe manage.py migrate
$env:DEMO_PASSWORD = Read-Host "Enter a strong demo password (not your real password)"
.\.venv\Scripts\python.exe manage.py seed_demo
Remove-Item Env:DEMO_PASSWORD
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

If Python 3.13 is installed, use `py -3.13`. No PowerShell activation or execution-policy change needed. Open http://127.0.0.1:8000/api/health/ to verify. Keep the server terminal open.

Local fictional accounts created using YOUR demo password: demo-admin@example.test, demo-faculty@example.test and demo-student@example.test. Admin also has access to http://127.0.0.1:8000/admin/. Seed is optional; use `manage.py createsuperuser` to create your own admin with username and email, then create faculty through the API. The seed will not overwrite existing accounts.

### Run the React frontend

Open a second PowerShell window in the bundled frontend folder.

```powershell
npm.cmd install --include=optional
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Visit http://localhost:5173/ and choose **Start Coding**. The login response and `me/` return the authenticated role. The role portal opens directly and fetches `dashboard/` in the background. The application has no route to the old API tester. The files in `frontend-integration/` are for developer reference only. The retired installer leaves files unchanged.

### Use actual MySQL

Install MySQL Server and create a dedicated local database/user using an admin account:

```sql
CREATE DATABASE codepulse CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'codepulse'@'localhost' IDENTIFIED BY 'YOUR_OWN_STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON codepulse.* TO 'codepulse'@'localhost';
```

Set DB_ENGINE=mysql, MYSQL_DATABASE=codepulse, MYSQL_USER=codepulse, MYSQL_PASSWORD, MYSQL_HOST=localhost, MYSQL_PORT=3306 in .env. Install requirements-mysql.txt instead of requirements.txt. Run migrate and seed_demo again; switching DB does not copy SQLite data. If mysqlclient installation fails, install the supported wheel / compiler tools for your Python version. The included tests use SQLite, so verify MySQL separately on your laptop.

### Judge0 CE configuration

Set JUDGE0_URL to an authorized Judge0 CE instance and configure the authentication header/token if required. IDs are configurable (Python 71, Java 62, C 50 are common examples, check your instance's /languages). No code is executed locally on Django. The adapter posts a submission, polls its token and compares status against approved expected output. Network access is requested disabled, resource limits set, and hidden output remains private. Use a trusted self-hosted instance for real student code; don't send student source to a third-party service without institutional authorization. Never use Django development server in production. Official API docs: https://ce.judge0.com/docs

In a third PowerShell at backend folder:

```powershell
.\.venv\Scripts\python.exe manage.py process_submissions
```

The worker processes queued final submissions; the run endpoint executes on Judge0 synchronously for custom input. Failure records an error, not fake marks. Faculty can retry errors. Use one worker for local demo. If interrupted while running, manually review affected running rows in Django Admin and reset to queued only after confirming no worker is still processing. No Judge0 URL is preconfigured; API intentionally reports unavailable until you configure it.

### Machine learning and AI

The original design uses assessment-generated data, no external dataset. pass rate / attempts / failed cases / runtime / difficulty form numeric features. Initially there is no trained model: a transparent rule flags topics with pass rate below 65%. Empty evidence stays empty. Faculty create later independent recovery/diagnostic assessments and add reviewed labels after publishing. Use real data; the trainer does not fabricate student records.

```powershell
.\.venv\Scripts\python.exe manage.py train_skill_model
```

The trainer requires at least 100 feature/label records, 20 students and 20 examples per class; splits by student and assesses balanced accuracy on the holdout. If data or holdout quality is insufficient it refuses to publish a model. Those thresholds are prototype choices rather than scientific guarantees. Artifact uses only locally trained trusted joblib files. Assessment marks remain deterministic test-weighted scores. Skill/recommendation and readiness are advisory. A benchmark evaluates observed coverage; no guarantee of placement.

Optional text AI: set AI_API_URL (a full OpenAI-compatible chat-completions endpoint), AI_API_KEY and AI_MODEL in .env. It is disabled by default; no automatic third-party sends. Faculty can generate draft questions, add test cases and approve them. Students can ask conceptual chatbot questions. Do not transmit personal or confidential data to the provider. The assessment feedback currently comes from test outcomes and optional faculty-reviewed text, not automated generative code evaluation. Neither provider nor real Judge0 service was connected in the tests.

## API map

Base URL: http://127.0.0.1:8000/api/ . Login returns a token. Include `Authorization: Token <token>` for authenticated calls. JSON bodies with Content-Type application/json. All IDs are numeric database record IDs, not sample frontend IDs.

| Screen(s) | API endpoint / method |
|---|---|
| Register / login / logout | POST auth/register/, auth/login/, auth/logout/ |
| Profile | GET/PATCH me/ |
| Role dashboard | GET dashboard/ |
| Admin departments, years, languages, topics | GET/POST departments/, sections/, languages/, topics/ ; PATCH/DELETE {id}/ |
| Admin student/faculty management | GET users/ ; POST users/faculty/ ; POST users/{id}/approval/ ; POST users/{id}/active/ |
| Admin reports and audit | GET dashboard/, assessments/, submissions/, analysis/?student={id}, audit-logs/ |
| Faculty question bank | GET/POST questions/ ; PATCH questions/{id}/ ; POST questions/{id}/approve/ |
| Faculty AI draft | POST questions/generate/ |
| Faculty test cases | GET/POST test-cases/ ; PATCH/DELETE test-cases/{id}/ |
| Faculty create/schedule/assign | GET/POST assessments/ ; PATCH assessments/{id}/ ; POST assessments/{id}/assign/ |
| Faculty evaluation/result publication | GET submissions/ ; POST submissions/{id}/retry/, submissions/{id}/feedback/ ; POST assessments/{id}/publish/ |
| Faculty skill recovery / diagnostic labels | POST assessments/ (recovery=true) ; GET/POST diagnostics/ |
| Benchmarks | GET/POST benchmarks/ |
| Student assigned assessments | GET my-assignments/ |
| Student start, autosave, run, submit, finish | POST my-assignments/{id}/start/ ; GET/PUT my-assignments/{id}/draft/{questionId}/ ; POST my-assignments/{id}/execute/, submit/, finish/ |
| Student results / performance history | GET submissions/ and submissions/{id}/ (scores hidden until publication) |
| Student analysis / gaps / roadmap / readiness | GET analysis/ (topic gaps, recommendations and advisory benchmark results) |
| Student approved practice | GET questions/ ; POST practice/{questionId}/ |
| Student chatbot | POST chatbot/ |

## Example requests
- auth/register/: {"email":"student@example.test","roll_number":"DEMO002","password":"your own long password"}
- auth/login/: {"email":"demo-faculty@example.test","password":"your demo password","role":"faculty"}
- users/ID/approval/: {"approval":"approved","section":1}
- users/faculty/: {"email":"new-faculty@example.test","password":"your own strong password","department":1,"first_name":"Demo"}
- questions/: {"topic":1,"title":"Sum","description":"Read two integers and print sum","input_format":"Two integers","output_format":"Sum","difficulty":"Easy","marks":10,"practice":false}
- test-cases/: {"question":1,"name":"Sample","stdin":"2 3","expected_output":"5","public":true,"weight":1}
- questions/1/approve/: {}
- assessments/: {"title":"Assessment","questions":[1],"duration_minutes":60,"opens_at":"2027-01-01T10:00:00+05:30","closes_at":"2027-01-01T12:00:00+05:30"} (choose dates appropriate for your demo)
- assessments/1/assign/: {"student_ids":[3]}
- my-assignments/1/start/: {}
- my-assignments/1/execute/: {"question_id":1,"source_code":"a,b=map(int,input().split());print(a+b)","stdin":"2 3"}
- my-assignments/1/submit/: {"question_id":1,"source_code":"a,b=map(int,input().split());print(a+b)"}
- my-assignments/1/finish/: {}
- submissions/1/feedback/: {"feedback":"Review input parsing."}
- assessments/1/publish/: {} (after window closes and evaluations complete)
- diagnostics/: {"student":3,"topic":1,"source_assessment":2,"needs_support":false,"evidence":"Later faculty-reviewed recovery assessment passed"}
- benchmarks/: {"role_name":"Junior developer","topic":1,"target":70}
- questions/generate/: {"topic":1,"difficulty":"Easy","marks":10}
- chatbot/: {"message":"Explain a for loop in Python."}
- practice/1/: {"source_code":"print(3)"}

Use IDs from GET responses, not assumed demo example IDs. Dates are timezone-aware.

## Testing and limitations

```powershell
.\.venv\Scripts\python.exe manage.py check
.\.venv\Scripts\python.exe manage.py test core -v 2
```

Tests validate registration/approval/login/logout, role and ownership permissions, question approval and locking, assessment start/draft/submit/publication, hidden cases, grading with a mocked Judge0 response, missing service handling, and rejecting ML training with insufficient data. Actual remote Judge0, AI provider and MySQL require your own configuration; no live service success or model accuracy is claimed.

The project is a working academic backend prototype, not a production deployment. Before production: scope registration to the college, add real verification/rate limiting at proxy, token expiry/rotation and secure HTTPS, student-data retention and privacy review, comprehensive MySQL/concurrency load tests, resilient worker queue, application-specific report exports, validate the ML model, and replace fixture bindings in every React screen. Use a randomly generated production DJANGO_SECRET_KEY, DEBUG=0 and restricted allowed hosts/origins.
