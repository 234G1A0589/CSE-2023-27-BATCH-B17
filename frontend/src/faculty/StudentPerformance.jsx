
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiUsers,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiTrendingUp,
  FiTrendingDown,
  FiAward,
  FiClipboard,
  FiCheckCircle,
  FiDownload,
  FiCode,
  FiActivity,
  FiBarChart2,
  FiTarget,
  FiInfo,
  FiArrowRight,
  FiMinus,
} from "react-icons/fi";

// ================= DUMMY STUDENT DATA =================

const initialStudents = [
  {
    id: 1,
    fullName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    totalAssessments: 10,
    skillScore: 82,
    skillGaps: 0,

    languageSkills: [
      { language: "Python", score: 88 },
      { language: "Java", score: 76 },
      { language: "C", score: 79 },
    ],

    history: [
      {
        id: "ASM010",
        title: "Programming Basics",
        language: "Python",
        date: "2026-11-02",
        score: 75,
        totalMarks: 100,
        quality: 76,
      },
      {
        id: "ASM011",
        title: "Loops and Conditions",
        language: "Python",
        date: "2026-11-05",
        score: 82,
        totalMarks: 100,
        quality: 81,
      },
      {
        id: "ASM012",
        title: "Array Programming",
        language: "C",
        date: "2026-11-08",
        score: 85,
        totalMarks: 100,
        quality: 84,
      },
      {
        id: "ASM013",
        title: "Java Fundamentals",
        language: "Java",
        date: "2026-11-12",
        score: 88,
        totalMarks: 100,
        quality: 85,
      },
      {
        id: "ASM014",
        title: "String Operations",
        language: "Python",
        date: "2026-11-15",
        score: 90,
        totalMarks: 100,
        quality: 88,
      },
      {
        id: "ASM015",
        title: "Searching Algorithms",
        language: "Python",
        date: "2026-11-20",
        score: 92,
        totalMarks: 100,
        quality: 90,
      },
      {
        id: "ASM001",
        title: "Python Fundamentals Assessment",
        language: "Python",
        date: "2026-11-25",
        score: 75,
        totalMarks: 100,
        quality: 79,
      },
      {
        id: "ASM016",
        title: "Advanced Coding Practice",
        language: "Java",
        date: "2026-11-28",
        score: 93,
        totalMarks: 100,
        quality: 92,
      },
    ],
  },

  {
    id: 2,
    fullName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    totalAssessments: 10,
    skillScore: 66,
    skillGaps: 2,

    languageSkills: [
      { language: "Python", score: 72 },
      { language: "Java", score: 64 },
      { language: "C", score: 58 },
    ],

    history: [
      {
        id: "ASM010",
        title: "Programming Basics",
        language: "Python",
        date: "2026-11-02",
        score: 55,
        totalMarks: 100,
        quality: 58,
      },
      {
        id: "ASM011",
        title: "Loops and Conditions",
        language: "Python",
        date: "2026-11-05",
        score: 60,
        totalMarks: 100,
        quality: 62,
      },
      {
        id: "ASM012",
        title: "Array Programming",
        language: "C",
        date: "2026-11-08",
        score: 65,
        totalMarks: 100,
        quality: 64,
      },
      {
        id: "ASM013",
        title: "Java Fundamentals",
        language: "Java",
        date: "2026-11-12",
        score: 68,
        totalMarks: 100,
        quality: 65,
      },
      {
        id: "ASM014",
        title: "String Operations",
        language: "Python",
        date: "2026-11-15",
        score: 72,
        totalMarks: 100,
        quality: 70,
      },
      {
        id: "ASM015",
        title: "Searching Algorithms",
        language: "Python",
        date: "2026-11-20",
        score: 76,
        totalMarks: 100,
        quality: 72,
      },
      {
        id: "ASM017",
        title: "Coding Practice Assessment",
        language: "Python",
        date: "2026-11-27",
        score: 80,
        totalMarks: 100,
        quality: 78,
      },
    ],
  },

  {
    id: 3,
    fullName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    totalAssessments: 10,
    skillScore: 49,
    skillGaps: 4,

    languageSkills: [
      { language: "Python", score: 48 },
      { language: "Java", score: 40 },
      { language: "C", score: 55 },
    ],

    history: [
      {
        id: "ASM018",
        title: "Basic Programming",
        language: "C",
        date: "2026-11-03",
        score: 40,
        totalMarks: 100,
        quality: 45,
      },
      {
        id: "ASM019",
        title: "Control Statements",
        language: "Python",
        date: "2026-11-07",
        score: 45,
        totalMarks: 100,
        quality: 48,
      },
      {
        id: "ASM020",
        title: "Array Fundamentals",
        language: "C",
        date: "2026-11-12",
        score: 50,
        totalMarks: 100,
        quality: 52,
      },
      {
        id: "ASM021",
        title: "Object-Oriented Programming",
        language: "Java",
        date: "2026-11-20",
        score: 35,
        totalMarks: 100,
        quality: 40,
      },
      {
        id: "ASM022",
        title: "Programming Recovery Practice",
        language: "Python",
        date: "2026-11-27",
        score: 70,
        totalMarks: 100,
        quality: 65,
      },
    ],
  },
];

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-800
  outline-none placeholder:text-gray-400
  focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
  transition-all duration-200
