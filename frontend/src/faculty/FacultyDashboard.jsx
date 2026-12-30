import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiUsers,
  FiClipboard,
  FiCode,
  FiCheckCircle,
  FiClock,
  FiActivity,
  FiTrendingUp,
  FiArrowUpRight,
  FiArrowRight,
  FiCalendar,
  FiPlus,
  FiBookOpen,
  FiCpu,
  FiTarget,
  FiAward,
  FiFileText,
  FiChevronRight,
  FiRefreshCw,
  FiAlertTriangle,
  FiLayers,
} from "react-icons/fi";

// ================= DUMMY FACULTY =================

const faculty = {
  id: "FAC001",
  fullName: "Ramesh Kumar",
  department: "Computer Science and Engineering",
  designation: "Assistant Professor",
};

// ================= DUMMY STATISTICS =================

const statistics = [
  {
    title: "Assigned Students",
    value: 118,
    description: "Across 2 sections",
    icon: FiUsers,
    color: "text-[#AD4719]",
    background: "bg-[#FFF3EB]",
    route: "/faculty/assign-students",
  },
  {
    title: "Total Assessments",
    value: 8,
    description: "Created assessments",
    icon: FiClipboard,
    color: "text-blue-600",
    background: "bg-blue-50",
    route: "/faculty/create-assessment",
  },
  {
    title: "Question Bank",
    value: 45,
    description: "AI and manual questions",
    icon: FiCode,
    color: "text-purple-600",
    background: "bg-purple-50",
    route: "/faculty/review-questions",
  },
  {
    title: "Total Submissions",
    value: 107,
    description: "Received coding solutions",
    icon: FiFileText,
    color: "text-green-600",
    background: "bg-green-50",
    route: "/faculty/submissions",
  },
  {
    title: "Pending Evaluations",
    value: 12,
    description: "Requires evaluation",
    icon: FiClock,
    color: "text-amber-600",
    background: "bg-amber-50",
    route: "/faculty/code-evaluation",
  },
  {
    title: "Average Performance",
    value: "74%",
    description: "Overall student performance",
    icon: FiTrendingUp,
    color: "text-teal-600",
    background: "bg-teal-50",
    route: "/faculty/performance",
  },
];

// ================= QUICK ACTIONS =================

const quickActions = [
  {
    title: "Generate Questions",
    description: "Generate AI or manual coding questions.",
    icon: FiCpu,
    route: "/faculty/generate-questions",
  },
  {
    title: "Create Assessment",
    description: "Create a new coding assessment.",
    icon: FiPlus,
    route: "/faculty/create-assessment",
  },
  {
    title: "Review Submissions",
    description: "Review submitted coding solutions.",
    icon: FiFileText,
    route: "/faculty/submissions",
  },
  {
    title: "Publish Results",
    description: "Publish evaluated student results.",
    icon: FiAward,
    route: "/faculty/publish-results",
  },
  {
    title: "Analyze Skill Gaps",
    description: "Identify weak programming topics.",
    icon: FiTarget,
    route: "/faculty/skill-gaps",
  },
  {
    title: "Generate Reports",
    description: "View student performance reports.",
    icon: FiActivity,
    route: "/faculty/reports",
  },
];

// ================= DUMMY ASSESSMENTS =================

const upcomingAssessments = [
  {
    id: "ASM002",
    title: "Java OOP Coding Assessment",
    language: "Java",
    department: "CSE",
    year: "2nd Year",
    section: "A",
    date: "03 Dec 2026",
    time: "11:00 AM",
    duration: "90 Minutes",
    students: 55,
    status: "Scheduled",
  },
  {
    id: "ASM006",
    title: "Python Data Structures",
    language: "Python",
    department: "CSE",
    year: "1st Year",
    section: "A",
    date: "05 Dec 2026",
    time: "10:00 AM",
    duration: "60 Minutes",
    students: 60,
    status: "Scheduled",
  },
  {
    id: "ASM007",
    title: "Searching and Sorting Practice",
    language: "Python",
    department: "CSE",
    year: "1st Year",
    section: "B",
    date: "07 Dec 2026",
    time: "02:00 PM",
    duration: "90 Minutes",
    students: 58,
    status: "Scheduled",
  },
];

