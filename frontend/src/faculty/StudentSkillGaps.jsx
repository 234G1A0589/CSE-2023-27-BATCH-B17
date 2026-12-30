
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiTarget,
  FiUsers,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiTrendingUp,
  FiAlertTriangle,
  FiCheckCircle,
  FiDownload,
  FiBookOpen,
  FiCode,
  FiActivity,
  FiInfo,
  FiRefreshCw,
  FiArrowRight,
  FiBarChart2,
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
    assessmentsCompleted: 8,
    totalAssessments: 10,

    languageSkills: [
      { language: "Python", score: 88 },
      { language: "Java", score: 76 },
      { language: "C", score: 79 },
    ],

    topicSkills: [
      { topic: "Variables and Data Types", score: 95 },
      { topic: "Loops and Conditions", score: 90 },
      { topic: "Arrays and Strings", score: 88 },
      { topic: "Searching and Sorting", score: 78 },
      { topic: "Object-Oriented Programming", score: 76 },
      { topic: "Pointers and Memory Management", score: 65 },
    ],

    errorPatterns: [
      {
        type: "Syntax Error",
        count: 2,
        description: "Occasional errors in conditional statement syntax.",
      },
    ],

    recommendation:
      "Practice advanced searching algorithms, object-oriented programming and pointer concepts.",

    lastUpdated: "28/11/2026",
  },

  {
    id: 2,
    fullName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assessmentsCompleted: 7,
    totalAssessments: 10,

    languageSkills: [
      { language: "Python", score: 72 },
      { language: "Java", score: 64 },
      { language: "C", score: 58 },
    ],

    topicSkills: [
      { topic: "Variables and Data Types", score: 90 },
      { topic: "Loops and Conditions", score: 82 },
      { topic: "Arrays and Strings", score: 68 },
      { topic: "Searching and Sorting", score: 48 },
      { topic: "Object-Oriented Programming", score: 64 },
      { topic: "Pointers and Memory Management", score: 42 },
    ],

    errorPatterns: [
      {
        type: "Logical Error",
        count: 5,
        description: "Incorrect return values and search conditions.",
      },
      {
        type: "Edge Case Error",
        count: 3,
        description: "Difficulty handling missing elements and boundary cases.",
      },
    ],

    recommendation:
      "Focus on searching algorithms, edge cases and pointer-based programming exercises.",

    lastUpdated: "28/11/2026",
  },

  {
    id: 3,
    fullName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    assessmentsCompleted: 5,
    totalAssessments: 10,

    languageSkills: [
      { language: "Python", score: 48 },
      { language: "Java", score: 40 },
      { language: "C", score: 55 },
    ],

    topicSkills: [
      { topic: "Variables and Data Types", score: 72 },
      { topic: "Loops and Conditions", score: 56 },
      { topic: "Arrays and Strings", score: 60 },
      { topic: "Searching and Sorting", score: 35 },
      { topic: "Object-Oriented Programming", score: 30 },
      { topic: "Pointers and Memory Management", score: 38 },
    ],

    errorPatterns: [
      {
        type: "Syntax Error",
        count: 6,
        description: "Incorrect programming syntax and missing punctuation.",
      },
      {
        type: "Logical Error",
        count: 5,
        description: "Difficulty implementing algorithms correctly.",
      },
      {
        type: "Runtime Error",
        count: 3,
        description: "Invalid index access and memory handling errors.",
      },
    ],

    recommendation:
      "Complete fundamental programming practice and attempt beginner-level skill recovery assessments.",

    lastUpdated: "27/11/2026",
  },
];

// ================= RECOMMENDED LEARNING TOPICS =================

const topicRecommendations = {
  "Variables and Data Types": [
    "Variable declaration",
    "Type conversion",
    "Operators and expressions",
  ],

  "Loops and Conditions": [
    "If-else statements",
    "For and while loops",
    "Nested loops",
  ],

  "Arrays and Strings": [
    "Array traversal",
    "String manipulation",
    "Index handling",
  ],

  "Searching and Sorting": [
    "Linear search",
    "Binary search",
    "Bubble sort",
    "Boundary conditions",
  ],

  "Object-Oriented Programming": [
    "Classes and objects",
    "Inheritance",
    "Encapsulation",
    "Polymorphism",
  ],

  "Pointers and Memory Management": [
    "Pointer declaration",
    "Pointer arithmetic",
    "Dynamic memory allocation",
    "Memory deallocation",
  ],
};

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
  disabled:cursor-not-allowed disabled:opacity-40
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
  disabled:cursor-not-allowed disabled:opacity-40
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