`;

const selectStyle = `
  cursor-pointer rounded-lg border border-gray-200
  bg-white px-3 py-3 text-sm text-gray-600
  outline-none focus:border-[#AD4719]
`;

const primaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg bg-[#AD4719]
  px-5 py-3 text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg border border-gray-200
  bg-white px-4 py-2.5 text-sm font-medium
  text-gray-600 transition-all hover:bg-gray-50
`;

const actionButton = `
  flex h-9 w-9 cursor-pointer items-center
  justify-center rounded-lg border border-gray-200
  transition-all duration-200
`;

const modalOverlay = `
  fixed inset-0 z-[9999] flex items-center
  justify-center bg-black/20
  backdrop-blur-[2px] p-4
`;

// ================= HELPER FUNCTIONS =================

const getAverage = (values) => {

  if (values.length === 0) return 0;

  return Math.round(
    values.reduce((sum, value) => sum + value, 0) /
      values.length
  );
};

const getPercentage = (item) => {

  if (item.totalMarks <= 0) return 0;

  return (item.score / item.totalMarks) * 100;
};

const getPerformanceLevel = (score) => {

  if (score >= 80) return "Excellent";

  if (score >= 60) return "Good";

  if (score >= 40) return "Average";

  return "Needs Improvement";
};

const getScoreColor = (score) => {

  if (score >= 80) return "text-green-600";

  if (score >= 60) return "text-blue-600";

  if (score >= 40) return "text-amber-600";

  return "text-red-500";
};

const getBarColor = (score) => {

  if (score >= 80) return "bg-green-500";

  if (score >= 60) return "bg-blue-500";

  if (score >= 40) return "bg-amber-500";

  return "bg-red-500";
};

const getBadgeStyle = (status) => {

  switch (status) {

    case "Excellent":
    case "Pass":
    case "Improving":
      return "bg-green-50 text-green-700";

    case "Good":
    case "Stable":
      return "bg-blue-50 text-blue-700";

    case "Average":
      return "bg-amber-50 text-amber-700";

    case "Needs Improvement":
    case "Fail":
    case "Declining":
      return "bg-red-50 text-red-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );

// ================= DERIVE STUDENT PERFORMANCE =================

const getStudentPerformance = (student) => {

  const history = [...student.history].sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  const percentages = history.map(getPercentage);

  const completed = history.length;

  const passed = history.filter(
    (item) => getPercentage(item) >= 40
  ).length;

  const failed = completed - passed;

  const averageScore = getAverage(percentages);

  const highestScore =
    completed > 0
      ? Math.max(...percentages)
      : 0;

  const lowestScore =
    completed > 0
      ? Math.min(...percentages)
      : 0;

  const averageQuality = getAverage(
    history.map((item) => item.quality)
  );

  const completionRate =
    student.totalAssessments > 0
      ? Math.round(
          (completed / student.totalAssessments) * 100
        )
      : 0;

  const passRate =
    completed > 0
      ? Math.round((passed / completed) * 100)
      : 0;

  const firstScore = percentages[0] ?? 0;

  const latestScore =
    percentages[percentages.length - 1] ?? 0;

  const improvement =
    completed >= 2
      ? latestScore - firstScore
      : 0;

  const trend =
    completed < 2
      ? "Insufficient Data"
      : improvement > 0
        ? "Improving"
        : improvement < 0
          ? "Declining"
          : "Stable";

  return {
    ...student,
    history,
    completed,
    passed,
    failed,
    averageScore,
    highestScore,
    lowestScore,
    averageQuality,
    completionRate,
    passRate,
    latestScore,
    improvement,
    trend,
    performanceLevel: getPerformanceLevel(
      averageScore
    ),
  };
};

// ================= STATUS BADGE =================

const StatusBadge = ({ status }) => (

  <span
    className={`
      inline-flex rounded-full px-3 py-1.5
      text-xs font-medium
      ${getBadgeStyle(status)}
    `}
  >
    {status}
  </span>

);

// ================= PROGRESS BAR =================

const ProgressBar = ({ label, value }) => (

  <div>

    <div className="mb-2 flex justify-between gap-3 text-sm">

      <span className="text-gray-600">
        {label}
      </span>

      <span className={`font-semibold ${getScoreColor(value)}`}>
        {value}%
      </span>

    </div>

    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

      <div
        className={`h-full rounded-full ${getBarColor(value)}`}
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
        }}
      />

    </div>

  </div>

);

// ================= REUSABLE MODAL =================

const Modal = ({
  title,
  subtitle,
  onClose,
  children,
}) => (

  <div
    className={modalOverlay}
    onClick={onClose}
  >

    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => e.stopPropagation()}
      className="
        w-full max-w-[1000px] max-h-[90vh]
        overflow-y-auto hide-scrollbar rounded-2xl
        border border-gray-200 bg-white shadow-xl
      "
    >

      <div className="flex items-center justify-between gap-4 border-b border-gray-100 p-6">

        <div>

          <h2 className="text-xl font-bold text-gray-800">
            {title}
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {subtitle}
          </p>

        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="
            cursor-pointer rounded-lg p-2
            text-gray-400 hover:bg-gray-50
            hover:text-gray-800
          "
        >
          <FiX size={23} />
        </button>

      </div>

      {children}

    </div>

  </div>

);

// ================= PERFORMANCE TREND CHART =================

