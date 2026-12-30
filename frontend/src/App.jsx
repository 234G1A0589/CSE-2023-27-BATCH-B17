import {
  Routes,
  Route,
  Outlet,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Home from "./Home";
import Sidebar from "./Sidebar";

// ================= ADMIN IMPORTS =================

import AdminDashboard from "./admin/AdminDashboard";
import ManageDepartments from "./admin/ManageDepartments";
import ManageFaculty from "./admin/ManageFaculty";
import ManageYearsSections from "./admin/ManageYearsSections";
import ManageStudents from "./admin/ManageStudents";
import ManageLanguages from "./admin/ManageLanguages";
import ManageTopics from "./admin/ManageTopics";
import ViewAssessments from "./admin/ViewAssessments";
import ViewSubmissions from "./admin/ViewSubmissions";
import SkillAnalysis from "./admin/SkillAnalysis";
import PlacementReadiness from "./admin/PlacementReadiness";
import Reports from "./admin/Reports";
import AuditLogs from "./admin/AuditLogs";
import AdminProfile from "./admin/AdminProfile";

//===================faculty imports=======================
import FacultyDashboard from "./faculty/FacultyDashboard";
import GenerateQuestions from "./faculty/GenerateQuestions";
import ReviewQuestions from "./faculty/ReviewQuestions";
import ManageTestCases from "./faculty/ManageTestCases";
import CreateAssessment from "./faculty/CreateAssessment";
import AssignStudents from "./faculty/AssignStudents";
import ScheduleAssessment from "./faculty/ScheduleAssessment";
import FacultySubmissions from "./faculty/FacultySubmissions";
import CodeEvaluation from "./faculty/CodeEvaluation";
import AICodeAnalysis from "./faculty/AICodeAnalysis";
import PublishResults from "./faculty/PublishResults";
import StudentSkillGaps from "./faculty/StudentSkillGaps";
import StudentPerformance from "./faculty/StudentPerformance";
import SkillRecovery from "./faculty/SkillRecovery";
import ErrorPatterns from "./faculty/ErrorPatterns";
import PlacementBenchmarks from "./faculty/PlacementBenchmarks";
import FacultyReports from "./faculty/FacultyReports";
import FacultyProfile from "./faculty/FacultyProfile";


//===============student imports==============================
import StudentDashboard from "./student/StudentDashboard";
import AssignedAssessments from "./student/AssignedAssessments";
import AttendAssessment from "./student/AttendAssessment";
import AssessmentResults from "./student/AssessmentResults";
import AIFeedback from "./student/AIFeedback";
import CodingSkillAnalysis from "./student/CodingSkillAnalysis";
import StudentSkillGapsPage from "./student/StudentSkillGaps";
import PracticeQuestions from "./student/PracticeQuestions";
import LearningRoadmap from "./student/LearningRoadmap";
import StudentSkillRecovery from "./student/StudentSkillRecovery";
import StudentErrorPatterns from "./student/StudentErrorPatterns";
import StudentPlacementReadiness from "./student/StudentPlacementReadiness";
import RoleBasedBenchmark from "./student/RoleBasedBenchmark";
import PerformanceHistory from "./student/PerformanceHistory";
import StudentProfile from "./student/StudentProfile";

// ================= COMMON DASHBOARD LAYOUT =================

function DashboardLayout({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/", { replace: true });
  };

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-white">

      {/* Common Sidebar */}

      <Sidebar
        role={role}
        userName={
          role === "admin"
            ? "Administrator"
            : role === "faculty"
            ? "Faculty"
            : "Student"
        }
        onLogout={handleLogout}
      />

      {/* Right Side Content */}

    <main className="codedex-sidebar-scroll min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-white p-5 md:p-7">
  <Outlet />
</main>

    </div>
  );
}


// ================= MAIN APPLICATION =================

export default function App() {
  return (
    <Routes>

      {/* ================= HOME PAGE ================= */}

      <Route path="/" element={<Home />} />


      {/* ================= ADMIN ROUTES ================= */}

      <Route
        path="/admin"
        element={<DashboardLayout role="admin" />}
      >

        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />
        <Route path="departments" element={<ManageDepartments />} />
        <Route path="faculty"  element={<ManageFaculty />}/>
        <Route path="years-sections" element={<ManageYearsSections />}/>
        <Route path="students" element={<ManageStudents />}/>
        <Route  path="languages" element={<ManageLanguages />}/>
        <Route path="topics" element={<ManageTopics />}/>
        <Route path="assessments" element={<ViewAssessments />}/>
        <Route path="submissions"  element={<ViewSubmissions />}/>
        <Route  path="skill-analysis" element={<SkillAnalysis />}/>
        <Route path="placement-readiness" element={<PlacementReadiness />}/>
        <Route path="reports" element={<Reports />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="profile" element={<AdminProfile />} />

      

      </Route>


      {/* ================= FACULTY ROUTES ================= */}

      <Route  path="/faculty"  element={<DashboardLayout role="faculty" />}  >
      <Route index element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<FacultyDashboard />} />
       <Route path="generate-questions" element={<GenerateQuestions />} />
        <Route path="review-questions"  element={<ReviewQuestions />}/>
        <Route path="test-cases" element={<ManageTestCases />} />
        <Route  path="create-assessment" element={<CreateAssessment />}/>
        <Route path="assign-students" element={<AssignStudents />}/>
        <Route path="schedule-assessment" element={<ScheduleAssessment />}/>
        <Route  path="submissions" element={<FacultySubmissions />}/>
        <Route path="code-evaluation" element={<CodeEvaluation />}/>
        <Route path="ai-code-analysis" element={<AICodeAnalysis />}/>
        <Route path="publish-results" element={<PublishResults />}/>
        <Route path="skill-gaps" element={<StudentSkillGaps />}/>
        <Route  path="performance"  element={<StudentPerformance />}/>
        <Route path="skill-recovery" element={<SkillRecovery />}/>
        <Route path="error-patterns" element={<ErrorPatterns />}/>
        <Route  path="placement-benchmarks"  element={<PlacementBenchmarks />}/>
        <Route path="reports" element={<FacultyReports />}/>
        <Route path="profile" element={<FacultyProfile />}/>

      </Route>


      {/* ================= STUDENT ROUTES ================= */}

<Route path="/student" element={<DashboardLayout role="student" />}>
  <Route index  element={<Navigate to="dashboard" replace />}/>
  <Route path="dashboard" element={<StudentDashboard />} />
  <Route  path="attend-assessment" element={<AttendAssessment />}/>
  <Route path="assigned-assessments" element={<AssignedAssessments />}/>
  <Route path="results" element={<AssessmentResults />}/>
  <Route  path="ai-feedback"  element={<AIFeedback />}/>
  <Route path="skill-analysis"  element={<CodingSkillAnalysis />}/>
  <Route path="skill-gaps" element={<StudentSkillGapsPage />}/>
  <Route path="practice-questions" element={<PracticeQuestions />}/>
  <Route path="learning-roadmap" element={<LearningRoadmap />}/>
  <Route path="skill-recovery" element={<StudentSkillRecovery />}/>
  <Route path="error-patterns" element={<StudentErrorPatterns />}/>
  <Route path="placement-readiness" element={<StudentPlacementReadiness />}/>
  <Route path="role-benchmark" element={<RoleBasedBenchmark />}/>
  <Route path="performance-history" element={<PerformanceHistory />}/>
<Route path="profile" element={<StudentProfile />} />

</Route>

    </Routes>
  );
}