# CodePulse SRIT verification

## Results

| Check | Result |
| --- | --- |
| React production build and ESLint | Passed |
| Django system checks and migration consistency | Passed |
| Django tests on SQLite | 9 passed |
| Chromium login and routing | Admin, Faculty and Student passed |
| Sidebar navigation | 14 Admin, 18 Faculty and 16 Student destinations opened |
| Registration | New account blocked until the admin selected a section and approved it in React |
| Account switching | Local roadmap progress stayed with the signed-in student |
| Invalid session | The login form reopened and the invalid token was removed |
| Student tutor | Roadmap question prefill and the unconfigured-provider message passed |
| Quick Tools | Role-specific page search, keyboard navigation, pin and unpin passed |
| Tasks | Create, edit, overdue label, page link, complete, reopen and delete passed |
| Focus | Start, reload, pause, resume and reset passed |
| Browser storage | Pins and tasks survived reload. Faculty and student tools stayed separate. |
| Small screen | The new task form fit a 375 px viewport without horizontal scrolling |
| Homepage scrolling | Wheel reversal, progress ring, navigation links, back to top, mobile swipe, reduced motion and login overlay checked |
| Portal scrolling | Dashboard, independent sidebar and scroll reset on navigation checked on all three roles |

## Scroll performance

In a local Chromium production build, the previous Quick Tools homepage committed 132 React updates during a scripted 130-step scroll. The new build committed zero during the same traversal. The number of running animations at the top of the page after the intro dropped from 88 to 4. Actual frame rates and smoothness depend on the device, browser and scrolling preferences.

The comparison used a 1366 × 820 viewport with normal motion, a quiet page after the intro and blocked external network assets. A React DevTools commit counter tracked updates while scrolling from 360 px to the bottom in 130 requests on consecutive animation frames. The count of running animations came from the browser's Web Animations API. Text and link destinations matched across the six homepage sections.

## Test environment

The browser checks used local Django, SQLite and Chromium on Linux. The tests checked the URL changes after login, dashboard identity, all sidebar destinations, protected deep links, reload, wrong-role access, old bookmarks, logout and browser Back. The regular home animation and a phone-sized viewport were also checked. Opening each screen does not test every action in it.

The Windows launchers were reviewed only. MySQL, a live AI provider, remote Judge0 and real-data ML accuracy remain unverified. Sample screen actions, including profile edits, are local demonstrations.

## Repeat the checks

From the backend folder, use your virtual environment to run `python manage.py check`, `python manage.py makemigrations --check --dry-run` and `python manage.py test`. From the frontend folder, run `npm.cmd run lint` and `npm.cmd run build`.

The optional browser tests use both local servers and the demo accounts. Run them only against a local demo since signing in rotates the demo tokens. From the extracted project root, with both servers running, use a separate terminal.

```powershell
.\backend\.venv\Scripts\python.exe -m pip install playwright
.\backend\.venv\Scripts\python.exe -m playwright install chromium
.\backend\.venv\Scripts\python.exe tests\check_scroll.py
.\backend\.venv\Scripts\python.exe tests\check_login.py
.\backend\.venv\Scripts\python.exe tests\check_tools.py
```

Enter the password chosen during local setup when prompted. The tests exercise navigation and the optional Quick Tools panel in temporary browser profiles. They create no student registrations. The separate registration check is covered at the API level by Django tests.