const PerformanceChart = ({ history }) => {

  if (history.length === 0) {

    return (

      <div className="rounded-lg bg-gray-50 p-8 text-center text-sm text-gray-500">
        No performance history available.
      </div>

    );
  }

  const chartWidth = 720;

  const chartHeight = 250;

  const leftPadding = 45;

  const rightPadding = 25;

  const topPadding = 20;

  const bottomPadding = 45;

  const plotWidth =
    chartWidth - leftPadding - rightPadding;

  const plotHeight =
    chartHeight - topPadding - bottomPadding;

  const points = history.map((item, index) => {

    const percentage = getPercentage(item);

    const x =
      history.length === 1
        ? leftPadding + plotWidth / 2
        : leftPadding +
          (index / (history.length - 1)) *
            plotWidth;

    const y =
      topPadding +
      (1 - percentage / 100) * plotHeight;

    return {
      x,
      y,
      percentage,
      date: item.date,
      title: item.title,
    };
  });

  const linePoints = points
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const baseY = topPadding + plotHeight;

  const areaPoints =
    `${points[0].x},${baseY} ` +
    linePoints +
    ` ${points[points.length - 1].x},${baseY}`;

  return (

    <div className="overflow-x-auto hide-scrollbar">

      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-auto w-full min-w-[550px]"
        role="img"
        aria-label="Assessment performance trend"
      >

        {/* ================= GRID LINES ================= */}

        {[0, 25, 50, 75, 100].map((value) => {

          const y =
            topPadding +
            (1 - value / 100) * plotHeight;

          return (

            <g key={value}>

              <line
                x1={leftPadding}
                y1={y}
                x2={chartWidth - rightPadding}
                y2={y}
                stroke="#E5E7EB"
                strokeDasharray="4 4"
              />

              <text
                x={leftPadding - 10}
                y={y + 4}
                fontSize="10"
                fill="#6B7280"
                textAnchor="end"
              >

                {value}%

              </text>

            </g>

          );

        })}

        {/* ================= PASSING THRESHOLD ================= */}

        <line
          x1={leftPadding}
          x2={chartWidth - rightPadding}
          y1={topPadding + 0.6 * plotHeight}
          y2={topPadding + 0.6 * plotHeight}
          stroke="#DC2626"
          strokeWidth="1"
          strokeDasharray="6 5"
        />

        {/* ================= CHART AREA ================= */}

        {points.length > 1 && (

          <polygon
            points={areaPoints}
            fill="#FFF3EB"
          />

        )}

        {/* ================= PERFORMANCE LINE ================= */}

        <polyline
          points={linePoints}
          fill="none"
          stroke="#AD4719"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* ================= CHART POINTS ================= */}

        {points.map((point, index) => (

          <g key={index}>

            <circle
              cx={point.x}
              cy={point.y}
              r="5"
              fill="#FFFFFF"
              stroke="#AD4719"
              strokeWidth="2.5"
            >

              <title>
                {point.title}: {point.percentage.toFixed(1)}%
              </title>

            </circle>

            <text
              x={point.x}
              y={point.y - 12}
              fill="#AD4719"
              fontSize="11"
              fontWeight="600"
              textAnchor="middle"
            >

              {point.percentage.toFixed(0)}%

            </text>

            <text
              x={point.x}
              y={baseY + 22}
              fill="#6B7280"
              fontSize="10"
              textAnchor="middle"
            >

              {formatDate(point.date).slice(0, 6)}

            </text>

          </g>

        ))}

      </svg>

      <div className="mt-3 flex flex-wrap justify-center gap-5 text-xs text-gray-500">

        <span className="flex items-center gap-2">

          <span className="h-2.5 w-2.5 rounded-full bg-[#AD4719]" />

          Assessment Score

        </span>

        <span className="flex items-center gap-2">

          <span className="w-5 border-t border-dashed border-red-500" />

          Passing Threshold (40%)

        </span>

      </div>

    </div>

  );
};

// ================= MAIN COMPONENT =================