// ================= DUMMY RECENT SUBMISSIONS =================

const recentSubmissions = [
  {
    id: "SUB001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    assessment: "Python Fundamentals Assessment",
    language: "Python",
    score: 20,
    totalMarks: 20,
    status: "Evaluated",
    executionStatus: "Accepted",
    submittedAt: "25 Nov 2026, 10:35 AM",
  },
  {
    id: "SUB002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    assessment: "Python Searching and Sorting",
    language: "Python",
    score: 10,
    totalMarks: 20,
    status: "Evaluated",
    executionStatus: "Wrong Answer",
    submittedAt: "28 Nov 2026, 02:45 PM",
  },
  {
    id: "SUB003",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    assessment: "Python Fundamentals Assessment",
    language: "Python",
    score: 0,
    totalMarks: 20,
    status: "Evaluated",
    executionStatus: "Compilation Error",
    submittedAt: "25 Nov 2026, 10:42 AM",
  },
  {
    id: "SUB004",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    assessment: "Python Searching and Sorting",
    language: "Python",
    score: null,
    totalMarks: 20,
    status: "Pending",
    executionStatus: "Pending",
    submittedAt: "28 Nov 2026, 03:10 PM",
  },
];

// ================= PERFORMANCE DATA =================

const performanceData = {
  Weekly: [
    { label: "Mon", score: 62 },
    { label: "Tue", score: 68 },
    { label: "Wed", score: 72 },
    { label: "Thu", score: 65 },
    { label: "Fri", score: 80 },
    { label: "Sat", score: 78 },
  ],
  Monthly: [
    { label: "Week 1", score: 58 },
    { label: "Week 2", score: 68 },
    { label: "Week 3", score: 75 },
    { label: "Week 4", score: 82 },
  ],
};

// ================= LANGUAGE PERFORMANCE =================

const languagePerformance = [
  {
    language: "Python",
    score: 80,
    students: 118,
    color: "bg-[#AD4719]",
  },
  {
    language: "Java",
    score: 70,
    students: 55,
    color: "bg-blue-500",
  },
  {
    language: "C",
    score: 64,
    students: 60,
    color: "bg-amber-500",
  },
];

// ================= QUESTION BANK SUMMARY =================

const questionBank = [
  {
    label: "AI Generated Questions",
    value: 30,
    color: "bg-[#AD4719]",
  },
  {
    label: "Manually Created Questions",
    value: 15,
    color: "bg-blue-500",
  },
  {
    label: "Approved Questions",
    value: 35,
    color: "bg-green-500",
  },
  {
    label: "Pending Review",
    value: 10,
    color: "bg-amber-500",
  },
];

// ================= SKILL GAPS =================

const skillGaps = [
  {
    topic: "Searching and Sorting",
    language: "Python",
    students: 28,
    score: 48,
  },
  {
    topic: "Object-Oriented Programming",
    language: "Java",
    students: 20,
    score: 52,
  },
  {
    topic: "Pointers and Memory Management",
    language: "C",
    students: 16,
    score: 42,
  },
];

// ================= STATUS STYLES =================

const executionStyles = {
  Accepted: "bg-green-50 text-green-700",
  "Wrong Answer": "bg-red-50 text-red-600",
  "Compilation Error": "bg-red-50 text-red-600",
  Pending: "bg-amber-50 text-amber-700",
};

// ================= COMMON STYLES =================

const primaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg bg-[#AD4719]
  px-5 py-3 text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg border border-gray-200
  bg-white px-4 py-2.5 text-xs font-medium
  text-gray-600 transition-all hover:bg-gray-50
`;

const sectionStyle = `
  rounded-xl border border-gray-200
  bg-white p-5
`;

// ================= MAIN COMPONENT =================

const FacultyDashboard = () => {

  const navigate = useNavigate();

  const [performancePeriod, setPerformancePeriod] =
    useState("Weekly");

  const [refreshing, setRefreshing] =
    useState(false);

  const [submissionFilter, setSubmissionFilter] =
    useState("All");

  // ================= REFRESH DASHBOARD =================

  const handleRefresh = () => {

    setRefreshing(true);

    setTimeout(() => {

      setRefreshing(false);

      toast.info(
        "Demo dashboard refreshed. Live data integration is pending."
      );

    }, 700);
  };

  // ================= FILTER SUBMISSIONS =================

  const filteredSubmissions = recentSubmissions.filter(
    (item) =>
      submissionFilter === "All" ||
      item.status === submissionFilter
  );

  // ================= PERFORMANCE AVERAGE =================

  const currentPerformance =
    performanceData[performancePeriod];

  const periodAverage = Math.round(
    currentPerformance.reduce(
      (sum, item) => sum + item.score,
      0
    ) / currentPerformance.length
  );

  // ================= STUDENT INITIALS =================

  const getInitials = (name) => {
    return name
      .split(" ")
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= TOAST CONTAINER ================= */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">

        <span>Faculty</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Dashboard
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-800">
            Faculty Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage assessments, evaluate coding skills
            and monitor student performance.
          </p>

        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className={`${secondaryButton} disabled:opacity-50`}
        >

          <FiRefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />

          {refreshing ? "Refreshing..." : "Refresh"}

        </button>

      </div>

      {/* ================= WELCOME BANNER ================= */}

      <section
        className="
          relative mb-7 overflow-hidden rounded-2xl
          bg-gradient-to-r from-[#AD4719]
          via-[#913A15] to-[#33170D]
          p-7 text-white
        "
      >

        {/* Decorative Elements */}

        <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute right-12 top-0 h-56 w-56 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-20 right-1/3 h-56 w-56 rounded-full bg-white/5" />

        <div className="relative flex flex-wrap items-center justify-between gap-6">

          <div className="max-w-xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs">

              <FiBookOpen size={14} />

              CODEDEX Faculty Workspace

            </div>

            <h2 className="text-3xl font-bold leading-tight">

              Welcome, {faculty.fullName}!

            </h2>

            <p className="mt-3 text-sm text-white/80">

              {faculty.designation} | {faculty.department}

            </p>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">

              Create coding assessments, generate intelligent
              questions, review submissions and help students
              improve their programming skills.

            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={() =>
                  navigate("/faculty/create-assessment")
                }
                className="
                  flex cursor-pointer items-center gap-2
                  rounded-lg bg-white px-5 py-3
                  text-xs font-semibold text-[#AD4719]
                  transition-all hover:bg-orange-50
                "
              >

                <FiPlus size={17} />

                Create Assessment

              </button>

              <button
                type="button"
                onClick={() =>
                  navigate("/faculty/generate-questions")
                }
                className="
                  flex cursor-pointer items-center gap-2
                  rounded-lg border border-white/30
                  bg-white/10 px-5 py-3
                  text-xs font-semibold text-white
                  hover:bg-white/20
                "
              >

                <FiCpu size={17} />

                Generate Questions

              </button>

            </div>

          </div>

          {/* Decorative Coding Illustration */}

          <div className="hidden items-center justify-center lg:flex">

            <div className="flex h-40 w-40 items-center justify-center rounded-3xl border border-white/20 bg-white/10">

              <FiCode
                size={95}
                strokeWidth={1.3}
                className="text-white/90"
              />

            </div>

          </div>

        </div>

      </section>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {statistics.map((item) => {

          const Icon = item.icon;

          return (

            <button
              type="button"
              key={item.title}
              onClick={() => navigate(item.route)}
              className="
                group cursor-pointer rounded-xl border
                border-gray-200 bg-white p-5
                text-left transition-all duration-200
                hover:border-[#EACDBB] hover:shadow-sm
              "
            >

              <div className="flex items-start justify-between gap-3">

                <div
                  className={`
                    flex h-12 w-12 items-center
                    justify-center rounded-xl
                    ${item.background} ${item.color}
                  `}
                >

                  <Icon size={24} />

                </div>

                <FiArrowUpRight
                  size={17}
                  className="
                    text-gray-300 transition-colors
                    group-hover:text-[#AD4719]
                  "
                />

              </div>

              <p className="mt-4 text-sm font-medium text-gray-500">
                {item.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold text-gray-800">
                {item.value}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                {item.description}
              </p>

            </button>

          );
        })}

      </div>

      {/* ================= QUICK ACTIONS ================= */}

      <section className={`${sectionStyle} mb-7`}>

        <div className="mb-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Quick Actions
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Access frequently used faculty functionalities.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

          {quickActions.map((item) => {

            const Icon = item.icon;

            return (

              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.route)}
                className="
                  group flex cursor-pointer items-center
                  gap-4 rounded-xl border border-gray-200
                  bg-white p-4 text-left transition-all
                  hover:border-[#EACDBB] hover:bg-[#FFF8F3]
                "
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                  <Icon size={21} />

                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-5 text-gray-500">
                    {item.description}
                  </p>

                </div>

                <FiArrowRight
                  size={17}
                  className="shrink-0 text-gray-400 group-hover:text-[#AD4719]"
                />

              </button>

            );
          })}

        </div>

      </section>

      {/* ================= PERFORMANCE CHARTS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">

        {/* ================= STUDENT PERFORMANCE ================= */}

        <section className={sectionStyle}>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <div>

              <h2 className="text-lg font-semibold text-gray-800">
                Student Performance
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Average coding assessment scores.
              </p>

            </div>

            <select
              value={performancePeriod}
              onChange={(e) =>
                setPerformancePeriod(e.target.value)
              }
              className="
                cursor-pointer rounded-lg border
                border-gray-200 bg-white px-3 py-2
                text-xs text-gray-600 outline-none
                focus:border-[#AD4719]
              "
            >

              <option value="Weekly">Weekly</option>

              <option value="Monthly">Monthly</option>

            </select>

          </div>

          {/* Average Performance */}

          <div className="mb-5 flex items-center gap-3">

            <h3 className="text-3xl font-bold text-gray-800">
              {periodAverage}%
            </h3>

            <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
              Average Score
            </span>

          </div>

          {/* CSS Bar Chart */}

          <div className="flex gap-3">

            {/* Y Axis */}

            <div className="flex h-[220px] flex-col justify-between pb-1 text-[10px] text-gray-400">

              {[100, 75, 50, 25, 0].map((value) => (

                <span key={value}>{value}%</span>

              ))}

            </div>

            <div className="min-w-0 flex-1">

              <div className="relative h-[220px]">

                {/* Grid Lines */}

                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">

                  {Array.from({ length: 5 }).map(
                    (_, index) => (

                      <div
                        key={index}
                        className="w-full border-t border-dashed border-gray-100"
                      />

                    )
                  )}

                </div>

                {/* Chart Bars */}

                <div className="relative flex h-full items-end justify-around gap-3 px-2">

                  {currentPerformance.map((item) => (

                    <div
                      key={item.label}
                      className="group flex h-full flex-1 items-end justify-center"
                    >

                      <div
                        title={`${item.label}: ${item.score}%`}
                        className="
                          relative w-full max-w-[48px]
                          rounded-t-lg bg-[#AD4719]
                          transition-all duration-500
                          hover:bg-[#913A15]
                        "
                        style={{
                          height: `${item.score}%`,
                        }}
                      >

                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-[#AD4719]">

                          {item.score}%

                        </span>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

              {/* X Axis */}

              <div className="flex justify-around gap-3 border-t border-gray-200 px-2 pt-3">

                {currentPerformance.map((item) => (

                  <span
                    key={item.label}
                    className="flex-1 text-center text-[10px] text-gray-500"
                  >

                    {item.label}

                  </span>

                ))}

              </div>

            </div>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/faculty/performance")
            }
            className="
              mt-6 flex cursor-pointer items-center
              gap-2 text-xs font-semibold
              text-[#AD4719] hover:underline
            "
          >

            View Detailed Performance

            <FiArrowRight size={15} />

          </button>

        </section>

        {/* ================= LANGUAGE PERFORMANCE ================= */}

        <section className={sectionStyle}>

          <h2 className="text-lg font-semibold text-gray-800">
            Language-wise Performance
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Average proficiency across programming languages.
          </p>

          <div className="mt-7 space-y-7">

            {languagePerformance.map((item) => (

              <div key={item.language}>

                <div className="mb-3 flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                      <FiCode size={20} />

                    </div>

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        {item.language}
                      </h3>

                      <p className="mt-1 text-[11px] text-gray-500">
                        {item.students} students
                      </p>

                    </div>

                  </div>

                  <span className="text-lg font-bold text-gray-800">
                    {item.score}%
                  </span>

                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${item.score}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

          <div className="mt-7 rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">

            <div className="flex items-start gap-3">

              <FiTrendingUp
                size={20}
                className="mt-0.5 shrink-0 text-[#AD4719]"
              />

              <div>

                <h4 className="text-xs font-semibold text-[#AD4719]">
                  Performance Insight
                </h4>

                <p className="mt-1 text-xs leading-5 text-gray-600">
                  Python has the highest average score
                  among the supported programming languages.
                </p>

              </div>

            </div>

          </div>

        </section>

      </div>

      {/* ================= QUESTION AND EVALUATION SUMMARY ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* ================= QUESTION BANK ================= */}

        <section className={sectionStyle}>

          <div className="mb-6 flex items-center justify-between gap-3">

            <div>

              <h2 className="text-lg font-semibold text-gray-800">
                Question Bank Overview
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                AI-generated and manually created questions.
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

              <FiLayers size={23} />

            </div>

          </div>

          <div className="mb-6 flex items-center gap-3">

            <h3 className="text-3xl font-bold text-gray-800">
              45
            </h3>

            <span className="text-xs text-gray-500">
              Total Questions
            </span>

          </div>

          <div className="space-y-5">

            {questionBank.map((item) => (

              <div key={item.label}>

                <div className="mb-2 flex items-center justify-between">

                  <span className="text-xs font-medium text-gray-600">
                    {item.label}
                  </span>

                  <span className="text-sm font-bold text-gray-800">
                    {item.value}
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${(item.value / 45) * 100}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/faculty/review-questions")
            }
            className="mt-6 flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#AD4719] hover:underline"
          >

            Manage Question Bank

            <FiArrowRight size={15} />

          </button>

        </section>

        {/* ================= EVALUATION OVERVIEW ================= */}

        <section className={sectionStyle}>

          <h2 className="text-lg font-semibold text-gray-800">
            Evaluation Overview
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Current status of submitted coding solutions.
          </p>

          <div className="my-6 flex flex-wrap items-center justify-center gap-7">

            {/* Donut Chart */}

            <div
              className="flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: `
                  conic-gradient(
                    #22C55E 0% 88.785%,
                    #F59E0B 88.785% 100%
                  )
                `,
              }}
            >

              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">

                <h3 className="text-3xl font-bold text-gray-800">
                  107
                </h3>

                <p className="mt-1 text-[10px] text-gray-500">
                  Submissions
                </p>

              </div>

            </div>

            {/* Chart Legend */}

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <span className="mt-1 h-3 w-3 rounded-sm bg-green-500" />

                <div>

                  <p className="text-xs text-gray-500">
                    Evaluated
                  </p>

                  <h4 className="mt-1 text-xl font-bold text-gray-800">
                    95
                  </h4>

                </div>

              </div>

              <div className="flex items-start gap-3">

                <span className="mt-1 h-3 w-3 rounded-sm bg-amber-500" />

                <div>

                  <p className="text-xs text-gray-500">
                    Pending Evaluation
                  </p>

                  <h4 className="mt-1 text-xl font-bold text-gray-800">
                    12
                  </h4>

                </div>

              </div>

            </div>

          </div>

          {/* Pending Evaluation Notice */}

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">

            <div className="flex items-start gap-3">

              <FiClock
                size={21}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <div>

                <h4 className="text-sm font-semibold text-amber-700">
                  12 Submissions Pending
                </h4>

                <p className="mt-1 text-xs leading-5 text-amber-700">
                  Review pending coding solutions and complete
                  their evaluations.
                </p>

              </div>

            </div>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/faculty/code-evaluation")
            }
            className="mt-5 flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#AD4719] hover:underline"
          >

            View Pending Evaluations

            <FiArrowRight size={15} />

          </button>

        </section>

      </div>

      {/* ================= UPCOMING ASSESSMENTS ================= */}

      <section className={`${sectionStyle} mb-7`}>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <div>

            <h2 className="text-lg font-semibold text-gray-800">
              Upcoming Assessments
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Scheduled coding assessments for assigned students.
            </p>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/faculty/schedule-assessment")
            }
            className={secondaryButton}
          >

            <FiCalendar size={16} />

            View Schedule

          </button>

        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {upcomingAssessments.map((item) => (

            <div
              key={item.id}
              className="
                rounded-xl border border-gray-200
                bg-white p-5 transition-all
                hover:border-[#EACDBB]
              "
            >

              <div className="mb-4 flex items-center justify-between gap-2">

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                  <FiClipboard size={22} />

                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-medium text-blue-700">
                  {item.status}
                </span>

              </div>

              <p className="text-[11px] font-semibold text-[#AD4719]">
                {item.id}
              </p>

              <h3 className="mt-2 text-sm font-semibold leading-6 text-gray-800">
                {item.title}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {item.department} | {item.year} | Section {item.section}
              </p>

              <div className="my-5 space-y-3 border-y border-gray-100 py-4">

                <div className="flex items-center gap-2 text-xs text-gray-600">

                  <FiCalendar
                    size={15}
                    className="text-[#AD4719]"
                  />

                  {item.date} - {item.time}

                </div>

                <div className="flex items-center gap-2 text-xs text-gray-600">

                  <FiClock
                    size={15}
                    className="text-[#AD4719]"
                  />

                  {item.duration}

                </div>

                <div className="flex items-center gap-2 text-xs text-gray-600">

                  <FiUsers
                    size={15}
                    className="text-[#AD4719]"
                  />

                  {item.students} Assigned Students

                </div>

                <div className="flex items-center gap-2 text-xs text-gray-600">

                  <FiCode
                    size={15}
                    className="text-[#AD4719]"
                  />

                  {item.language}

                </div>

              </div>

              <button
                type="button"
                onClick={() =>
                  navigate("/faculty/schedule-assessment")
                }
                className="
                  flex w-full cursor-pointer items-center
                  justify-center gap-2 rounded-lg
                  border border-[#EACDBB] bg-[#FFF3EB]
                  px-4 py-2.5 text-xs font-semibold
                  text-[#AD4719] hover:bg-[#FCE8DA]
                "
              >

                View Assessment Schedule

                <FiArrowRight size={14} />

              </button>

            </div>

          ))}

        </div>

      </section>

      {/* ================= RECENT SUBMISSIONS ================= */}

      <section className="mb-7 overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Table Header */}

        <div className="border-b border-gray-100 p-5">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>

              <h2 className="text-lg font-semibold text-gray-800">
                Recent Student Submissions
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Review the latest coding assessment submissions.
              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate("/faculty/submissions")
              }
              className={secondaryButton}
            >

              View All Submissions

              <FiArrowRight size={15} />

            </button>

          </div>

          {/* Filter Tabs */}

          <div className="mt-5 flex flex-wrap gap-2">

            {["All", "Evaluated", "Pending"].map((item) => (

              <button
                type="button"
                key={item}
                onClick={() =>
                  setSubmissionFilter(item)
                }
                className={`
                  cursor-pointer rounded-lg border
                  px-4 py-2 text-xs font-medium

                  ${
                    submissionFilter === item
                      ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                      : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                  }
                `}
              >

                {item === "All" ? "All Submissions" : item}

              </button>

            ))}

          </div>

        </div>

        {/* Table Content */}

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200">

              <tr className="text-xs text-gray-500">

                {[
                  "Student",
                  "Assessment",
                  "Language",
                  "Score",
                  "Execution Status",
                  "Submitted At",
                  "Action",
                ].map((heading) => (

                  <th
                    key={heading}
                    className="px-5 py-4 font-semibold"
                  >

                    {heading}

                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {filteredSubmissions.length > 0 ? (

                filteredSubmissions.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b border-gray-100 transition-colors hover:bg-[#FFFBF8]"
                  >

                    {/* Student */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EACDBB] bg-[#FFF3EB] text-xs font-bold text-[#AD4719]">

                          {getInitials(item.studentName)}

                        </div>

                        <div>

                          <p className="text-xs font-semibold text-gray-800">
                            {item.studentName}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-500">
                            {item.rollNumber}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Assessment */}

                    <td className="px-5 py-4">

                      <p className="max-w-[200px] truncate text-xs font-medium text-gray-700">
                        {item.assessment}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-400">
                        {item.id}
                      </p>

                    </td>

                    {/* Language */}

                    <td className="px-5 py-4">

                      <span className="rounded-md border border-[#EACDBB] bg-[#FFF3EB] px-3 py-1.5 text-xs font-medium text-[#AD4719]">

                        {item.language}

                      </span>

                    </td>

                    {/* Score */}

                    <td className="px-5 py-4 text-xs font-semibold text-gray-800">

                      {item.score !== null
                        ? `${item.score}/${item.totalMarks}`
                        : "Pending"}

                    </td>

                    {/* Execution Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-[11px] font-medium
                          ${executionStyles[item.executionStatus]}
                        `}
                      >

                        {item.executionStatus}

                      </span>

                    </td>

                    {/* Submitted At */}

                    <td className="px-5 py-4 text-[11px] text-gray-500">
                      {item.submittedAt}
                    </td>

                    {/* Actions */}

                    <td className="px-5 py-4">

                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            item.status === "Pending"
                              ? "/faculty/code-evaluation"
                              : "/faculty/submissions"
                          )
                        }
                        className="cursor-pointer text-xs font-semibold text-[#AD4719] hover:underline"
                      >

                        {item.status === "Pending"
                          ? "Evaluate"
                          : "Review"}

                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >

                    No matching submissions found.

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="border-t border-gray-100 px-5 py-4">

          <p className="text-xs text-gray-500">

            Showing {filteredSubmissions.length} recent submissions

          </p>

        </div>

      </section>

      {/* ================= STUDENT SKILL GAPS ================= */}

      <section className={`${sectionStyle} mb-7`}>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <div>

            <h2 className="text-lg font-semibold text-gray-800">
              Student Skill Gaps
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Programming topics requiring additional attention.
            </p>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/faculty/skill-gaps")
            }
            className={secondaryButton}
          >

            View Skill Analysis

            <FiArrowRight size={15} />

          </button>

        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {skillGaps.map((item) => (

            <div
              key={item.topic}
              className="rounded-xl border border-gray-200 p-5"
            >

              <div className="mb-4 flex items-start justify-between gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500">

                  <FiAlertTriangle size={20} />

                </div>

                <span className="rounded-full bg-red-50 px-3 py-1.5 text-[11px] font-medium text-red-600">

                  Needs Improvement

                </span>

              </div>

              <h3 className="text-sm font-semibold leading-6 text-gray-800">
                {item.topic}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {item.language}
              </p>

              <div className="mt-5 flex items-center justify-between">

                <span className="text-xs text-gray-500">
                  Average Skill Score
                </span>

                <span className="text-sm font-bold text-red-500">
                  {item.score}%
                </span>

              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">

                <div
                  className="h-full rounded-full bg-red-500"
                  style={{
                    width: `${item.score}%`,
                  }}
                />

              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">

                <FiUsers
                  size={16}
                  className="text-[#AD4719]"
                />

                {item.students} Students require practice

              </div>

              <button
                type="button"
                onClick={() =>
                  navigate("/faculty/skill-recovery")
                }
                className="
                  mt-5 flex w-full cursor-pointer
                  items-center justify-center gap-2
                  rounded-lg border border-[#EACDBB]
                  bg-[#FFF3EB] px-3 py-2.5
                  text-xs font-semibold text-[#AD4719]
                  hover:bg-[#FCE8DA]
                "
              >

                <FiTarget size={15} />

                Skill Recovery

              </button>

            </div>

          ))}

        </div>

      </section>

      {/* ================= DASHBOARD FOOTER ================= */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 py-5">

        <div className="flex items-center gap-2 text-xs text-gray-500">

          <FiCheckCircle
            size={15}
            className="text-[#AD4719]"
          />

          CODEDEX Faculty Workspace

        </div>

        <p className="text-xs text-gray-400">
          Intelligent Coding Assessment and Skill Development
        </p>

      </div>

    </div>
  );
};

export default FacultyDashboard;