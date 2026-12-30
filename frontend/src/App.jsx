import { dashboardPath } from "./api";
import useSession from "./useSession";
import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import {
  Routes,
  Route,
  Outlet,
  Navigate,
  useLocation,
} from "react-router-dom";

import Sidebar from "./Sidebar";
import AdminDashboard from "./admin/AdminDashboard";
import FacultyDashboard from "./faculty/FacultyDashboard";
import StudentDashboard from "./student/StudentDashboard";

// Keep all three sign-in destinations ready. Other pages load on demand.
const Home = lazy(() => import("./Home"));

// ================= ADMIN IMPORTS =================

const ManageDepartments = lazy(() => import("./admin/ManageDepartments"));
const ManageFaculty = lazy(() => import("./admin/ManageFaculty"));
const ManageYearsSections = lazy(() => import("./admin/ManageYearsSections"));
const ManageStudents = lazy(() => import("./admin/ManageStudents"));
const ManageLanguages = lazy(() => import("./admin/ManageLanguages"));
const ManageTopics = lazy(() => import("./admin/ManageTopics"));
const ViewAssessments = lazy(() => import("./admin/ViewAssessments"));
const ViewSubmissions = lazy(() => import("./admin/ViewSubmissions"));
const SkillAnalysis = lazy(() => import("./admin/SkillAnalysis"));
const PlacementReadiness = lazy(() => import("./admin/PlacementReadiness"));
const Reports = lazy(() => import("./admin/Reports"));
const AuditLogs = lazy(() => import("./admin/AuditLogs"));
const AdminProfile = lazy(() => import("./admin/AdminProfile"));

//===================faculty imports=======================
const GenerateQuestions = lazy(() => import("./faculty/GenerateQuestions"));
const ReviewQuestions = lazy(() => import("./faculty/ReviewQuestions"));
const ManageTestCases = lazy(() => import("./faculty/ManageTestCases"));
const CreateAssessment = lazy(() => import("./faculty/CreateAssessment"));
const AssignStudents = lazy(() => import("./faculty/AssignStudents"));
const ScheduleAssessment = lazy(() => import("./faculty/ScheduleAssessment"));
const FacultySubmissions = lazy(() => import("./faculty/FacultySubmissions"));
const CodeEvaluation = lazy(() => import("./faculty/CodeEvaluation"));
const AICodeAnalysis = lazy(() => import("./faculty/AICodeAnalysis"));
const PublishResults = lazy(() => import("./faculty/PublishResults"));
const StudentSkillGaps = lazy(() => import("./faculty/StudentSkillGaps"));
const StudentPerformance = lazy(() => import("./faculty/StudentPerformance"));
const SkillRecovery = lazy(() => import("./faculty/SkillRecovery"));
const ErrorPatterns = lazy(() => import("./faculty/ErrorPatterns"));
const PlacementBenchmarks = lazy(() => import("./faculty/PlacementBenchmarks"));
const FacultyReports = lazy(() => import("./faculty/FacultyReports"));
const FacultyProfile = lazy(() => import("./faculty/FacultyProfile"));


//===============student imports==============================
const AssignedAssessments = lazy(() => import("./student/AssignedAssessments"));
const AttendAssessment = lazy(() => import("./student/AttendAssessment"));
const AssessmentResults = lazy(() => import("./student/AssessmentResults"));
const AIFeedback = lazy(() => import("./student/AIFeedback"));
const CodingSkillAnalysis = lazy(() => import("./student/CodingSkillAnalysis"));
const StudentSkillGapsPage = lazy(() => import("./student/StudentSkillGaps"));
const PracticeQuestions = lazy(() => import("./student/PracticeQuestions"));
const LearningRoadmap = lazy(() => import("./student/LearningRoadmap"));
const StudentSkillRecovery = lazy(() => import("./student/StudentSkillRecovery"));
const StudentErrorPatterns = lazy(() => import("./student/StudentErrorPatterns"));
const StudentPlacementReadiness = lazy(() => import("./student/StudentPlacementReadiness"));
const RoleBasedBenchmark = lazy(() => import("./student/RoleBasedBenchmark"));
const PerformanceHistory = lazy(() => import("./student/PerformanceHistory"));
const StudentChat = lazy(() => import("./student/StudentChat"));
const StudentProfile = lazy(() => import("./student/StudentProfile"));

// ================= COMMON DASHBOARD LAYOUT =================

