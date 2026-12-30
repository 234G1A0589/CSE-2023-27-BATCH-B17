import useDashboard from "../useDashboard";
import OverviewStatus from "../OverviewStatus";

import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiClipboard,
  FiCheckCircle,
  FiClock,
  FiAward,
  FiTarget,
  FiTrendingUp,
  FiCode,
  FiBookOpen,
  FiArrowRight,
  FiCalendar,
  FiChevronRight,
  FiMessageSquare,
  FiRefreshCw,
  FiBriefcase,
  FiActivity,
  FiAlertCircle,
} from "react-icons/fi";

// ================= DUMMY STUDENT =================

const sampleStudent = {
  id: 2,
  fullName: "Sneha Reddy",
  rollNumber: "26CSE002",
  department: "CSE",
  year: "1",
  section: "B",
  assigned: 10,
  completed: 7,
  averageScore: 68,
  skillScore: 66,
  placementReadiness: 84,
  preferredRole: "Java Developer",
};

// ================= UPCOMING ASSESSMENTS =================

const upcomingAssessments = [
  {
    id: "ASM007",
    title: "Searching and Sorting Practice",
    language: "Python",
    difficulty: "Medium",
    questions: 2,
    marks: 40,
    duration: 45,
    date: "07 Dec 2026",
    time: "10:00 AM",
    status: "Upcoming",
  },
  {
    id: "ASM023",
    title: "Java Programming Fundamentals",
    language: "Java",
    difficulty: "Easy",
    questions: 5,
    marks: 100,
    duration: 60,
    date: "09 Dec 2026",
    time: "11:00 AM",
    status: "Upcoming",
  },
];

// ================= RECENT RESULTS =================

const recentResults = [
  {
    id: "ASM017",
    title: "Coding Practice Assessment",
    language: "Python",
    date: "27 Nov 2026",
    score: 80,
    totalMarks: 100,
  },
  {
    id: "ASM015",
    title: "Searching Algorithms",
    language: "Python",
    date: "20 Nov 2026",
    score: 76,
    totalMarks: 100,
  },
  {
    id: "ASM014",
    title: "String Operations",
    language: "Python",
    date: "15 Nov 2026",
    score: 72,
    totalMarks: 100,
  },
  {
    id: "ASM013",
    title: "Java Fundamentals",
    language: "Java",
    date: "12 Nov 2026",
    score: 68,
    totalMarks: 100,
  },
];

// ================= PERFORMANCE HISTORY =================

const performanceHistory = [
  { date: "02 Nov", score: 55 },
  { date: "05 Nov", score: 60 },
  { date: "08 Nov", score: 65 },
  { date: "12 Nov", score: 68 },
  { date: "15 Nov", score: 72 },
  { date: "20 Nov", score: 76 },
  { date: "27 Nov", score: 80 },
];

// ================= LANGUAGE SKILLS =================

const languageSkills = [
  { language: "Python", score: 72 },
  { language: "Java", score: 64 },
  { language: "C", score: 58 },
];

// ================= SKILL GAPS =================

const skillGaps = [
  {
    topic: "Searching and Sorting",
    score: 48,
    target: 60,
    priority: "High",
  },
  {
    topic: "Pointers and Memory Management",
    score: 42,
    target: 60,
    priority: "High",
  },
];

// ================= RECOVERY ASSESSMENT =================

const recoveryAssessment = {
  id: "REC001",
  title: "Searching Algorithms Recovery",
  language: "Python",
  previousScore: 48,
  targetScore: 60,
  dueDate: "05 Dec 2026",
  status: "Assigned",
};

// ================= STYLES =================

const panelStyle =
  "rounded-xl border border-gray-200 bg-white p-5";

const primaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg bg-[#AD4719] px-5 py-3
  text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg border border-gray-200
  bg-white px-4 py-2.5 text-xs font-semibold
  text-gray-600 hover:bg-[#FFF3EB]
  hover:border-[#EACDBB] hover:text-[#AD4719]
`;

// ================= PROGRESS BAR =================

const ProgressBar = ({
  label,
  score,
  color = "bg-[#AD4719]",
}) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="font-medium text-gray-600">
        {label}
      </span>

      <span className="font-semibold text-gray-800">
        {score}%
      </span>
    </div>

    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full ${color}`}
        style={{
          width: `${Math.max(0, Math.min(100, score))}%`,
        }}
      />
    </div>
  </div>
);

// ================= PERFORMANCE CHART =================

const PerformanceChart = () => {
  const width = 650;
  const height = 230;
  const left = 40;
  const right = 30;
  const top = 25;
  const bottom = 40;

  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;

  const points = performanceHistory.map((item, index) => ({
    ...item,
    x: left + index / (performanceHistory.length - 1) * plotWidth,
    y: top + (1 - item.score / 100) * plotHeight,
  }));

  const line = points
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const baseY = top + plotHeight;

  return (
    <div className="overflow-x-auto hide-scrollbar">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full min-w-[450px]"
        role="img"
        aria-label="Student assessment performance history"
      >
        {[0, 25, 50, 75, 100].map((value) => {
          const y = top + (1 - value / 100) * plotHeight;

          return (
            <g key={value}>
              <line
                x1={left}
                y1={y}
                x2={width - right}
                y2={y}
                stroke="#E5E7EB"
                strokeDasharray="4 4"
              />

              <text
                x={left - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#6B7280"
              >
                {value}%
              </text>
            </g>
          );
        })}

        <polygon
          points={`${points[0].x},${baseY} ${line} ${points[points.length - 1].x},${baseY}`}
          fill="#FFF3EB"
        />

        <polyline
          points={line}
          fill="none"
          stroke="#AD4719"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {points.map((point) => (
          <g key={point.date}>
            <circle
              cx={point.x}
              cy={point.y}
              r="5"
              fill="white"
              stroke="#AD4719"
              strokeWidth="2.5"
            />

            <text
              x={point.x}
              y={point.y - 12}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#AD4719"
            >
              {point.score}%
            </text>

            <text
              x={point.x}
              y={baseY + 22}
              textAnchor="middle"
              fontSize="10"
              fill="#6B7280"
            >
              {point.date}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// ================= MAIN COMPONENT =================

const StudentDashboard = () => {
  const navigate = useNavigate();

  const dashboard = useDashboard();
  const { user, summary, sample } = dashboard;
  const student = sample ? sampleStudent : {
    fullName: user.full_name,
    rollNumber: user.roll_number || user.email,
    department: user.department_code,
    year: user.year,
    section: user.section_name,
  };
  const benchmark = summary?.readiness?.find(item => item.coverage > 0);
  const figures = sample ? sampleStudent : {
    assigned: summary?.assigned,
    completed: summary?.completed,
    averageScore: summary?.average_score,
    skillScore: summary?.skill_score,
    placementReadiness: benchmark?.readiness,
  };
  const pending = figures.assigned == null ? "—" : figures.assigned - figures.completed;
  const completionRate = figures.assigned
    ? Math.round(figures.completed / figures.assigned * 100) : 0;
  const percent = value => value == null ? "—" : value + "%";

  const stats = [
    {
      label: "Assigned Assessments",
      value: figures.assigned ?? "—",
      icon: FiClipboard,
      color: "text-[#AD4719]",
      bg: "bg-[#FFF3EB]",
      path: "assigned-assessments",
    },
    {
      label: "Completed Assessments",
      value: figures.completed ?? "—",
      icon: FiCheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
      path: "results",
    },
    {
      label: "Pending Assessments",
      value: pending,
      icon: FiClock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      path: "assigned-assessments",
    },
    {
      label: "Average Score",
      value: percent(figures.averageScore),
      icon: FiAward,
      color: "text-blue-600",
      bg: "bg-blue-50",
      path: "performance-history",
    },
    {
      label: "Overall Skill Score",
      value: percent(figures.skillScore),
      icon: FiTarget,
      color: "text-purple-600",
      bg: "bg-purple-50",
      path: "skill-analysis",
    },
    {
      label: "Placement Readiness",
      value: percent(figures.placementReadiness),
      icon: FiBriefcase,
      color: "text-orange-600",
      bg: "bg-orange-50",
      path: "placement-readiness",
    },
  ];

  const quickActions = [
    {
      title: "Assigned Assessments",
      description: "View your upcoming coding tests.",
      icon: FiClipboard,
      path: "assigned-assessments",
    },
    {
      title: "Practice Questions",
      description: "Improve your programming skills.",
      icon: FiCode,
      path: "practice-questions",
    },
    {
      title: "AI Feedback",
      description: "Review coding feedback and suggestions.",
      icon: FiMessageSquare,
      path: "ai-feedback",
    },
    {
      title: "Learning Roadmap",
      description: "Follow your personalized learning plan.",
      icon: FiBookOpen,
      path: "learning-roadmap",
    },
    {
      title: "Skill Recovery",
      description: "Strengthen weak programming topics.",
      icon: FiRefreshCw,
      path: "skill-recovery",
    },
    {
      title: "AI Chatbot",
      description: "Get programming learning assistance.",
      icon: FiMessageSquare,
      path: "ai-chatbot",
    },
  ];

  const goTo = (path, state = {}) => {
    navigate(`/student/${path}`, { state });
  };

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-500">
        <span>Student</span>
        <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">
          Dashboard
        </span>
        <OverviewStatus dashboard={dashboard} />
      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-800">
            Student Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Track your assessments, coding skills and placement preparation.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-xs text-gray-600">
          <FiCalendar className="text-[#AD4719]" size={16} />

          {new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      {/* ================= WELCOME BANNER ================= */}

      <section className="relative mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-[#AD4719] via-[#913A15] to-[#40271E] p-7 text-white">

        <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border-[40px] border-white/5" />

        <div className="pointer-events-none absolute right-32 top-14 h-48 w-48 rounded-full border-[25px] border-white/5" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">

          <div>
            <p className="text-xs font-semibold tracking-widest text-white/70">
              CodePulse SRIT STUDENT WORKSPACE
            </p>

            <h2 className="mt-3 text-3xl font-bold [overflow-wrap:anywhere]">
              Welcome back, {sample ? student.fullName.split(" ")[0] : student.fullName}!
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              Continue your coding journey, complete assigned
              assessments and improve your programming skills
              through personalized practice.
            </p>

            <button
              type="button"
              onClick={() => goTo("assigned-assessments")}
              className="mt-5 flex cursor-pointer items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#AD4719] hover:bg-[#FFF3EB]"
            >
              View Assessments
              <FiArrowRight size={17} />
            </button>
          </div>

          <div className="min-w-[180px] rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <FiCode size={35} className="mb-4 text-white" />

            <p className="text-xs text-white/70">
              Student ID
            </p>

            <h3 className="mt-1 text-lg font-bold">
              {student.rollNumber}
            </h3>

            <p className="mt-2 text-xs text-white/80">
              {[student.department, student.year && "Year " + student.year,
                student.section && "Section " + student.section].filter(Boolean).join(" · ")}
            </p>
          </div>

        </div>
      </section>

      {/* ================= STATISTICS ================= */}
      {!sample && summary && (
        <p className="mb-4 text-xs text-gray-500">
          Scores use published results. {benchmark ? "Readiness target · " + benchmark.role : "A dash means there are no results for that metric yet."}
        </p>
      )}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => goTo(item.path)}
              className={`${panelStyle} cursor-pointer text-left transition-all hover:border-[#EACDBB] hover:bg-[#FFFBF8]`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {item.label}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h3>
                </div>

                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </button>
          );
        })}

      </div>

      {/* ================= ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* PERFORMANCE CHART */}

        <section className={`${panelStyle} xl:col-span-2`}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-gray-800">
                Performance Overview
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Progress across completed assessments.{!sample && " · Sample data"}
              </p>
            </div>

            <span className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
              <FiTrendingUp size={16} />
              +25 pts improvement
            </span>
          </div>

          <PerformanceChart />

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={() => goTo("performance-history")}
              className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#AD4719] hover:underline"
            >
              View Performance History
              <FiArrowRight size={15} />
            </button>
          </div>
        </section>

        {/* ASSESSMENT COMPLETION */}

        <section className={panelStyle}>
          <h2 className="text-base font-semibold text-gray-800">
            Assessment Completion
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Your assigned assessment progress.
          </p>

          <div className="my-6 flex justify-center">
            <div
              className="flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#AD4719 ${completionRate}%, #F1DFD3 0)`,
              }}
            >
              <div className="flex h-[125px] w-[125px] flex-col items-center justify-center rounded-full bg-white">
                <h3 className="text-3xl font-bold text-[#AD4719]">
                  {completionRate}%
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Completed
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-gray-200 p-4">
              <p className="text-xs text-gray-500">Completed</p>

              <h3 className="mt-2 text-2xl font-bold text-green-600">
                {figures.completed ?? "—"}
              </h3>
            </div>

            <div className="rounded-lg border border-gray-200 p-4">
              <p className="text-xs text-gray-500">Pending</p>

              <h3 className="mt-2 text-2xl font-bold text-amber-600">
                {pending}
              </h3>
            </div>
          </div>
        </section>

      </div>

      {/* ================= QUICK ACTIONS ================= */}

      <section className={`${panelStyle} mb-7`}>
        <h2 className="text-lg font-semibold text-gray-800">
          Quick Actions
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Access your learning and assessment features.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {quickActions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => goTo(item.path)}
                className="flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 text-left transition-all hover:border-[#EACDBB] hover:bg-[#FFF8F3]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                  <Icon size={21} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {item.description}
                  </p>
                </div>

                <FiChevronRight className="shrink-0 text-[#AD4719]" />
              </button>
            );
          })}

        </div>
      </section>

      {/* ================= UPCOMING ASSESSMENTS ================= */}
      {!sample && <p className="mb-3 text-xs font-medium text-gray-500">Sample assessments, skills and recommendations</p>}

      <section className={`${panelStyle} mb-7`}>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Upcoming Assessments
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Prepare for your scheduled coding assessments.
            </p>
          </div>

          <button
            type="button"
            onClick={() => goTo("assigned-assessments")}
            className={secondaryButton}
          >
            View All
            <FiArrowRight size={14} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">

          {upcomingAssessments.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-gray-200 p-5 hover:border-[#EACDBB]"
            >
              <div className="flex items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                  <FiClipboard size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {item.id} · {item.language} · {item.difficulty}
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                  {item.status}
                </span>

              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">

                {[
                  ["Questions", item.questions],
                  ["Total Marks", item.marks],
                  ["Duration", `${item.duration} Min`],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">{label}</p>

                    <h3 className="mt-2 text-lg font-bold text-[#AD4719]">
                      {value}
                    </h3>
                  </div>
                ))}

              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                <div className="space-y-2 text-xs text-gray-600">
                  <p className="flex items-center gap-2">
                    <FiCalendar className="text-[#AD4719]" />
                    {item.date}
                  </p>

                  <p className="flex items-center gap-2">
                    <FiClock className="text-[#AD4719]" />
                    {item.time}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    goTo("assigned-assessments", {
                      assessmentId: item.id,
                    })
                  }
                  className={secondaryButton}
                >
                  View Details
                  <FiArrowRight size={14} />
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ================= LANGUAGE SKILLS AND SKILL GAPS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        <section className={panelStyle}>
          <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800">
            <FiCode size={19} className="text-[#AD4719]" />
            Programming Skills
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Your current language-wise proficiency.
          </p>

          <div className="mt-6 space-y-6">

            {languageSkills.map((item) => (
              <div
                key={item.language}
                className="rounded-lg border border-gray-100 p-4"
              >
                <ProgressBar
                  label={item.language}
                  score={item.score}
                  color={
                    item.score >= 80
                      ? "bg-green-500"
                      : item.score >= 60
                        ? "bg-blue-500"
                        : "bg-amber-500"
                  }
                />

                <p className="mt-3 text-xs text-gray-500">
                  {item.score >= 80
                    ? "Advanced"
                    : item.score >= 60
                      ? "Intermediate"
                      : "Beginner"}
                </p>
              </div>
            ))}

          </div>

          <button
            type="button"
            onClick={() => goTo("skill-analysis")}
            className={`${secondaryButton} mt-5 w-full`}
          >
            View Detailed Skill Analysis
            <FiArrowRight size={15} />
          </button>
        </section>

        <section className={panelStyle}>
          <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800">
            <FiTarget size={19} className="text-[#AD4719]" />
            Identified Skill Gaps
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Focus on these topics to improve your coding skills.
          </p>

          <div className="mt-6 space-y-4">

            {skillGaps.map((item) => (
              <div
                key={item.topic}
                className="rounded-xl border border-gray-200 p-4"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-xs font-semibold text-gray-800">
                    {item.topic}
                  </h3>

                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                    {item.priority}
                  </span>
                </div>

                <ProgressBar
                  label="Current Score"
                  score={item.score}
                  color="bg-orange-500"
                />

                <div className="mt-3 flex justify-between gap-3 text-xs">
                  <span className="text-gray-500">
                    Target: {item.target}%
                  </span>

                  <span className="font-semibold text-red-500">
                    {item.target - item.score} pts improvement needed
                  </span>
                </div>
              </div>
            ))}

          </div>

          <button
            type="button"
            onClick={() => goTo("skill-gaps")}
            className={`${secondaryButton} mt-5 w-full`}
          >
            View All Skill Gaps
            <FiArrowRight size={15} />
          </button>
        </section>

      </div>

      {/* ================= PLACEMENT AND RECOVERY ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* PLACEMENT READINESS */}

        <section className={panelStyle}>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
              <FiBriefcase size={24} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-gray-800">
                Placement Readiness
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Role-based skill requirements.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

            <p className="text-xs text-gray-500">
              Preferred Job Role
            </p>

            <h3 className="mt-2 text-lg font-bold text-gray-800">
              {sampleStudent.preferredRole}
            </h3>

            <div className="my-5 flex items-center justify-between">
              <span className="text-4xl font-bold text-[#AD4719]">
                {sampleStudent.placementReadiness}%
              </span>

              <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold text-amber-700">
                Nearly Ready
              </span>
            </div>

            <ProgressBar
              label="Benchmark Achievement"
              score={sampleStudent.placementReadiness}
            />

            <p className="mt-4 text-xs leading-6 text-gray-600">
              Improve Java, data structures, problem solving and
              code quality to meet your preferred role requirements.
            </p>
          </div>

          <button
            type="button"
            onClick={() => goTo("placement-readiness")}
            className={`${secondaryButton} mt-5 w-full`}
          >
            View Placement Readiness
            <FiArrowRight size={15} />
          </button>
        </section>

        {/* SKILL RECOVERY */}

        <section className={panelStyle}>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
              <FiRefreshCw size={24} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-gray-800">
                Skill Recovery Assessment
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Targeted practice assigned by faculty.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-gray-200 p-5">

            <div className="flex items-start justify-between gap-3">

              <div>
                <h3 className="text-sm font-semibold text-gray-800">
                  {recoveryAssessment.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {recoveryAssessment.id} · {recoveryAssessment.language}
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                {recoveryAssessment.status}
              </span>

            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-red-50 p-4">
                <p className="text-xs text-red-600">
                  Previous Score
                </p>

                <h3 className="mt-2 text-2xl font-bold text-red-600">
                  {recoveryAssessment.previousScore}%
                </h3>
              </div>

              <div className="rounded-lg bg-green-50 p-4">
                <p className="text-xs text-green-700">
                  Target Score
                </p>

                <h3 className="mt-2 text-2xl font-bold text-green-600">
                  {recoveryAssessment.targetScore}%
                </h3>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
              <FiAlertCircle size={17} />
              Due Date: {recoveryAssessment.dueDate}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              goTo("skill-recovery", {
                recoveryId: recoveryAssessment.id,
              })
            }
            className={`${primaryButton} mt-5 w-full`}
          >
            View Recovery Assessment
            <FiArrowRight size={16} />
          </button>
        </section>

      </div>

      {/* ================= RECENT RESULTS ================= */}

      <section className="mb-7 overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Recent Assessment Results
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Your latest published assessment results.
            </p>
          </div>

          <button
            type="button"
            onClick={() => goTo("results")}
            className={secondaryButton}
          >
            View All Results
            <FiArrowRight size={15} />
          </button>

        </div>

        <div className="overflow-x-auto codepulse-sidebar-scroll">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200">
              <tr className="text-xs text-gray-500">
                {[
                  "Assessment",
                  "Language",
                  "Date",
                  "Marks",
                  "Percentage",
                  "Result",
                  "Actions",
                ].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>

              {recentResults.map((item) => {
                const percentage = Math.round(
                  item.score / item.totalMarks * 100
                );

                const passed = percentage >= 40;

                return (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {item.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md border border-[#EACDBB] bg-[#FFF3EB] px-3 py-1.5 text-xs font-semibold text-[#AD4719]">
                        {item.language}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-xs text-gray-600">
                      {item.date}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {item.score}/{item.totalMarks}
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#AD4719]">
                      {percentage}%
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                        passed
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-600"
                      }`}>
                        {passed ? "Pass" : "Fail"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          goTo("results", {
                            assessmentId: item.id,
                          })
                        }
                        className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#AD4719] hover:underline"
                      >
                        View Result
                        <FiArrowRight size={14} />
                      </button>
                    </td>

                  </tr>
                );
              })}

            </tbody>
          </table>

        </div>
      </section>

      {/* ================= LEARNING ASSISTANT ================= */}

      <section className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#AD4719] text-white">
            <FiMessageSquare size={27} />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800">
              Need Help with Programming?
            </h2>

            <p className="mt-2 text-xs leading-6 text-gray-500">
              Explore programming concepts, clarify doubts and
              get learning guidance from your AI assistant.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={() => goTo("ai-chatbot")}
          className={primaryButton}
        >
          Open AI Assistant
          <FiArrowRight size={17} />
        </button>

      </section>

      <p className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
        <FiActivity size={14} />
        CodePulse SRIT · Student Workspace · Demo Data
      </p>

    </div>
  );
};

export default StudentDashboard;