const StudentPerformance = () => {

  const navigate = useNavigate();

  // ================= STATES =================

  const [students] = useState(initialStudents);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [yearFilter, setYearFilter] =
    useState("All");

  const [performanceFilter, setPerformanceFilter] =
    useState("All");

  const [trendFilter, setTrendFilter] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("Highest Score");

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [modalTab, setModalTab] =
    useState("Overview");

  const [historyLanguage, setHistoryLanguage] =
    useState("All");

  // ================= DERIVED DATA =================

  const studentRows = students.map(
    getStudentPerformance
  );

  const totalCompleted = studentRows.reduce(
    (sum, student) =>
      sum + student.completed,
    0
  );

  const totalAssigned = studentRows.reduce(
    (sum, student) =>
      sum + student.totalAssessments,
    0
  );

  const totalPassed = studentRows.reduce(
    (sum, student) =>
      sum + student.passed,
    0
  );

  const averageScore = getAverage(
    studentRows.map(
      (student) => student.averageScore
    )
  );

  const overallPassRate =
    totalCompleted > 0
      ? Math.round(
          (totalPassed / totalCompleted) * 100
        )
      : 0;

  const completionRate =
    totalAssigned > 0
      ? Math.round(
          (totalCompleted / totalAssigned) * 100
        )
      : 0;

  const topPerformers = studentRows.filter(
    (student) => student.averageScore >= 80
  );

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: FiUsers,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Average Performance",
      value: `${averageScore}%`,
      icon: FiActivity,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Assessment Completion",
      value: `${completionRate}%`,
      icon: FiClipboard,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
    {
      title: "Overall Pass Rate",
      value: `${overallPassRate}%`,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Top Performers",
      value: topPerformers.length,
      icon: FiAward,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
  ];

  // ================= LANGUAGE PERFORMANCE =================

  const languagePerformance = [
    "Python",
    "Java",
    "C",
  ].map((language) => {

    const records = students.flatMap(
      (student) =>
        student.history.filter(
          (item) => item.language === language
        )
    );

    return {
      language,
      score: getAverage(
        records.map(getPercentage)
      ),
      assessments: records.length,
    };
  });

  // ================= DEPARTMENT PERFORMANCE =================

  const departments = [
    ...new Set(
      students.map(
        (student) => student.department
      )
    ),
  ];

  const departmentPerformance = departments.map(
    (department) => {

      const members = studentRows.filter(
        (student) =>
          student.department === department
      );

      return {
        department,
        students: members.length,
        score: getAverage(
          members.map(
            (student) => student.averageScore
          )
        ),
      };

    }
  );

  // ================= PERFORMANCE DISTRIBUTION =================

  const performanceDistribution = [
    {
      label: "Excellent",
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      label: "Good",
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      label: "Average",
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      label: "Needs Improvement",
      color: "text-red-500",
      background: "bg-red-50",
    },
  ].map((item) => ({
    ...item,
    count: studentRows.filter(
      (student) =>
        student.performanceLevel === item.label
    ).length,
  }));

  // ================= FILTER OPTIONS =================

  const yearOptions = [
    ...new Set(
      students
        .filter(
          (student) =>
            departmentFilter === "All" ||
            student.department === departmentFilter
        )
        .map((student) => student.year)
    ),
  ].sort();

  // ================= FILTER STUDENTS =================

  const filteredStudents = studentRows
    .filter((student) => {

      const value =
        search.trim().toLowerCase();

      const matchesSearch =
        student.fullName.toLowerCase().includes(value) ||
        student.rollNumber.toLowerCase().includes(value) ||
        student.department.toLowerCase().includes(value);

      const matchesDepartment =
        departmentFilter === "All" ||
        student.department === departmentFilter;

      const matchesYear =
        yearFilter === "All" ||
        student.year === yearFilter;

      const matchesPerformance =
        performanceFilter === "All" ||
        student.performanceLevel === performanceFilter;

      const matchesTrend =
        trendFilter === "All" ||
        student.trend === trendFilter;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesYear &&
        matchesPerformance &&
        matchesTrend
      );

    })
    .sort((a, b) => {

      if (sortBy === "Lowest Score") {

        return a.averageScore - b.averageScore;
      }

      if (sortBy === "Student Name") {

        return a.fullName.localeCompare(b.fullName);
      }

      if (sortBy === "Most Improved") {

        return b.improvement - a.improvement;
      }

      return b.averageScore - a.averageScore;

    });

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");

    setDepartmentFilter("All");

    setYearFilter("All");

    setPerformanceFilter("All");

    setTrendFilter("All");

    setSortBy("Highest Score");
  };

  // ================= STUDENT DETAILS =================

  const openStudentDetails = (student) => {

    setSelectedStudent(student);

    setModalTab("Overview");

    setHistoryLanguage("All");
  };

  const closeStudentDetails = () => {

    setSelectedStudent(null);

    setModalTab("Overview");

    setHistoryLanguage("All");
  };

  // ================= NAVIGATE TO SKILL GAPS =================

  const openSkillGaps = () => {

    navigate("/faculty/skill-gaps");
  };

  // ================= EXPORT PERFORMANCE REPORT =================

  const exportReport = () => {

    if (filteredStudents.length === 0) {

      toast.warning(
        "No student performance records available."
      );

      return;
    }

    const escapeCSV = (value) => {

      let text = String(value ?? "");

      if (
        /^\s*[=+\-@]/.test(text) ||
        /^[\t\r\n]/.test(text)
      ) {

        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const headers = [
      "Student Name",
      "Roll Number",
      "Department",
      "Year",
      "Section",
      "Assigned Assessments",
      "Completed Assessments",
      "Passed Assessments",
      "Failed Assessments",
      "Average Score (%)",
      "Highest Score (%)",
      "Lowest Score (%)",
      "Code Quality (%)",
      "Skill Score (%)",
      "Skill Gaps",
      "Pass Rate (%)",
      "Completion Rate (%)",
      "Improvement (Percentage Points)",
      "Performance Level",
      "Performance Trend",
    ];

    const rows = filteredStudents.map(
      (student) => [
        student.fullName,
        student.rollNumber,
        student.department,
        student.year,
        student.section,
        student.totalAssessments,
        student.completed,
        student.passed,
        student.failed,
        student.averageScore,
        student.highestScore,
        student.lowestScore,
        student.averageQuality,
        student.skillScore,
        student.skillGaps,
        student.passRate,
        student.completionRate,
        student.improvement,
        student.performanceLevel,
        student.trend,
      ]
    );

    const csv = [headers, ...rows]
      .map(
        (row) =>
          row.map(escapeCSV).join(",")
      )
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      "CODEDEX_Student_Performance_Report.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );

    toast.success(
      "Student performance report export initiated."
    );
  };

  // ================= PAGE UI =================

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
          Student Performance
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Student Performance
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor coding assessment results, student progress and academic performance.
          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <button
            type="button"
            onClick={openSkillGaps}
            className={secondaryButton}
          >

            <FiTarget size={17} />

            View Skill Gaps

          </button>

          <button
            type="button"
            onClick={exportReport}
            className={primaryButton}
          >

            <FiDownload size={17} />

            Export Report

          </button>

        </div>

      </div>

      {/* ================= STATISTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="
                rounded-xl border border-gray-200
                bg-white p-5 transition-all
                hover:border-[#EACDBB]
              "
            >

              <div className="flex items-center justify-between gap-3">

                <div>

                  <p className="text-xs font-medium text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`
                    flex h-11 w-11 shrink-0
                    items-center justify-center rounded-xl
                    ${item.background} ${item.color}
                  `}
                >

                  <Icon size={22} />

                </div>

              </div>

            </div>

          );

        })}

      </div>

      {/* ================= INFORMATION ================= */}

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

        <FiInfo
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#AD4719]">
            Student Performance Monitoring
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Performance is calculated using completed assessment
            results. Faculty can monitor student marks, code
            quality, completion rates and improvement trends
            to identify students requiring additional support.
          </p>

          <p className="mt-2 text-xs font-medium text-[#AD4719]">
            Demo Mode: Performance statistics use sample assessment records.
          </p>

        </div>

      </div>

      {/* ================= ANALYTICS SECTION ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ================= ASSESSMENT COMPLETION ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Assessment Completion
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Overall assigned assessment participation.
          </p>

          <div className="my-6 flex justify-center">

            <div
              className="flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(
                  #AD4719 ${completionRate}%,
                  #F1DFD3 0
                )`,
              }}
            >

              <div className="flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full bg-white">

                <span className="text-3xl font-bold text-[#AD4719]">
                  {completionRate}%
                </span>

                <span className="mt-1 text-[10px] text-gray-500">
                  Completed
                </span>

              </div>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-3">

            <div className="rounded-lg border border-gray-200 p-3">

              <p className="text-xs text-gray-500">
                Completed
              </p>

              <h3 className="mt-2 text-xl font-bold text-green-600">
                {totalCompleted}
              </h3>

            </div>

            <div className="rounded-lg border border-gray-200 p-3">

              <p className="text-xs text-gray-500">
                Remaining
              </p>

              <h3 className="mt-2 text-xl font-bold text-amber-600">
                {totalAssigned - totalCompleted}
              </h3>

            </div>

          </div>

        </section>

        {/* ================= LANGUAGE PERFORMANCE ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Language-wise Performance
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Average assessment marks by programming language.
          </p>

          <div className="mt-8 flex h-[175px] items-end justify-around gap-4 border-b border-gray-200">

            {languagePerformance.map((item) => (

              <div
                key={item.language}
                className="flex h-full flex-1 flex-col justify-end"
              >

                <div
                  className="
                    relative mx-auto w-full max-w-[65px]
                    rounded-t-lg bg-[#AD4719]
                    transition-all duration-300
                  "
                  style={{
                    height: `${item.score}%`,
                  }}
                >

                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-sm font-bold text-[#AD4719]">
                    {item.score}%
                  </span>

                </div>

              </div>

            ))}

          </div>

          <div className="mt-3 flex justify-around gap-4">

            {languagePerformance.map((item) => (

              <div
                key={item.language}
                className="flex-1 text-center"
              >

                <p className="text-xs font-semibold text-gray-600">
                  {item.language}
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
                  {item.assessments} Results
                </p>

              </div>

            ))}

          </div>

        </section>

        {/* ================= DEPARTMENT PERFORMANCE ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Department Performance
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Average student scores by department.
          </p>

          <div className="mt-6 space-y-5">

            {departmentPerformance.map((item) => (

              <div
                key={item.department}
                className="rounded-lg border border-gray-100 p-4"
              >

                <ProgressBar
                  label={item.department}
                  value={item.score}
                />

                <div className="mt-3 flex items-center justify-between gap-2">

                  <span className="text-xs text-gray-500">
                    {item.students} Student(s)
                  </span>

                  <button
                    type="button"
                    onClick={() => {

                      clearFilters();

                      setDepartmentFilter(
                        item.department
                      );

                    }}
                    className="
                      cursor-pointer text-xs
                      font-semibold text-[#AD4719]
                      hover:underline
                    "
                  >
                    View Students
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

      {/* ================= PERFORMANCE DISTRIBUTION ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <h2 className="text-base font-semibold text-gray-800">
          Performance Distribution
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Classification based on average assessment percentages.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {performanceDistribution.map((item) => (

            <button
              key={item.label}
              type="button"
              onClick={() => {

                clearFilters();

                setPerformanceFilter(item.label);

              }}
              className={`
                cursor-pointer rounded-xl
                border p-5 text-center transition-all
                hover:border-[#AD4719]
                ${item.background}
                ${
                  performanceFilter === item.label
                    ? "border-[#AD4719]"
                    : "border-transparent"
                }
              `}
            >

              <h3 className={`text-3xl font-bold ${item.color}`}>
                {item.count}
              </h3>

              <p className="mt-2 text-xs font-medium text-gray-600">
                {item.label}
              </p>

            </button>

          ))}

        </div>

      </section>

      {/* ================= STUDENT PERFORMANCE TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Individual Student Performance
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review student marks, completion and improvement trends.
          </p>

          {/* ================= SEARCH ================= */}

          <div className="relative mt-5">

            <FiSearch
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search student name or roll number..."
              aria-label="Search students"
              className={`${inputStyle} pl-10`}
            />

          </div>

          {/* ================= FILTERS ================= */}

          <div className="mt-3 flex flex-wrap items-center gap-3">

            <select
              value={departmentFilter}
              onChange={(e) => {

                setDepartmentFilter(e.target.value);

                setYearFilter("All");

              }}
              className={selectStyle}
              aria-label="Filter by department"
            >

              <option value="All">
                All Departments
              </option>

              {departments.map((department) => (

                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>

              ))}

            </select>

            <select
              value={yearFilter}
              onChange={(e) =>
                setYearFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by year"
            >

              <option value="All">
                All Years
              </option>

              {yearOptions.map((year) => (

                <option key={year} value={year}>
                  Year {year}
                </option>

              ))}

            </select>

            <select
              value={performanceFilter}
              onChange={(e) =>
                setPerformanceFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by performance"
            >

              <option value="All">
                All Performance Levels
              </option>

              <option value="Excellent">
                Excellent
              </option>

              <option value="Good">
                Good
              </option>

              <option value="Average">
                Average
              </option>

              <option value="Needs Improvement">
                Needs Improvement
              </option>

            </select>

            <select
              value={trendFilter}
              onChange={(e) =>
                setTrendFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by performance trend"
            >

              <option value="All">
                All Trends
              </option>

              <option value="Improving">
                Improving
              </option>

              <option value="Stable">
                Stable
              </option>

              <option value="Declining">
                Declining
              </option>

              <option value="Insufficient Data">
                Insufficient Data
              </option>

            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value)
              }
              className={selectStyle}
              aria-label="Sort student performance"
            >

              <option value="Highest Score">
                Highest Score
              </option>

              <option value="Lowest Score">
                Lowest Score
              </option>

              <option value="Student Name">
                Student Name
              </option>

              <option value="Most Improved">
                Most Improved
              </option>

            </select>

            <button
              type="button"
              onClick={clearFilters}
              className={secondaryButton}
            >
              Clear Filters
            </button>

          </div>

        </div>

        {/* ================= TABLE CONTENT ================= */}

        <div className="overflow-x-auto codedex-sidebar-scroll">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Student",
                  "Assessments",
                  "Avg. Score",
                  "Pass Rate",
                  "Skill Score",
                  "Performance",
                  "Trend",
                  "Actions",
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

              {filteredStudents.length > 0 ? (

                filteredStudents.map((student, index) => (

                  <tr
                    key={student.id}
                    className="
                      border-b border-gray-100
                      transition-colors hover:bg-[#FFFBF8]
                    "
                  >

                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* ================= STUDENT ================= */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] font-bold text-[#AD4719]">

                          {student.fullName.charAt(0)}

                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {student.fullName}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {student.rollNumber}
                          </p>

                          <p className="mt-1 text-[10px] text-gray-400">

                            {student.department} · Year{" "}
                            {student.year} - {student.section}

                          </p>

                        </div>

                      </div>

                    </td>

                    {/* ================= ASSESSMENTS ================= */}

                    <td className="px-5 py-4">

                      <p className="font-semibold text-gray-700">

                        {student.completed}/
                        {student.totalAssessments}

                      </p>

                      <p className="mt-1 text-[10px] text-gray-500">
                        {student.completionRate}% Completed
                      </p>

                    </td>

                    {/* ================= AVERAGE SCORE ================= */}

                    <td className="px-5 py-4">

                      <p className={`font-bold ${getScoreColor(student.averageScore)}`}>

                        {student.averageScore}%

                      </p>

                      <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-gray-100">

                        <div
                          className={`h-full rounded-full ${getBarColor(student.averageScore)}`}
                          style={{
                            width: `${student.averageScore}%`,
                          }}
                        />

                      </div>

                    </td>

                    {/* ================= PASS RATE ================= */}

                    <td className="px-5 py-4 font-semibold text-green-600">
                      {student.passRate}%
                    </td>

                    {/* ================= SKILL SCORE ================= */}

                    <td className="px-5 py-4 font-semibold text-[#AD4719]">
                      {student.skillScore}%
                    </td>

                    {/* ================= PERFORMANCE ================= */}

                    <td className="px-5 py-4">

                      <StatusBadge
                        status={student.performanceLevel}
                      />

                    </td>

                    {/* ================= TREND ================= */}

                    <td className="px-5 py-4">

                      <div
                        className={`
                          flex items-center gap-1.5
                          text-xs font-semibold
                          ${
                            student.improvement > 0
                              ? "text-green-600"
                              : student.improvement < 0
                                ? "text-red-500"
                                : "text-gray-500"
                          }
                        `}
                      >

                        {student.improvement > 0 ? (

                          <FiTrendingUp size={17} />

                        ) : student.improvement < 0 ? (

                          <FiTrendingDown size={17} />

                        ) : (

                          <FiMinus size={17} />

                        )}

                        {student.improvement > 0
                          ? "+"
                          : ""}

                        {student.improvement.toFixed(0)} pts

                      </div>

                      <p className="mt-1 text-[10px] text-gray-500">
                        {student.trend}
                      </p>

                    </td>

                    {/* ================= ACTIONS ================= */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            openStudentDetails(student)
                          }
                          title="View Student Performance"
                          aria-label={`View performance for ${student.fullName}`}
                          className={`
                            ${actionButton}
                            text-blue-600 hover:bg-blue-50
                            hover:border-blue-200
                          `}
                        >

                          <FiEye size={16} />

                        </button>

                        <button
                          type="button"
                          onClick={openSkillGaps}
                          title="View Skill Gaps"
                          aria-label="Open student skill gaps page"
                          className={`
                            ${actionButton}
                            text-[#AD4719]
                            hover:bg-[#FFF3EB]
                            hover:border-[#EACDBB]
                          `}
                        >

                          <FiTarget size={16} />

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan={9}
                    className="px-5 py-16 text-center"
                  >

                    <FiBarChart2
                      size={35}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Student Records Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      No students match the selected filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719] hover:underline"
                    >
                      Clear Filters
                    </button>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ================= TABLE FOOTER ================= */}

        <div className="border-t border-gray-100 px-5 py-4">

          <p className="text-xs text-gray-500">

            Showing {filteredStudents.length} of{" "}
            {students.length} students

          </p>

        </div>

      </section>

      {/* ================= STUDENT PERFORMANCE MODAL ================= */}

      {selectedStudent && (

        <Modal
          title="Student Performance Details"
          subtitle={`${selectedStudent.fullName} · ${selectedStudent.rollNumber}`}
          onClose={closeStudentDetails}
        >

          {/* ================= MODAL TABS ================= */}

          <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-6">

            {[
              {
                label: "Overview",
                icon: FiActivity,
              },
              {
                label: "Assessment History",
                icon: FiClipboard,
              },
              {
                label: "Performance Trend",
                icon: FiTrendingUp,
              },
              {
                label: "Language Performance",
                icon: FiCode,
              },
              {
                label: "Skill Summary",
                icon: FiTarget,
              },
            ].map((tab) => {

              const Icon = tab.icon;

              return (

                <button
                  key={tab.label}
                  type="button"
                  onClick={() =>
                    setModalTab(tab.label)
                  }
                  className={`
                    flex shrink-0 cursor-pointer
                    items-center gap-2 border-b-2
                    px-3 py-4 text-xs font-semibold
                    transition-all
                    ${
                      modalTab === tab.label
                        ? "border-[#AD4719] text-[#AD4719]"
                        : "border-transparent text-gray-500 hover:text-[#AD4719]"
                    }
                  `}
                >

                  <Icon size={16} />

                  {tab.label}

                </button>

              );

            })}

          </div>

          {/* ================= MODAL BODY ================= */}

          <div className="space-y-6 p-6">

            {/* ================= OVERVIEW TAB ================= */}

            {modalTab === "Overview" && (

              <>

                <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#AD4719] text-2xl font-bold text-white">

                    {selectedStudent.fullName.charAt(0)}

                  </div>

                  <div className="flex-1">

                    <h3 className="text-lg font-bold text-gray-800">
                      {selectedStudent.fullName}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {selectedStudent.rollNumber}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">

                      {selectedStudent.department}
                      {" · Year "}
                      {selectedStudent.year}
                      {" · Section "}
                      {selectedStudent.section}

                    </p>

                  </div>

                  <StatusBadge
                    status={selectedStudent.performanceLevel}
                  />

                </div>

                {/* ================= PERFORMANCE METRICS ================= */}

                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

                  {[
                    {
                      label: "Average Score",
                      value: `${selectedStudent.averageScore}%`,
                      color: "text-[#AD4719]",
                    },
                    {
                      label: "Highest Score",
                      value: `${selectedStudent.highestScore}%`,
                      color: "text-green-600",
                    },
                    {
                      label: "Lowest Score",
                      value: `${selectedStudent.lowestScore}%`,
                      color: "text-red-500",
                    },
                    {
                      label: "Average Code Quality",
                      value: `${selectedStudent.averageQuality}%`,
                      color: "text-blue-600",
                    },
                    {
                      label: "Pass Rate",
                      value: `${selectedStudent.passRate}%`,
                      color: "text-green-600",
                    },
                    {
                      label: "Overall Skill Score",
                      value: `${selectedStudent.skillScore}%`,
                      color: "text-[#AD4719]",
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="rounded-xl border border-gray-200 p-5"
                    >

                      <p className="text-xs text-gray-500">
                        {item.label}
                      </p>

                      <h3 className={`mt-3 text-2xl font-bold ${item.color}`}>
                        {item.value}
                      </h3>

                    </div>

                  ))}

                </div>

                {/* ================= ASSESSMENT SUMMARY ================= */}

                <section className="rounded-xl border border-gray-200 p-5">

                  <h3 className="mb-5 text-sm font-semibold text-gray-800">
                    Assessment Completion Summary
                  </h3>

                  <ProgressBar
                    label="Completion Rate"
                    value={selectedStudent.completionRate}
                  />

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">

                    {[
                      {
                        label: "Assigned",
                        value: selectedStudent.totalAssessments,
                        color: "text-[#AD4719]",
                      },
                      {
                        label: "Completed",
                        value: selectedStudent.completed,
                        color: "text-blue-600",
                      },
                      {
                        label: "Passed",
                        value: selectedStudent.passed,
                        color: "text-green-600",
                      },
                      {
                        label: "Failed",
                        value: selectedStudent.failed,
                        color: "text-red-500",
                      },
                    ].map((item) => (

                      <div
                        key={item.label}
                        className="rounded-lg bg-gray-50 p-4"
                      >

                        <p className="text-xs text-gray-500">
                          {item.label}
                        </p>

                        <h3 className={`mt-2 text-xl font-bold ${item.color}`}>
                          {item.value}
                        </h3>

                      </div>

                    ))}

                  </div>

                </section>

              </>

            )}

            {/* ================= ASSESSMENT HISTORY TAB ================= */}

            {modalTab === "Assessment History" && (

              <section>

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                  <div>

                    <h3 className="text-sm font-semibold text-gray-800">
                      Completed Assessment History
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Individual assessment marks and results.
                    </p>

                  </div>

                  <select
                    value={historyLanguage}
                    onChange={(e) =>
                      setHistoryLanguage(e.target.value)
                    }
                    className={selectStyle}
                    aria-label="Filter assessment history"
                  >

                    <option value="All">
                      All Languages
                    </option>

                    <option value="Python">
                      Python
                    </option>

                    <option value="Java">
                      Java
                    </option>

                    <option value="C">
                      C
                    </option>

                  </select>

                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200">

                  <div className="overflow-x-auto hide-scrollbar">

                    <table className="w-full whitespace-nowrap text-left text-xs">

                      <thead className="border-b border-gray-200 bg-gray-50">

                        <tr className="text-gray-500">

                          {[
                            "Assessment",
                            "Date",
                            "Language",
                            "Marks",
                            "Percentage",
                            "Code Quality",
                            "Result",
                          ].map((heading) => (

                            <th
                              key={heading}
                              className="px-4 py-4 font-semibold"
                            >
                              {heading}
                            </th>

                          ))}

                        </tr>

                      </thead>

                      <tbody>

                        {[...selectedStudent.history]
                          .reverse()
                          .filter(
                            (item) =>
                              historyLanguage === "All" ||
                              item.language === historyLanguage
                          )
                          .map((item) => (

                            <tr
                              key={item.id}
                              className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                            >

                              <td className="px-4 py-4">

                                <p className="font-semibold text-gray-800">
                                  {item.title}
                                </p>

                                <p className="mt-1 text-[10px] text-gray-400">
                                  {item.id}
                                </p>

                              </td>

                              <td className="px-4 py-4 text-gray-600">
                                {formatDate(item.date)}
                              </td>

                              <td className="px-4 py-4 font-medium text-[#AD4719]">
                                {item.language}
                              </td>

                              <td className="px-4 py-4 font-semibold text-gray-800">

                                {item.score}/{item.totalMarks}

                              </td>

                              <td className={`px-4 py-4 font-semibold ${getScoreColor(getPercentage(item))}`}>

                                {getPercentage(item).toFixed(0)}%

                              </td>

                              <td className="px-4 py-4 text-gray-600">
                                {item.quality}%
                              </td>

                              <td className="px-4 py-4">

                                <StatusBadge
                                  status={
                                    getPercentage(item) >= 40
                                      ? "Pass"
                                      : "Fail"
                                  }
                                />

                              </td>

                            </tr>

                          ))}

                        {!selectedStudent.history.some(
                          (item) =>
                            historyLanguage === "All" ||
                            item.language === historyLanguage
                        ) && (

                          <tr>

                            <td
                              colSpan={7}
                              className="px-4 py-10 text-center text-gray-500"
                            >
                              No matching assessment records.
                            </td>

                          </tr>

                        )}

                      </tbody>

                    </table>

                  </div>

                </div>

              </section>

            )}

            {/* ================= PERFORMANCE TREND TAB ================= */}

            {modalTab === "Performance Trend" && (

              <>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                  <div className="rounded-xl border border-gray-200 p-5">

                    <p className="text-xs text-gray-500">
                      First Assessment Score
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-gray-800">

                      {selectedStudent.history.length > 0
                        ? `${getPercentage(selectedStudent.history[0])}%`
                        : "--"}

                    </h3>

                  </div>

                  <div className="rounded-xl border border-gray-200 p-5">

                    <p className="text-xs text-gray-500">
                      Latest Assessment Score
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-[#AD4719]">
                      {selectedStudent.latestScore}%
                    </h3>

                  </div>

                  <div className="rounded-xl border border-gray-200 p-5">

                    <p className="text-xs text-gray-500">
                      Score Improvement
                    </p>

                    <h3
                      className={`
                        mt-3 flex items-center gap-2
                        text-2xl font-bold
                        ${
                          selectedStudent.improvement > 0
                            ? "text-green-600"
                            : selectedStudent.improvement < 0
                              ? "text-red-500"
                              : "text-gray-500"
                        }
                      `}
                    >

                      {selectedStudent.improvement > 0
                        ? "+"
                        : ""}

                      {selectedStudent.improvement.toFixed(0)}

                      <span className="text-sm">
                        pts
                      </span>

                    </h3>

                  </div>

                </div>

                <section className="rounded-xl border border-gray-200 p-5">

                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        Assessment Performance Over Time
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Chronological assessment score comparison.
                      </p>

                    </div>

                    <StatusBadge
                      status={selectedStudent.trend}
                    />

                  </div>

                  <PerformanceChart
                    history={selectedStudent.history}
                  />

                </section>

                <div className="flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                  <FiInfo
                    size={20}
                    className="shrink-0 text-[#AD4719]"
                  />

                  <div>

                    <h3 className="text-sm font-semibold text-[#AD4719]">
                      Performance Observation
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">

                      {selectedStudent.trend === "Improving"
                        ? "The latest assessment score is higher than the first recorded assessment score. Continue monitoring performance and encourage consistent practice."
                        : selectedStudent.trend === "Declining"
                          ? "The latest assessment score is lower than the first recorded score. Review weak topics and consider targeted recovery assessments."
                          : selectedStudent.trend === "Stable"
                            ? "The first and latest assessment scores are equal. Review individual assessments to understand variations."
                            : "More completed assessment records are required to determine a performance trend."}

                    </p>

                  </div>

                </div>

              </>

            )}

            {/* ================= LANGUAGE PERFORMANCE TAB ================= */}

            {modalTab === "Language Performance" && (

              <section>

                <h3 className="text-sm font-semibold text-gray-800">
                  Individual Language Performance
                </h3>

                <p className="mb-5 mt-1 text-xs text-gray-500">
                  Assessment averages and language proficiency scores.
                </p>

                <div className="space-y-5">

                  {selectedStudent.languageSkills.map(
                    (language) => {

                      const records =
                        selectedStudent.history.filter(
                          (item) =>
                            item.language === language.language
                        );

                      const score = getAverage(
                        records.map(getPercentage)
                      );

                      const passed = records.filter(
                        (item) =>
                          getPercentage(item) >= 40
                      ).length;

                      return (

                        <div
                          key={language.language}
                          className="rounded-xl border border-gray-200 p-5"
                        >

                          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                            <div className="flex items-center gap-3">

                              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                                <FiCode size={21} />

                              </div>

                              <div>

                                <h3 className="font-semibold text-gray-800">
                                  {language.language}
                                </h3>

                                <p className="mt-1 text-xs text-gray-500">

                                  {records.length} Completed Assessments

                                </p>

                              </div>

                            </div>

                            <StatusBadge
                              status={
                                records.length > 0
                                  ? getPerformanceLevel(score)
                                  : "No Assessments"
                              }
                            />

                          </div>

                          <div className="space-y-5">

                            {records.length > 0 ? (

                              <ProgressBar
                                label="Average Assessment Score"
                                value={score}
                              />

                            ) : (

                              <p className="text-xs text-gray-500">
                                No completed assessments for this language.
                              </p>

                            )}

                            <ProgressBar
                              label="Language Skill Score"
                              value={language.score}
                            />

                          </div>

                          <div className="mt-5 grid grid-cols-2 gap-4">

                            <div className="rounded-lg bg-green-50 p-4">

                              <p className="text-xs text-green-700">
                                Passed Assessments
                              </p>

                              <h3 className="mt-2 text-xl font-bold text-green-600">
                                {passed}
                              </h3>

                            </div>

                            <div className="rounded-lg bg-red-50 p-4">

                              <p className="text-xs text-red-600">
                                Failed Assessments
                              </p>

                              <h3 className="mt-2 text-xl font-bold text-red-500">

                                {records.length - passed}

                              </h3>

                            </div>

                          </div>

                        </div>

                      );

                    }
                  )}

                </div>

              </section>

            )}

            {/* ================= SKILL SUMMARY TAB ================= */}

            {modalTab === "Skill Summary" && (

              <>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6">

                    <p className="text-sm text-gray-500">
                      Overall Skill Score
                    </p>

                    <h3 className="mt-3 text-4xl font-bold text-[#AD4719]">
                      {selectedStudent.skillScore}%
                    </h3>

                  </div>

                  <div className="rounded-xl border border-gray-200 p-6">

                    <p className="text-sm text-gray-500">
                      Identified Skill Gaps
                    </p>

                    <h3
                      className={`
                        mt-3 text-4xl font-bold
                        ${
                          selectedStudent.skillGaps > 0
                            ? "text-red-500"
                            : "text-green-600"
                        }
                      `}
                    >
                      {selectedStudent.skillGaps}
                    </h3>

                  </div>

                </div>

                <section className="rounded-xl border border-gray-200 p-5">

                  <h3 className="mb-5 text-sm font-semibold text-gray-800">
                    Programming Skill Proficiency
                  </h3>

                  <div className="space-y-6">

                    {selectedStudent.languageSkills.map(
                      (item) => (

                        <ProgressBar
                          key={item.language}
                          label={item.language}
                          value={item.score}
                        />

                      )
                    )}

                  </div>

                </section>

                <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#AD4719]">

                    <FiTarget size={19} />

                    Faculty Recommendation

                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">

                    {selectedStudent.skillGaps > 0
                      ? "Review the identified weak programming topics and assign appropriate skill recovery assessments to improve the student's coding proficiency."
                      : "The student meets the minimum topic proficiency requirements. Encourage advanced coding practice and continued skill development."}

                  </p>

                  <button
                    type="button"
                    onClick={openSkillGaps}
                    className="mt-5 flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#AD4719] hover:underline"
                  >

                    View Detailed Skill Gap Analysis

                    <FiArrowRight size={16} />

                  </button>

                </section>

              </>

            )}

            {/* ================= MODAL FOOTER ================= */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                onClick={closeStudentDetails}
                className={secondaryButton}
              >
                Close
              </button>

              <button
                type="button"
                onClick={openSkillGaps}
                className={primaryButton}
              >

                <FiTarget size={17} />

                View Skill Gaps

              </button>

            </div>

          </div>

        </Modal>

      )}

    </div>

  );
};

export default StudentPerformance;