function DashboardLayout({ role, session }) {
  const { user, signOut, signingOut } = session;
  const { pathname } = useLocation();
  const page = pathname.split("/").filter(Boolean).at(-1);
  const content = useRef(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    content.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  if (!user) return <Navigate to="/" replace state={{ login: true }} />;
  if (user.role !== role) return <Navigate to={dashboardPath(user.role)} replace />;

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-white">
      <Sidebar
        role={role}
        userName={user.full_name || user.email}
        userId={user.id}
        onLogout={signingOut ? undefined : signOut}
      />
      <main ref={content} className="codepulse-sidebar-scroll min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-white p-4 sm:p-5 md:p-7">
        {!["dashboard", "ai-chatbot", "students"].includes(page) && (
          <p className="mb-3 text-xs font-medium text-[#905335]">
            {page === "profile" ? "Profile preview · Extra details are samples and edits are local to this page" : "Sample data"}
          </p>
        )}
        <Suspense fallback={<div role="status" aria-label="Loading page" className="h-1 animate-pulse bg-orange-200" />}>
          <Outlet context={user} />
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  const session = useSession();
  const { user, restoring, restoreError, forgetSession, signIn, notice } = session;
  const { state } = useLocation();

  // Only a page reload with an existing token needs an initial server check.
  if (restoring) return <div role="status" aria-label="Restoring session" className="h-1 w-full animate-pulse bg-[#AD4719]" />;
  if (restoreError) {
    return (
      <main className="grid min-h-dvh place-content-center gap-4 bg-white px-6 text-center text-gray-700">
        <h1 className="text-2xl font-bold text-[#AD4719]">CodePulse SRIT</h1>
        <p role="alert">{restoreError}</p>
        <div className="flex justify-center gap-5">
          <button className="font-semibold text-[#AD4719]" onClick={() => window.location.reload()}>Try again</button>
          <button onClick={forgetSession}>Return to login</button>
        </div>
      </main>
    );
  }

  const destination = user ? dashboardPath(user.role) : "/";
  const portal = (role) => <DashboardLayout role={role} session={session} />;
  return (
    <Routes>
      <Route path="/" element={
        user ? <Navigate to={destination} replace /> :
          <Suspense fallback={<div className="min-h-dvh bg-[#B74F1D]" role="status" aria-label="Loading CodePulse SRIT" />}>
            <Home onLogin={signIn} notice={notice} openLogin={Boolean(state?.login || notice)} />
          </Suspense>
      } />

      <Route path="/admin" element={portal("admin")}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="departments" element={<ManageDepartments />} />
        <Route path="faculty" element={<ManageFaculty />} />
        <Route path="years-sections" element={<ManageYearsSections />} />
        <Route path="students" element={<ManageStudents />} />
        <Route path="languages" element={<ManageLanguages />} />
        <Route path="topics" element={<ManageTopics />} />
        <Route path="assessments" element={<ViewAssessments />} />
        <Route path="submissions" element={<ViewSubmissions />} />
        <Route path="skill-analysis" element={<SkillAnalysis />} />
        <Route path="placement-readiness" element={<PlacementReadiness />} />
        <Route path="reports" element={<Reports />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>

      <Route path="/faculty" element={portal("faculty")}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<FacultyDashboard />} />
        <Route path="generate-questions" element={<GenerateQuestions />} />
        <Route path="review-questions" element={<ReviewQuestions />} />
        <Route path="test-cases" element={<ManageTestCases />} />
        <Route path="create-assessment" element={<CreateAssessment />} />
        <Route path="assign-students" element={<AssignStudents />} />
        <Route path="schedule-assessment" element={<ScheduleAssessment />} />
        <Route path="submissions" element={<FacultySubmissions />} />
        <Route path="code-evaluation" element={<CodeEvaluation />} />
        <Route path="ai-code-analysis" element={<AICodeAnalysis />} />
        <Route path="publish-results" element={<PublishResults />} />
        <Route path="skill-gaps" element={<StudentSkillGaps />} />
        <Route path="performance" element={<StudentPerformance />} />
        <Route path="skill-recovery" element={<SkillRecovery />} />
        <Route path="error-patterns" element={<ErrorPatterns />} />
        <Route path="placement-benchmarks" element={<PlacementBenchmarks />} />
        <Route path="reports" element={<FacultyReports />} />
        <Route path="profile" element={<FacultyProfile />} />
      </Route>

      <Route path="/student" element={portal("student")}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="attend-assessment" element={<AttendAssessment />} />
        <Route path="assigned-assessments" element={<AssignedAssessments />} />
        <Route path="results" element={<AssessmentResults />} />
        <Route path="ai-feedback" element={<AIFeedback />} />
        <Route path="skill-analysis" element={<CodingSkillAnalysis />} />
        <Route path="skill-gaps" element={<StudentSkillGapsPage />} />
        <Route path="practice-questions" element={<PracticeQuestions />} />
        <Route path="learning-roadmap" element={<LearningRoadmap />} />
        <Route path="skill-recovery" element={<StudentSkillRecovery />} />
        <Route path="error-patterns" element={<StudentErrorPatterns />} />
        <Route path="placement-readiness" element={<StudentPlacementReadiness />} />
        <Route path="role-benchmark" element={<RoleBasedBenchmark />} />
        <Route path="performance-history" element={<PerformanceHistory />} />
        <Route path="ai-chatbot" element={<StudentChat />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>

      {/* Old console bookmarks and unmatched links return to the right portal. */}
      <Route path="*" element={<Navigate to={destination} replace state={{ login: !user }} />} />
    </Routes>
  );
}