const getProficiency = (score) => {

  if (score >= 80) return "Advanced";

  if (score >= 60) return "Intermediate";

  return "Beginner";
};

const getSkillGaps = (student) =>
  student.topicSkills.filter(
    (item) => item.score < 60
  );

const getStrongTopics = (student) =>
  student.topicSkills.filter(
    (item) => item.score >= 80
  );

const getSeverity = (score) => {

  if (score < 40) return "Critical";

  if (score < 50) return "High";

  return "Moderate";
};

const getRecoveryPriority = (student) => {

  const gaps = getSkillGaps(student);

  if (gaps.length === 0) return "Not Required";

  if (gaps.some((item) => item.score < 40)) {
    return "Critical";
  }

  if (gaps.some((item) => item.score < 50)) {
    return "High";
  }

  return "Moderate";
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

    case "Advanced":
    case "Not Required":
      return "bg-green-50 text-green-700";

    case "Intermediate":
      return "bg-blue-50 text-blue-700";

    case "Moderate":
      return "bg-amber-50 text-amber-700";

    case "High":
      return "bg-orange-50 text-orange-700";

    case "Critical":
    case "Beginner":
      return "bg-red-50 text-red-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

// ================= REUSABLE COMPONENTS =================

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

const ProgressBar = ({ label, score }) => (

  <div>

    <div className="mb-2 flex justify-between gap-3 text-sm">

      <span className="text-gray-600">
        {label}
      </span>

      <span className={`font-semibold ${getScoreColor(score)}`}>
        {score}%
      </span>

    </div>

    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

      <div
        className={`h-full rounded-full transition-all ${getBarColor(score)}`}
        style={{
          width: `${Math.max(0, Math.min(score, 100))}%`,
        }}
      />

    </div>

  </div>

);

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
        w-full max-w-[950px] max-h-[90vh]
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

// ================= MAIN COMPONENT =================

const StudentSkillGaps = () => {

  const navigate = useNavigate();

  // ================= STATES =================

  const [students] = useState(initialStudents);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [yearFilter, setYearFilter] =
    useState("All");

  const [proficiencyFilter, setProficiencyFilter] =
    useState("All");

  const [priorityFilter, setPriorityFilter] =
    useState("All");

  const [topicFilter, setTopicFilter] =
    useState("All");

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [modalTab, setModalTab] =
    useState("Overview");

  // ================= DERIVED STUDENT DATA =================

  const studentRows = students.map((student) => {

    const overallScore = getAverage(
      student.topicSkills.map((item) => item.score)
    );

    return {
      ...student,
      overallScore,
      proficiency: getProficiency(overallScore),
      skillGaps: getSkillGaps(student),
      strongTopics: getStrongTopics(student),
      recoveryPriority: getRecoveryPriority(student),
    };
  });

  const studentsWithGaps = studentRows.filter(
    (student) => student.skillGaps.length > 0
  );

  const criticalStudents = studentRows.filter(
    (student) =>
      student.recoveryPriority === "Critical"
  );

  const totalSkillGaps = studentRows.reduce(
    (sum, student) =>
      sum + student.skillGaps.length,
    0
  );

  const averageSkillScore = getAverage(
    studentRows.map((student) => student.overallScore)
  );

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Students Analyzed",
      value: studentRows.length,
      icon: FiUsers,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Students With Skill Gaps",
      value: studentsWithGaps.length,
      icon: FiTarget,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Identified Skill Gaps",
      value: totalSkillGaps,
      icon: FiAlertTriangle,
      color: "text-orange-600",
      background: "bg-orange-50",
    },
    {
      title: "Critical Students",
      value: criticalStudents.length,
      icon: FiActivity,
      color: "text-red-500",
      background: "bg-red-50",
    },
    {
      title: "Average Skill Score",
      value: `${averageSkillScore}%`,
      icon: FiTrendingUp,
      color: "text-green-600",
      background: "bg-green-50",
    },
  ];

  // ================= TOPIC ANALYTICS =================

  const topicNames = [
    ...new Set(
      students.flatMap((student) =>
        student.topicSkills.map((item) => item.topic)
      )
    ),
  ];

  const topicAnalytics = topicNames
    .map((topic) => {

      const scores = students.flatMap((student) =>
        student.topicSkills
          .filter((item) => item.topic === topic)
          .map((item) => item.score)
      );

      const weakStudents = students.filter(
        (student) =>
          student.topicSkills.some(
            (item) =>
              item.topic === topic &&
              item.score < 60
          )
      ).length;

      return {
        topic,
        averageScore: getAverage(scores),
        weakStudents,
        analyzedStudents: scores.length,
      };

    })
    .sort(
      (a, b) =>
        a.averageScore - b.averageScore
    );

  // ================= LANGUAGE ANALYTICS =================

  const languageNames = [
    ...new Set(
      students.flatMap((student) =>
        student.languageSkills.map(
          (item) => item.language
        )
      )
    ),
  ];

  const languageAnalytics = languageNames.map(
    (language) => {

      const scores = students.flatMap((student) =>
        student.languageSkills
          .filter(
            (item) => item.language === language
          )
          .map((item) => item.score)
      );

      return {
        language,
        score: getAverage(scores),
      };

    }
  );

  // ================= FILTER OPTIONS =================

  const departments = [
    ...new Set(
      students.map((student) => student.department)
    ),
  ];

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

  const filteredStudents = studentRows.filter(
    (student) => {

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

      const matchesProficiency =
        proficiencyFilter === "All" ||
        student.proficiency === proficiencyFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        student.recoveryPriority === priorityFilter;

      const matchesTopic =
        topicFilter === "All" ||
        student.skillGaps.some(
          (item) => item.topic === topicFilter
        );

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesYear &&
        matchesProficiency &&
        matchesPriority &&
        matchesTopic
      );

    }
  );

  const clearFilters = () => {

    setSearch("");

    setDepartmentFilter("All");

    setYearFilter("All");

    setProficiencyFilter("All");

    setPriorityFilter("All");

    setTopicFilter("All");
  };

  // ================= DETAILS MODAL =================

  const openStudentDetails = (student) => {

    setSelectedStudent(student);

    setModalTab("Overview");
  };

  const closeStudentDetails = () => {

    setSelectedStudent(null);

    setModalTab("Overview");
  };

  // ================= SKILL RECOVERY NAVIGATION =================

  const openSkillRecovery = (student, topic = null) => {

    if (student.skillGaps.length === 0) {

      toast.info(
        "No skill recovery assessment is currently required."
      );

      return;
    }

    const selectedGaps = topic
      ? student.skillGaps.filter(
          (item) => item.topic === topic
        )
      : student.skillGaps;

    navigate("/faculty/skill-recovery", {
      state: {
        studentId: student.id,
        studentName: student.fullName,
        rollNumber: student.rollNumber,
        department: student.department,
        year: student.year,
        section: student.section,
        skillGaps: selectedGaps,
        recoveryPriority: student.recoveryPriority,
      },
    });
  };

  // ================= CSV EXPORT =================

  const exportReport = () => {

    if (filteredStudents.length === 0) {

      toast.warning(
        "No student records available for export."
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
      "Overall Skill Score",
      "Proficiency",
      "Skill Gap Count",
      "Weak Topics",
      "Recovery Priority",
      "Recommendation",
      "Last Updated",
    ];

    const rows = filteredStudents.map(
      (student) => [
        student.fullName,
        student.rollNumber,
        student.department,
        student.year,
        student.section,
        `${student.overallScore}%`,
        student.proficiency,
        student.skillGaps.length,
        student.skillGaps
          .map(
            (item) =>
              `${item.topic} (${item.score}%)`
          )
          .join("; "),
        student.recoveryPriority,
        student.recommendation,
        student.lastUpdated,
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
      "CODEDEX_Student_Skill_Gaps.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );

    toast.success(
      "Skill gap report export initiated."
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
          Student Skill Gaps
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Student Skill Gaps
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Identify programming weaknesses and plan personalized skill recovery assessments.
          </p>

        </div>

        <button
          type="button"
          onClick={exportReport}
          className={primaryButton}
        >

          <FiDownload size={18} />

          Export Skill Report

        </button>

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
                    items-center justify-center
                    rounded-xl
                    ${item.color} ${item.background}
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
            Intelligent Skill Gap Identification
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Topics with scores below 60% are identified as skill
            gaps. Faculty can review student weaknesses and assign
            targeted recovery assessments to improve coding skills.
          </p>

          <p className="mt-2 text-xs font-medium text-[#AD4719]">
            Demo Mode: Skill scores and recommendations use sample data.
          </p>

        </div>

      </div>

      {/* ================= ANALYTICS SECTION ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* ================= TOPIC-WISE ANALYSIS ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

              <FiTarget size={20} />

            </div>

            <div>

              <h2 className="text-base font-semibold text-gray-800">
                Topic-wise Skill Gaps
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Weakest programming topics across students.
              </p>

            </div>

          </div>

          <div className="mt-6 space-y-5">

            {topicAnalytics.map((item) => (

              <div
                key={item.topic}
                className="
                  rounded-lg border border-gray-100
                  p-3 transition-all
                  hover:border-[#EACDBB]
                "
              >

                <ProgressBar
                  label={item.topic}
                  score={item.averageScore}
                />

                <div className="mt-3 flex items-center justify-between gap-2">

                  <span className="text-[11px] text-gray-500">

                    {item.weakStudents} of{" "}
                    {item.analyzedStudents} students need improvement

                  </span>

                  {item.weakStudents > 0 && (

                    <button
                      type="button"
                      onClick={() => {

                        clearFilters();

                        setTopicFilter(item.topic);

                      }}
                      className="
                        cursor-pointer text-[11px]
                        font-semibold text-[#AD4719]
                        hover:underline
                      "
                    >
                      View Students
                    </button>

                  )}

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* ================= LANGUAGE AND PROFICIENCY ================= */}

        <div className="space-y-5">

          {/* ================= LANGUAGE ANALYSIS ================= */}

          <section className="rounded-xl border border-gray-200 bg-white p-5">

            <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800">

              <FiCode
                size={19}
                className="text-[#AD4719]"
              />

              Language-wise Proficiency

            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Average programming language skill scores.
            </p>

            <div className="mt-7 flex h-[180px] items-end justify-around gap-5 border-b border-gray-200 px-4">

              {languageAnalytics.map((item) => (

                <div
                  key={item.language}
                  className="flex h-full flex-1 flex-col justify-end"
                >

                  <div
                    className="
                      relative mx-auto w-full max-w-[70px]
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

            <div className="mt-3 flex justify-around gap-5 px-4">

              {languageAnalytics.map((item) => (

                <span
                  key={item.language}
                  className="flex-1 text-center text-xs font-medium text-gray-600"
                >
                  {item.language}
                </span>

              ))}

            </div>

          </section>

          {/* ================= PROFICIENCY DISTRIBUTION ================= */}

          <section className="rounded-xl border border-gray-200 bg-white p-5">

            <h2 className="text-base font-semibold text-gray-800">
              Proficiency Distribution
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Classification based on overall topic scores.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">

              {[
                {
                  label: "Advanced",
                  color: "text-green-600",
                  bg: "bg-green-50",
                },
                {
                  label: "Intermediate",
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  label: "Beginner",
                  color: "text-red-500",
                  bg: "bg-red-50",
                },
              ].map((item) => (

                <button
                  key={item.label}
                  type="button"
                  onClick={() => {

                    clearFilters();

                    setProficiencyFilter(item.label);

                  }}
                  className={`
                    cursor-pointer rounded-xl
                    border p-4 text-center
                    transition-all hover:border-[#AD4719]
                    ${item.bg}
                    ${
                      proficiencyFilter === item.label
                        ? "border-[#AD4719]"
                        : "border-transparent"
                    }
                  `}
                >

                  <h3 className={`text-2xl font-bold ${item.color}`}>

                    {studentRows.filter(
                      (student) =>
                        student.proficiency === item.label
                    ).length}

                  </h3>

                  <p className="mt-2 text-[10px] font-medium text-gray-600">
                    {item.label}
                  </p>

                </button>

              ))}

            </div>

          </section>

          {/* ================= RECOVERY PRIORITY ================= */}

          <section className="rounded-xl border border-gray-200 bg-white p-5">

            <h2 className="text-base font-semibold text-gray-800">
              Skill Recovery Priority
            </h2>

            <div className="mt-5 space-y-4">

              {[
                "Critical",
                "High",
                "Moderate",
                "Not Required",
              ].map((priority) => {

                const count = studentRows.filter(
                  (student) =>
                    student.recoveryPriority === priority
                ).length;

                return (

                  <button
                    key={priority}
                    type="button"
                    onClick={() => {

                      clearFilters();

                      setPriorityFilter(priority);

                    }}
                    className="
                      flex w-full cursor-pointer
                      items-center justify-between
                      rounded-lg border border-gray-100
                      p-3 hover:border-[#EACDBB]
                    "
                  >

                    <StatusBadge status={priority} />

                    <span className="text-sm font-semibold text-gray-800">
                      {count} Student(s)
                    </span>

                  </button>

                );

              })}

            </div>

          </section>

        </div>

      </div>

      {/* ================= STUDENT TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Individual Student Skill Analysis
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review student proficiency and identified skill gaps.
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
              onChange={(e) => setSearch(e.target.value)}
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
              value={proficiencyFilter}
              onChange={(e) =>
                setProficiencyFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by proficiency"
            >

              <option value="All">
                All Proficiency Levels
              </option>

              <option value="Advanced">
                Advanced
              </option>

              <option value="Intermediate">
                Intermediate
              </option>

              <option value="Beginner">
                Beginner
              </option>

            </select>

            <select
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by recovery priority"
            >

              <option value="All">
                All Priorities
              </option>

              <option value="Critical">
                Critical
              </option>

              <option value="High">
                High
              </option>

              <option value="Moderate">
                Moderate
              </option>

              <option value="Not Required">
                Not Required
              </option>

            </select>

            <select
              value={topicFilter}
              onChange={(e) =>
                setTopicFilter(e.target.value)
              }
              className={`${selectStyle} max-w-full`}
              aria-label="Filter by weak topic"
            >

              <option value="All">
                All Weak Topics
              </option>

              {topicNames.map((topic) => (

                <option key={topic} value={topic}>
                  {topic}
                </option>

              ))}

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
                  "Department",
                  "Skill Score",
                  "Proficiency",
                  "Strong Topics",
                  "Skill Gaps",
                  "Recovery Priority",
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
                            Year {student.year} - {student.section}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* ================= DEPARTMENT ================= */}

                    <td className="px-5 py-4">

                      <span className="rounded-md border border-[#EACDBB] bg-[#FFF3EB] px-3 py-1.5 text-xs font-semibold text-[#AD4719]">

                        {student.department}

                      </span>

                    </td>

                    {/* ================= SKILL SCORE ================= */}

                    <td className="px-5 py-4">

                      <p
                        className={`
                          font-bold
                          ${getScoreColor(student.overallScore)}
                        `}
                      >
                        {student.overallScore}%
                      </p>

                      <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-gray-100">

                        <div
                          className={`
                            h-full rounded-full
                            ${getBarColor(student.overallScore)}
                          `}
                          style={{
                            width: `${student.overallScore}%`,
                          }}
                        />

                      </div>

                    </td>

                    {/* ================= PROFICIENCY ================= */}

                    <td className="px-5 py-4">

                      <StatusBadge
                        status={student.proficiency}
                      />

                    </td>

                    {/* ================= STRONG TOPICS ================= */}

                    <td className="px-5 py-4">

                      <span className="font-semibold text-green-600">

                        {student.strongTopics.length}

                      </span>

                    </td>

                    {/* ================= SKILL GAPS ================= */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          font-semibold
                          ${
                            student.skillGaps.length > 0
                              ? "text-red-500"
                              : "text-green-600"
                          }
                        `}
                      >
                        {student.skillGaps.length}
                      </span>

                    </td>

                    {/* ================= PRIORITY ================= */}

                    <td className="px-5 py-4">

                      <StatusBadge
                        status={student.recoveryPriority}
                      />

                    </td>

                    {/* ================= ACTIONS ================= */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            openStudentDetails(student)
                          }
                          title="View Skill Analysis"
                          aria-label={`View skills for ${student.fullName}`}
                          className={`
                            ${actionButton}
                            text-blue-600
                            hover:border-blue-200
                            hover:bg-blue-50
                          `}
                        >

                          <FiEye size={16} />

                        </button>

                        <button
                          type="button"
                          disabled={student.skillGaps.length === 0}
                          onClick={() =>
                            openSkillRecovery(student)
                          }
                          title="Assign Skill Recovery"
                          aria-label={`Assign recovery for ${student.fullName}`}
                          className={`
                            ${actionButton}
                            text-[#AD4719]
                            hover:border-[#EACDBB]
                            hover:bg-[#FFF3EB]
                          `}
                        >

                          <FiRefreshCw size={15} />

                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan={9} className="px-5 py-16 text-center">

                    <FiTarget
                      size={35}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Students Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      No student records match the selected filters.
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

      {/* ================= STUDENT SKILL DETAILS MODAL ================= */}

      {selectedStudent && (

        <Modal
          title="Student Skill Gap Analysis"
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
                label: "Language Skills",
                icon: FiCode,
              },
              {
                label: "Topic Skills",
                icon: FiBarChart2,
              },
              {
                label: "Skill Gaps",
                icon: FiTarget,
              },
              {
                label: "Error Patterns",
                icon: FiAlertTriangle,
              },
              {
                label: "Recommendations",
                icon: FiBookOpen,
              },
            ].map((tab) => {

              const Icon = tab.icon;

              return (

                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setModalTab(tab.label)}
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
                    status={selectedStudent.proficiency}
                  />

                </div>

                {/* ================= OVERALL SKILL SCORE ================= */}

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <section className="rounded-xl border border-gray-200 p-5">

                    <h3 className="text-sm font-semibold text-gray-800">
                      Overall Skill Score
                    </h3>

                    <div className="my-6 flex justify-center">

                      <div
                        className="flex h-40 w-40 items-center justify-center rounded-full"
                        style={{
                          background: `conic-gradient(
                            #AD4719 ${selectedStudent.overallScore}%,
                            #F1DFD3 0
                          )`,
                        }}
                      >

                        <div className="flex h-[125px] w-[125px] flex-col items-center justify-center rounded-full bg-white">

                          <span className="text-3xl font-bold text-[#AD4719]">

                            {selectedStudent.overallScore}%

                          </span>

                          <span className="mt-1 text-[10px] text-gray-500">
                            Overall Proficiency
                          </span>

                        </div>

                      </div>

                    </div>

                  </section>

                  <section className="rounded-xl border border-gray-200 p-5">

                    <h3 className="mb-5 text-sm font-semibold text-gray-800">
                      Student Skill Summary
                    </h3>

                    <div className="space-y-4">

                      {[
                        {
                          label: "Strong Topics",
                          value: selectedStudent.strongTopics.length,
                          color: "text-green-600",
                        },
                        {
                          label: "Identified Skill Gaps",
                          value: selectedStudent.skillGaps.length,
                          color: "text-red-500",
                        },
                        {
                          label: "Assessments Completed",
                          value:
                            `${selectedStudent.assessmentsCompleted}/${selectedStudent.totalAssessments}`,
                          color: "text-[#AD4719]",
                        },
                      ].map((item) => (

                        <div
                          key={item.label}
                          className="flex items-center justify-between rounded-lg bg-gray-50 p-4"
                        >

                          <span className="text-xs text-gray-500">
                            {item.label}
                          </span>

                          <span className={`font-bold ${item.color}`}>
                            {item.value}
                          </span>

                        </div>

                      ))}

                    </div>

                  </section>

                </div>

                {/* ================= ASSESSMENT COMPLETION ================= */}

                <section className="rounded-xl border border-gray-200 p-5">

                  <ProgressBar
                    label="Assessment Completion"
                    score={
                      selectedStudent.totalAssessments > 0
                        ? Math.round(
                            selectedStudent.assessmentsCompleted /
                              selectedStudent.totalAssessments * 100
                          )
                        : 0
                    }
                  />

                  <p className="mt-3 text-xs text-gray-500">

                    {selectedStudent.assessmentsCompleted} of{" "}
                    {selectedStudent.totalAssessments} assessments completed.

                  </p>

                </section>

                {/* ================= RECOVERY REQUIREMENT ================= */}

                <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 p-5">

                  <div>

                    <h3 className="text-sm font-semibold text-gray-800">
                      Skill Recovery Requirement
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">

                      Last Analyzed: {selectedStudent.lastUpdated}

                    </p>

                  </div>

                  <StatusBadge
                    status={selectedStudent.recoveryPriority}
                  />

                </section>

              </>

            )}

            {/* ================= LANGUAGE SKILLS TAB ================= */}

            {modalTab === "Language Skills" && (

              <section>

                <h3 className="text-sm font-semibold text-gray-800">
                  Programming Language Proficiency
                </h3>

                <p className="mb-5 mt-1 text-xs text-gray-500">
                  Individual skill scores for supported programming languages.
                </p>

                <div className="space-y-5">

                  {selectedStudent.languageSkills.map((item) => (

                    <div
                      key={item.language}
                      className="rounded-xl border border-gray-200 p-5"
                    >

                      <div className="mb-4 flex items-center justify-between gap-3">

                        <div className="flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                            <FiCode size={20} />

                          </div>

                          <span className="font-semibold text-gray-800">
                            {item.language}
                          </span>

                        </div>

                        <StatusBadge
                          status={getProficiency(item.score)}
                        />

                      </div>

                      <ProgressBar
                        label="Language Skill Score"
                        score={item.score}
                      />

                    </div>

                  ))}

                </div>

              </section>

            )}

            {/* ================= TOPIC SKILLS TAB ================= */}

            {modalTab === "Topic Skills" && (

              <section>

                <h3 className="text-sm font-semibold text-gray-800">
                  Topic-wise Skill Performance
                </h3>

                <p className="mb-5 mt-1 text-xs text-gray-500">
                  Compare performance across different programming topics.
                </p>

                <div className="space-y-4">

                  {selectedStudent.topicSkills.map((item) => (

                    <div
                      key={item.topic}
                      className="rounded-xl border border-gray-200 p-5"
                    >

                      <ProgressBar
                        label={item.topic}
                        score={item.score}
                      />

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                        <StatusBadge
                          status={getProficiency(item.score)}
                        />

                        {item.score < 60 ? (

                          <span className="flex items-center gap-2 text-xs font-medium text-red-500">

                            <FiAlertTriangle size={14} />

                            Skill Gap Identified

                          </span>

                        ) : item.score >= 80 ? (

                          <span className="flex items-center gap-2 text-xs font-medium text-green-600">

                            <FiCheckCircle size={14} />

                            Strong Topic

                          </span>

                        ) : (

                          <span className="text-xs text-gray-500">
                            Satisfactory
                          </span>

                        )}

                      </div>

                    </div>

                  ))}

                </div>

              </section>

            )}

            {/* ================= SKILL GAPS TAB ================= */}

            {modalTab === "Skill Gaps" && (

              <section>

                <h3 className="text-sm font-semibold text-gray-800">
                  Identified Programming Skill Gaps
                </h3>

                <p className="mb-5 mt-1 text-xs text-gray-500">
                  Topics requiring additional learning and practice.
                </p>

                {selectedStudent.skillGaps.length > 0 ? (

                  <div className="space-y-5">

                    {[...selectedStudent.skillGaps]
                      .sort((a, b) => a.score - b.score)
                      .map((item) => (

                        <div
                          key={item.topic}
                          className="overflow-hidden rounded-xl border border-gray-200"
                        >

                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-[#FFF8F3] p-4">

                            <div className="flex items-center gap-3">

                              <FiAlertTriangle
                                size={20}
                                className="text-[#AD4719]"
                              />

                              <h3 className="text-sm font-semibold text-gray-800">
                                {item.topic}
                              </h3>

                            </div>

                            <StatusBadge
                              status={getSeverity(item.score)}
                            />

                          </div>

                          <div className="space-y-5 p-5">

                            <div className="grid grid-cols-2 gap-4">

                              <div className="rounded-lg bg-gray-50 p-4">

                                <p className="text-xs text-gray-500">
                                  Current Skill Score
                                </p>

                                <h3 className={`mt-2 text-2xl font-bold ${getScoreColor(item.score)}`}>

                                  {item.score}%

                                </h3>

                              </div>

                              <div className="rounded-lg bg-gray-50 p-4">

                                <p className="text-xs text-gray-500">
                                  Minimum Target
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-green-600">
                                  60%
                                </h3>

                              </div>

                            </div>

                            <ProgressBar
                              label="Current Proficiency"
                              score={item.score}
                            />

                            <p className="text-xs font-medium text-red-500">

                              Required improvement:{" "}
                              {60 - item.score} percentage points

                            </p>

                            <div>

                              <h4 className="mb-3 text-xs font-semibold text-gray-700">
                                Recommended Learning Topics
                              </h4>

                              <div className="flex flex-wrap gap-2">

                                {(topicRecommendations[item.topic] || [])
                                  .map((topic) => (

                                    <span
                                      key={topic}
                                      className="rounded-lg border border-[#EACDBB] bg-[#FFF8F3] px-3 py-2 text-xs text-[#AD4719]"
                                    >
                                      {topic}
                                    </span>

                                  ))}

                              </div>

                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                openSkillRecovery(
                                  selectedStudent,
                                  item.topic
                                )
                              }
                              className={secondaryButton}
                            >

                              <FiRefreshCw
                                size={15}
                                className="text-[#AD4719]"
                              />

                              Assign Recovery for This Topic

                              <FiArrowRight size={14} />

                            </button>

                          </div>

                        </div>

                      ))}

                  </div>

                ) : (

                  <div className="rounded-xl border border-green-100 bg-green-50 p-10 text-center">

                    <FiCheckCircle
                      size={40}
                      className="mx-auto mb-4 text-green-600"
                    />

                    <h3 className="font-semibold text-green-700">
                      No Skill Gaps Identified
                    </h3>

                    <p className="mt-2 text-sm text-green-600">
                      All analyzed topic scores meet the minimum proficiency requirement.
                    </p>

                  </div>

                )}

              </section>

            )}

            {/* ================= ERROR PATTERNS TAB ================= */}

            {modalTab === "Error Patterns" && (

              <section>

                <h3 className="text-sm font-semibold text-gray-800">
                  Recurring Programming Errors
                </h3>

                <p className="mb-5 mt-1 text-xs text-gray-500">
                  Sample error patterns identified from student submissions.
                </p>

                <div className="space-y-4">

                  {selectedStudent.errorPatterns.length > 0 ? (

                    selectedStudent.errorPatterns.map((item) => (

                      <div
                        key={item.type}
                        className="rounded-xl border border-gray-200 p-5"
                      >

                        <div className="flex items-center justify-between gap-3">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500">

                              <FiAlertTriangle size={19} />

                            </div>

                            <h3 className="text-sm font-semibold text-gray-800">
                              {item.type}
                            </h3>

                          </div>

                          <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">

                            {item.count} Occurrences

                          </span>

                        </div>

                        <p className="mt-4 text-sm leading-6 text-gray-600">
                          {item.description}
                        </p>

                      </div>

                    ))

                  ) : (

                    <p className="rounded-lg bg-gray-50 p-5 text-sm text-gray-500">
                      No recurring programming errors identified.
                    </p>

                  )}

                </div>

              </section>

            )}

            {/* ================= RECOMMENDATIONS TAB ================= */}

            {modalTab === "Recommendations" && (

              <section>

                <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#AD4719]">

                    <FiBookOpen size={19} />

                    Personalized Learning Recommendation

                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">

                    {selectedStudent.recommendation}

                  </p>

                </div>

                <h3 className="mb-4 mt-6 text-sm font-semibold text-gray-800">
                  Suggested Learning Plan
                </h3>

                {selectedStudent.skillGaps.length > 0 ? (

                  <div className="space-y-4">

                    {[...selectedStudent.skillGaps]
                      .sort((a, b) => a.score - b.score)
                      .map((item, index) => (

                        <div
                          key={item.topic}
                          className="flex items-start gap-4 rounded-xl border border-gray-200 p-5"
                        >

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] font-bold text-[#AD4719]">

                            {index + 1}

                          </div>

                          <div className="flex-1">

                            <h3 className="text-sm font-semibold text-gray-800">
                              {item.topic}
                            </h3>

                            <p className="mt-2 text-xs leading-6 text-gray-500">

                              Review fundamental concepts, complete
                              practice questions and attempt a targeted
                              recovery assessment.

                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">

                              {(topicRecommendations[item.topic] || [])
                                .map((topic) => (

                                  <span
                                    key={topic}
                                    className="rounded-md bg-gray-100 px-3 py-1.5 text-xs text-gray-600"
                                  >
                                    {topic}
                                  </span>

                                ))}

                            </div>

                          </div>

                          <StatusBadge
                            status={getSeverity(item.score)}
                          />

                        </div>

                      ))}

                  </div>

                ) : (

                  <div className="rounded-xl border border-green-100 bg-green-50 p-5">

                    <h3 className="text-sm font-semibold text-green-700">
                      Continue Advanced Practice
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-green-700">
                      Encourage the student to attempt advanced coding
                      problems and maintain consistent practice.
                    </p>

                  </div>

                )}

              </section>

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

              {selectedStudent.skillGaps.length > 0 && (

                <button
                  type="button"
                  onClick={() =>
                    openSkillRecovery(selectedStudent)
                  }
                  className={primaryButton}
                >

                  <FiRefreshCw size={17} />

                  Assign Skill Recovery

                </button>

              )}

            </div>

          </div>

        </Modal>

      )}

    </div>

  );
};

export default StudentSkillGaps;
