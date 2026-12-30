# **CSE-2023-27-BATCH-B17**

## CodePulse SRIT · Smooth scrolling, direct login and Quick Tools

**AI Powered Coding Assessment & Skill Analysis Platform** · SRIT · Batch B17

React frontend in `frontend/`, Django backend in `backend/`, browser tests in `tests/`. See the [backend guide](backend/README.md), [verification results](TEST_RESULTS.md), and [frontend guide](frontend/README.md).

Open the React site at **http://localhost:5173/**. Choose **Start Coding**, select your role and sign in. Django verifies the account and the app opens its dashboard directly. The server on port 8000 runs in the background.

| Choose | Demo email | Opens |
| --- | --- | --- |
| Admin | demo-admin@example.test | `/admin/dashboard` |
| Faculty | demo-faculty@example.test | `/faculty/dashboard` |
| Student | demo-student@example.test | `/student/dashboard` |

The three demo accounts use the password you choose in setup. There is no universal password in the ZIP.

## Scrolling

Wheel, touchpad and touch scrolling follow your browser's speed and momentum. Try **Explore Platform**, **Features** and the circular **Scroll to top** button for smooth section navigation. The app respects the device's reduced-motion preference. Animated rows pause outside the viewport. The dashboard and sidebar scroll independently, and opening a new portal page starts at the top.

## Quick Tools

Sign in and select **Quick Tools** near the top of the sidebar or press **Ctrl+K** (**Cmd+K** on Mac). Press **Esc** to close it.

- **Pages** searches the pages available to your role. Star a page to pin it. Try typing “practice” as a student, then press Enter to open Practice Questions.
- **Tasks** lets you add, edit, complete and delete tasks. Add an optional due date or a link to a page. For example, a faculty member can link “Check edge cases” to Manage Test Cases.
- **Focus** runs for 15, 25 or 45 minutes. Pause, resume or reset it at any time. Closing the panel or refreshing the page keeps the countdown going.

Pins, tasks, timer and dashboard preferences stay in this browser for the current account. They do not sync to other devices. Clearing site data removes them. Avoid adding sensitive details on shared computers. Quick Tools stays hidden on the student Attend Assessment and Skill Recovery screens.

Demo dashboards start in **Sample data** so you can see the original examples. Choose **My account** for the signed-in user's overview. Other accounts start in **My account**. The dashboard remembers your choice.

## 1. Extract or upgrade

Use **Extract All** and open the folder containing the four Windows launchers. Run the launchers from the extracted folder.

**Already running the Quick Tools or Direct Login ZIP?** If you haven't customized its source, stop the frontend, back up its `frontend/src` folder and replace it with the new `frontend/src` folder. Restart **03_START_FRONTEND.bat** and refresh with **Ctrl+F5**. There are no new packages or database changes. If you made edits, merge the folders to keep your changes.

**Already using the previous project on this computer?** Stop the old servers and extract this version into a separate folder. To keep your accounts and passwords, copy your existing `backend/db.sqlite3` into the new `backend` folder **before** running setup. Keep a backup. Copy your existing `backend/.env` and `frontend/.env` privately if you customized them. MySQL users can keep their existing database settings and follow the MySQL instructions in `backend/README.md`. A fresh SQLite setup creates its own accounts.

## 2. Check prerequisites

Use Python 3.12 or 3.13 and a recent Node.js LTS, such as Node 22.12+ or 24. Vite requires at least 20.19 in the Node 20 series. For example, upgrade Node 20.18 before setup.

```powershell
py -0p
node -v
npm.cmd -v
```

If needed, install with `winget install --id Python.Python.3.12 --exact` and `winget install --id OpenJS.NodeJS.LTS --exact`. Reopen the terminal after installation.

## 3. Start on Windows

1. Run **01_SETUP_WINDOWS.bat** once in the new folder. It installs dependencies, runs migrations and creates demo records. Choose a local test password if prompted. Existing demo accounts keep their original password.
2. Run **02_START_BACKEND.bat** and leave it open.
3. Run **03_START_FRONTEND.bat** and leave it open.
4. Visit **http://localhost:5173/** and sign in with a matching role and email from the table. On later runs, start just the two servers.

## Sign-in and registration

- A successful sign-in uses the role in the server response. Refresh preserves authorized pages. Other roles’ URLs and obsolete links lead to your own dashboard. Logout returns to the login form. Open a fresh tab and sign in again if you close the original tab.
- To create a student, choose **Start Coding → Register as Student**. Enter a unique roll number, email and password. Then sign in as Admin and open **Manage Students → Student accounts → Review**. Choose a section and select **Confirm approval**. The new student can now sign in. The **Sample roster** option keeps the original demonstration separate.
- For a connection error, start both servers and check the addresses above. If the browser still shows an old page, close the old server windows, restart the new project and press Ctrl+F5.
- If sign-in fails, check the role, email, local password and approval. A new login to the same account replaces its previous token. Repeated attempts can trigger the existing one-minute rate limit.

## What uses the database

- The sidebar identity, profile identity, role validation, registration and student approvals use Django. On **My account**, the greeting and overview cards use Django data. Admin activity and the monthly assessment chart also use Django records in this view.
- All three roles can switch between **My account** and **Sample data** on the same dashboard. A dash represents an unavailable metric. Student scores use published graded submissions. Average score divides earned marks by available marks across submissions. Skill score averages the per-topic test pass rates. Readiness uses the first benchmark role with observed work and identifies the role above the cards.
- Detailed pages marked **Sample data**, sample analytics, profile edits and practice workspaces retain their original demonstration behavior. Editing those examples does not change Django records. Local practice, attempts, roadmap tasks and preferences are separated by student ID in this browser. Old shared demonstration keys are left untouched because they have no verified owner.
- The student chatbot opens from the sidebar, dashboard and learning roadmap. An AI provider is optional. With no provider, the app offers a practice link. Personal data, API keys and real student source code should be kept private.

## Manual commands (if you prefer PowerShell)

Open PowerShell in the extracted root. Run the commands in order.

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py seed_demo
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

Use `py -3.13` instead if that is your installed version. Keep this terminal open.

Open a **second PowerShell** in the extracted root:

```powershell
cd frontend
npm.cmd install --include=optional
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open http://localhost:5173/ and log in. After the first setup, only start the two servers. There is no need to install dependencies again. Stop a server with Ctrl+C. If port 8000 or 5173 is occupied, close the previous server before starting this one. If you deliberately change the backend port, update VITE_API_BASE_URL in frontend/.env. If you change the frontend port, include it in backend/.env CORS_ALLOWED_ORIGINS and restart both.

## 4. Optional services

SQLite is the default. Login, the dashboard and student approvals work without any external services.

- **MySQL** requires a database and account, `DB_ENGINE=mysql`, the `MYSQL_*` settings and `requirements-mysql.txt`. See `backend/README.md`. SQLite records do not transfer automatically.
- **Judge0 CE** requires an authorized URL, credentials and language IDs in `backend/.env`. Restart the backend and run **04_START_JUDGE_WORKER.bat** for queued API submissions.
- **Random Forest** training uses `python manage.py train_skill_model` with enough independently reviewed data. The project uses diagnostic rules until a suitable model exists.
- **AI** requires `AI_API_URL`, `AI_API_KEY` and `AI_MODEL` in the backend environment. Restart the backend. Chat questions are sent to that configured provider only when the user asks.

See `backend/README.md` for the REST endpoints and `TEST_RESULTS.md` for verification and limitations. This bundle is for local academic development.
