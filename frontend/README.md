# CodePulse SRIT frontend

Follow [the setup guide](../README_START_HERE.md) and keep Django running. Open the React app at http://localhost:5173/.

- `src/Home.jsx`, `src/homeMotion.css` and `src/useHomeMotion.js` use native scrolling and CSS animations. The progress ring updates independently of React rendering. Moving rows pause off screen and resume near the viewport. The hero keeps its letter entrance. Other headings animate as a whole. Scroll-driven side cards use the browser's animation timeline where supported. The homepage no longer loads Lenis or GSAP.
- `src/AuthModal.jsx` handles login, student registration and in-form feedback.
- `src/api.js` handles server requests and tab-scoped tokens. `src/useSession.js` restores the account through `me/`.
- `src/App.jsx` protects all three role layouts and redirects signed-in users to their own dashboards. The dashboard components load immediately. Other screens are loaded on demand.
- `src/useDashboard.js` fetches overview data. Each dashboard lets users switch between the original sample content and their own overview. Demo users start with the sample view.
- `src/tools/QuickTools.jsx` opens the sidebar panel with **Ctrl+K** or **Cmd+K**. Page search and pinning use the current role's navigation menu. Personal tasks and the focus timer use per-account browser storage in `src/tools/useTools.js`.
- `src/admin/StudentAccounts.jsx` supports live student approvals. The sample roster remains independent.
- `src/student/StudentChat.jsx` uses the optional chat endpoint. Configure the AI key only in the backend environment.

Run `npm.cmd run lint` and `npm.cmd run build` from this folder. See [verification](../TEST_RESULTS.md) for the optional browser tests.
