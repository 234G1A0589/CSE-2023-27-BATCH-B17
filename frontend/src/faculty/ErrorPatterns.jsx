
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiAlertTriangle,
  FiAlertCircle,
  FiUsers,
  FiCode,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiDownload,
  FiTarget,
  FiActivity,
  FiInfo,
  FiArrowRight,
  FiBookOpen,
  FiBarChart2,
} from "react-icons/fi";

// ================= DUMMY ERROR RECORDS =================

const errorRecords = [
  {
    id: "ERR001",
    studentId: 1,
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    language: "Python",
    topic: "Loops and Conditions",
    errorType: "Syntax Error",
    occurrences: 2,
    severity: "Moderate",
    description: "Missing colon in conditional statements.",
    example: 'if n % 2 == 0\n    print("Even")',
    correctedCode: 'if n % 2 == 0:\n    print("Even")',
    recommendation: "Review Python conditional statement syntax and indentation.",
    lastDetected: "2026-11-28",
  },
  {
    id: "ERR002",
    studentId: 2,
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    language: "Python",
    topic: "Searching and Sorting",
    errorType: "Logical Error",
    occurrences: 5,
    severity: "High",
    description: "Incorrect return value when a target element is not found.",
    example: "def search(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return 0",
    correctedCode: "def search(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return -1",
    recommendation: "Practice searching algorithms with missing target values.",
    lastDetected: "2026-11-28",
  },
  {
    id: "ERR003",
    studentId: 2,
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    language: "Python",
    topic: "Searching and Sorting",
    errorType: "Edge Case Error",
    occurrences: 3,
    severity: "High",
    description: "Failure to handle empty arrays and boundary conditions.",
    example: "def first_element(arr):\n    return arr[0]",
    correctedCode: "def first_element(arr):\n    if not arr:\n        return None\n    return arr[0]",
    recommendation: "Practice empty inputs, single elements and boundary test cases.",
    lastDetected: "2026-11-28",
  },
  {
    id: "ERR004",
    studentId: 3,
    studentName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    language: "Java",
    topic: "Object-Oriented Programming",
    errorType: "Syntax Error",
    occurrences: 6,
    severity: "Critical",
    description: "Missing semicolons and incorrect Java statement syntax.",
    example: 'int marks = 50\nSystem.out.println(marks);',
    correctedCode: 'int marks = 50;\nSystem.out.println(marks);',
    recommendation: "Review Java fundamentals, class structure and statement syntax.",
    lastDetected: "2026-11-27",
  },
  {
    id: "ERR005",
    studentId: 3,
    studentName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    language: "Python",
    topic: "Searching and Sorting",
    errorType: "Logical Error",
    occurrences: 5,
    severity: "High",
    description: "Incorrect boundary updates in binary search.",
    example: "if arr[mid] < target:\n    high = mid - 1\nelse:\n    low = mid + 1",
    correctedCode: "if arr[mid] < target:\n    low = mid + 1\nelse:\n    high = mid - 1",
    recommendation: "Practice binary search using step-by-step dry runs.",
    lastDetected: "2026-11-27",
  },
  {
    id: "ERR006",
    studentId: 3,
    studentName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    language: "C",
    topic: "Pointers and Memory Management",
    errorType: "Runtime Error",
    occurrences: 3,
    severity: "High",
    description: "Dereferencing an uninitialized pointer, causing undefined behavior.",
    example: "int *ptr;\n*ptr = 10;",
    correctedCode: "int value = 10;\nint *ptr = &value;",
    recommendation: "Practice pointer initialization, memory allocation and safe memory access.",
    lastDetected: "2026-11-27",
  },
];

// ================= ERROR TYPE INFORMATION =================

const errorDescriptions = {
  "Syntax Error": "Incorrect programming language syntax.",
  "Logical Error": "Incorrect implementation of problem-solving logic.",
  "Runtime Error": "Errors or unsafe operations during program execution.",
  "Edge Case Error": "Failure to handle unusual or boundary inputs.",
  "Time Limit Exceeded": "Program execution exceeds the allowed time.",
  "Memory Limit Exceeded": "Program uses more memory than permitted.",
};

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-800
  outline-none focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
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
  text-gray-600 hover:bg-gray-50
`;

const actionButton = `
  flex h-9 w-9 cursor-pointer items-center
  justify-center rounded-lg border border-gray-200
  transition-all
`;

// ================= HELPER FUNCTIONS =================

const getSeverityStyle = (severity) => {
  switch (severity) {
    case "Critical":
      return "bg-red-50 text-red-600";

    case "High":
      return "bg-orange-50 text-orange-700";

    case "Moderate":
      return "bg-amber-50 text-amber-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

const errorColors = {
  "Syntax Error": "bg-red-500",
  "Logical Error": "bg-orange-500",
  "Runtime Error": "bg-purple-500",
  "Edge Case Error": "bg-blue-500",
  "Time Limit Exceeded": "bg-amber-500",
  "Memory Limit Exceeded": "bg-gray-500",
};

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");

// ================= REUSABLE COMPONENTS =================

const SeverityBadge = ({ severity }) => (
  <span
    className={`
      inline-flex rounded-full px-3 py-1.5
      text-xs font-medium
      ${getSeverityStyle(severity)}
    `}
  >
    {severity}
  </span>
);

const ProgressBar = ({
  label,
  value,
  total,
  color = "bg-[#AD4719]",
}) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="text-gray-600">{label}</span>

      <span className="font-semibold text-gray-800">
        {value}
      </span>
    </div>

    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full transition-all ${color}`}
        style={{
          width: `${total > 0 ? Math.min(100, value / total * 100) : 0}%`,
        }}
      />
    </div>
  </div>
);

const Modal = ({ title, subtitle, onClose, children }) => (
  <div
    onClick={onClose}
    className="
      fixed inset-0 z-[9999] flex items-center
      justify-center bg-black/20
      backdrop-blur-[2px] p-4
    "
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => e.stopPropagation()}
      className="
        w-full max-w-[900px] max-h-[90vh]
        overflow-y-auto hide-scrollbar rounded-2xl
        border border-gray-200 bg-white shadow-xl
      "
    >
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">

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
          className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-800"
        >
          <FiX size={23} />
        </button>

      </div>

      {children}

    </div>
  </div>
);

// ================= MAIN COMPONENT =================

const ErrorPatterns = () => {
  const navigate = useNavigate();

  // ================= STATES =================

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [errorFilter, setErrorFilter] =
    useState("All");

  const [severityFilter, setSeverityFilter] =
    useState("All");

  const [topicFilter, setTopicFilter] =
    useState("All");

  const [selectedError, setSelectedError] =
    useState(null);

  const [modalTab, setModalTab] =
    useState("Overview");

  // ================= STATISTICS =================

  const totalErrors = errorRecords.reduce(
    (sum, record) => sum + record.occurrences,
    0
  );

  const affectedStudents = new Set(
    errorRecords.map((record) => record.studentId)
  ).size;

  const criticalErrors = errorRecords
    .filter((record) => record.severity === "Critical")
    .reduce((sum, record) => sum + record.occurrences, 0);

  const errorTypes = Object.keys(errorDescriptions);

  const errorDistribution = errorTypes
    .map((type) => ({
      type,
      count: errorRecords
        .filter((record) => record.errorType === type)
        .reduce((sum, record) => sum + record.occurrences, 0),
    }))
    .sort((a, b) => b.count - a.count);

  const mostCommonError = errorDistribution[0];

  const stats = [
    {
      title: "Total Error Occurrences",
      value: totalErrors,
      icon: FiAlertTriangle,
      color: "text-[#AD4719]",
      bg: "bg-[#FFF3EB]",
    },
    {
      title: "Affected Students",
      value: affectedStudents,
      icon: FiUsers,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Identified Error Types",
      value: errorDistribution.filter(
        (item) => item.count > 0
      ).length,
      icon: FiCode,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Critical Error Occurrences",
      value: criticalErrors,
      icon: FiAlertCircle,
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      title: "Most Common Error",
      value: mostCommonError?.type || "--",
      icon: FiActivity,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  // ================= LANGUAGE ANALYSIS =================

  const languages = ["Python", "Java", "C"];

  const languageAnalysis = languages.map((language) => ({
    language,
    count: errorRecords
      .filter((record) => record.language === language)
      .reduce((sum, record) => sum + record.occurrences, 0),
  }));

  // ================= TOPIC ANALYSIS =================

  const topics = [
    ...new Set(errorRecords.map((record) => record.topic)),
  ];

  const topicAnalysis = topics
    .map((topic) => {
      const records = errorRecords.filter(
        (record) => record.topic === topic
      );

      return {
        topic,
        count: records.reduce(
          (sum, record) => sum + record.occurrences,
          0
        ),
        students: new Set(
          records.map((record) => record.studentId)
        ).size,
      };
    })
    .sort((a, b) => b.count - a.count);

  // ================= STUDENT ERROR SUMMARY =================

  const studentSummary = [
    ...new Set(errorRecords.map((record) => record.studentId)),
  ]
    .map((studentId) => {
      const records = errorRecords.filter(
        (record) => record.studentId === studentId
      );

      return {
        id: studentId,
        fullName: records[0].studentName,
        rollNumber: records[0].rollNumber,
        department: records[0].department,
        count: records.reduce(
          (sum, record) => sum + record.occurrences,
          0
        ),
        severity: records.some(
          (record) => record.severity === "Critical"
        )
          ? "Critical"
          : records.some(
              (record) => record.severity === "High"
            )
            ? "High"
            : "Moderate",
      };
    })
    .sort((a, b) => b.count - a.count);

  // ================= FILTER RECORDS =================

  const filteredRecords = errorRecords.filter((record) => {
    const value = search.trim().toLowerCase();

    return (
      (
        record.studentName.toLowerCase().includes(value) ||
        record.rollNumber.toLowerCase().includes(value) ||
        record.errorType.toLowerCase().includes(value) ||
        record.topic.toLowerCase().includes(value) ||
        record.id.toLowerCase().includes(value)
      ) &&
      (
        departmentFilter === "All" ||
        record.department === departmentFilter
      ) &&
      (
        languageFilter === "All" ||
        record.language === languageFilter
      ) &&
      (
        errorFilter === "All" ||
        record.errorType === errorFilter
      ) &&
      (
        severityFilter === "All" ||
        record.severity === severityFilter
      ) &&
      (
        topicFilter === "All" ||
        record.topic === topicFilter
      )
    );
  });

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setLanguageFilter("All");
    setErrorFilter("All");
    setSeverityFilter("All");
    setTopicFilter("All");
  };

  // ================= DETAILS MODAL =================

  const openDetails = (record) => {
    setSelectedError(record);
    setModalTab("Overview");
  };

  const closeDetails = () => {
    setSelectedError(null);
    setModalTab("Overview");
  };

  // ================= SKILL GAP NAVIGATION =================

  const openSkillGaps = () => {
    navigate("/faculty/skill-gaps");
  };

  // ================= EXPORT CSV =================

  const exportReport = () => {
    if (filteredRecords.length === 0) {
      toast.warning("No error records available for export.");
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
      "Error ID",
      "Student Name",
      "Roll Number",
      "Department",
      "Year",
      "Section",
      "Language",
      "Topic",
      "Error Type",
      "Occurrences",
      "Severity",
      "Description",
      "Recommendation",
      "Last Detected",
    ];

    const rows = filteredRecords.map((record) => [
      record.id,
      record.studentName,
      record.rollNumber,
      record.department,
      record.year,
      record.section,
      record.language,
      record.topic,
      record.errorType,
      record.occurrences,
      record.severity,
      record.description,
      record.recommendation,
      record.lastDetected,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "CODEDEX_Error_Patterns_Report.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success("Error patterns report export initiated.");
  };

  // ================= PAGE UI =================

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        <span>Faculty</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Error Patterns
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Error Patterns
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Identify recurring coding mistakes and recommend targeted improvements.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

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
              className="rounded-xl border border-gray-200 bg-white p-5 hover:border-[#EACDBB]"
            >
              <div className="flex items-center justify-between gap-3">

                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {item.title}
                  </p>

                  <h2
                    className={`mt-3 font-bold text-gray-800 ${
                      typeof item.value === "number"
                        ? "text-3xl"
                        : "text-lg"
                    }`}
                  >
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`
                    flex h-11 w-11 shrink-0 items-center
                    justify-center rounded-xl
                    ${item.bg} ${item.color}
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
            Intelligent Error Pattern Analysis
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Analyze recurring syntax, logical, runtime and edge-case
            errors to identify programming weaknesses and provide
            personalized learning recommendations.
          </p>

          <p className="mt-2 text-xs font-medium text-[#AD4719]">
            Demo Mode: Error patterns are based on predefined student records.
          </p>
        </div>

      </div>

      {/* ================= ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ================= ERROR DISTRIBUTION ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Error Type Distribution
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Frequency of identified programming errors.
          </p>

          <div className="mt-6 space-y-5">

            {errorDistribution.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => {
                  clearFilters();
                  setErrorFilter(item.type);
                }}
                className="block w-full cursor-pointer rounded-lg p-2 text-left hover:bg-gray-50"
              >
                <ProgressBar
                  label={item.type}
                  value={item.count}
                  total={totalErrors}
                  color={errorColors[item.type]}
                />

                <p className="mt-2 text-[11px] text-gray-400">
                  {errorDescriptions[item.type]}
                </p>
              </button>
            ))}

          </div>

        </section>

        {/* ================= LANGUAGE ANALYSIS ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Language-wise Errors
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Total error occurrences by programming language.
          </p>

          <div className="mt-10 flex h-[210px] items-end justify-around gap-4 border-b border-gray-200">

            {languageAnalysis.map((item) => (
              <div
                key={item.language}
                className="flex h-full flex-1 flex-col justify-end"
              >

                <button
                  type="button"
                  title={`${item.language}: ${item.count} errors`}
                  onClick={() => {
                    clearFilters();
                    setLanguageFilter(item.language);
                  }}
                  className="
                    relative mx-auto w-full max-w-[65px]
                    cursor-pointer rounded-t-lg
                    bg-[#AD4719] transition-all
                    hover:bg-[#913A15]
                  "
                  style={{
                    height: `${
                      totalErrors > 0
                        ? item.count / totalErrors * 100
                        : 0
                    }%`,
                  }}
                >
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-sm font-bold text-[#AD4719]">
                    {item.count}
                  </span>
                </button>

              </div>
            ))}

          </div>

          <div className="mt-3 flex justify-around gap-4">

            {languageAnalysis.map((item) => (
              <div
                key={item.language}
                className="flex-1 text-center"
              >
                <p className="text-xs font-semibold text-gray-600">
                  {item.language}
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
                  {totalErrors > 0
                    ? Math.round(item.count / totalErrors * 100)
                    : 0}% of errors
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* ================= SEVERITY ANALYSIS ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Error Severity
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Distribution of sample error severity levels.
          </p>

          <div className="mt-6 space-y-4">

            {[
              {
                severity: "Critical",
                color: "bg-red-500",
                bg: "bg-red-50",
              },
              {
                severity: "High",
                color: "bg-orange-500",
                bg: "bg-orange-50",
              },
              {
                severity: "Moderate",
                color: "bg-amber-500",
                bg: "bg-amber-50",
              },
            ].map((item) => {
              const count = errorRecords
                .filter(
                  (record) => record.severity === item.severity
                )
                .reduce(
                  (sum, record) => sum + record.occurrences,
                  0
                );

              return (
                <button
                  key={item.severity}
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setSeverityFilter(item.severity);
                  }}
                  className={`w-full cursor-pointer rounded-xl p-4 text-left ${item.bg}`}
                >

                  <ProgressBar
                    label={item.severity}
                    value={count}
                    total={totalErrors}
                    color={item.color}
                  />

                  <p className="mt-2 text-[11px] text-gray-500">
                    {totalErrors
                      ? Math.round(count / totalErrors * 100)
                      : 0}% of total occurrences
                  </p>

                </button>
              );
            })}

          </div>

        </section>

      </div>

      {/* ================= TOPICS AND STUDENTS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* ================= TOPIC ERROR ANALYSIS ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800">
            <FiTarget className="text-[#AD4719]" />
            Frequently Affected Topics
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Programming topics with recurring errors.
          </p>

          <div className="mt-5 space-y-4">

            {topicAnalysis.map((item) => (
              <div
                key={item.topic}
                className="rounded-lg border border-gray-100 p-4"
              >

                <ProgressBar
                  label={item.topic}
                  value={item.count}
                  total={totalErrors}
                />

                <div className="mt-3 flex items-center justify-between gap-3">

                  <span className="text-xs text-gray-500">
                    {item.students} affected student(s)
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      clearFilters();
                      setTopicFilter(item.topic);
                    }}
                    className="cursor-pointer text-xs font-semibold text-[#AD4719] hover:underline"
                  >
                    View Errors
                  </button>

                </div>

              </div>
            ))}

          </div>

        </section>

        {/* ================= STUDENT ERROR SUMMARY ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800">
            <FiUsers className="text-[#AD4719]" />
            Student Error Summary
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Students with the highest recorded error frequency.
          </p>

          <div className="mt-5 space-y-4">

            {studentSummary.map((student) => (
              <div
                key={student.id}
                className="rounded-xl border border-gray-200 p-4"
              >

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] font-bold text-[#AD4719]">
                      {student.fullName.charAt(0)}
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-800">
                        {student.fullName}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {student.rollNumber} · {student.department}
                      </p>
                    </div>

                  </div>

                  <SeverityBadge severity={student.severity} />

                </div>

                <div className="mt-4">

                  <ProgressBar
                    label="Recorded Errors"
                    value={student.count}
                    total={totalErrors}
                  />

                </div>

                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setSearch(student.rollNumber);
                  }}
                  className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#AD4719] hover:underline"
                >
                  View Student Errors
                  <FiArrowRight size={14} />
                </button>

              </div>
            ))}

          </div>

        </section>

      </div>

      {/* ================= ERROR RECORDS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Detailed Error Records
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review individual student errors and corrective recommendations.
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
              placeholder="Search student, roll number, topic or error type..."
              aria-label="Search error records"
              className={`${inputStyle} pl-10`}
            />

          </div>

          {/* ================= FILTERS ================= */}

          <div className="mt-3 flex flex-wrap items-center gap-3">

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className={selectStyle}
              aria-label="Filter department"
            >
              <option value="All">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
            </select>

            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className={selectStyle}
              aria-label="Filter language"
            >
              <option value="All">All Languages</option>

              {languages.map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </select>

            <select
              value={errorFilter}
              onChange={(e) => setErrorFilter(e.target.value)}
              className={selectStyle}
              aria-label="Filter error type"
            >
              <option value="All">All Error Types</option>

              {errorTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className={selectStyle}
              aria-label="Filter severity"
            >
              <option value="All">All Severity Levels</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Moderate">Moderate</option>
            </select>

            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className={`${selectStyle} max-w-full`}
              aria-label="Filter topic"
            >
              <option value="All">All Topics</option>

              {topics.map((topic) => (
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

        {/* ================= TABLE ================= */}

        <div className="overflow-x-auto codedex-sidebar-scroll">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Student",
                  "Error Type",
                  "Language",
                  "Affected Topic",
                  "Occurrences",
                  "Severity",
                  "Last Detected",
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

              {filteredRecords.map((record, index) => (
                <tr
                  key={record.id}
                  className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                >

                  <td className="px-5 py-4 text-gray-500">
                    {index + 1}
                  </td>

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] font-bold text-[#AD4719]">
                        {record.studentName.charAt(0)}
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {record.studentName}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {record.rollNumber}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-400">
                          {record.department} · Year {record.year} - {record.section}
                        </p>
                      </div>

                    </div>

                  </td>

                  <td className="px-5 py-4">

                    <p className="flex items-center gap-2 font-medium text-gray-800">

                      <FiAlertCircle
                        size={15}
                        className="text-red-500"
                      />

                      {record.errorType}

                    </p>

                    <p className="mt-1 text-[10px] text-gray-400">
                      {record.id}
                    </p>

                  </td>

                  <td className="px-5 py-4">

                    <span className="rounded-md border border-[#EACDBB] bg-[#FFF3EB] px-3 py-1.5 text-xs font-semibold text-[#AD4719]">
                      {record.language}
                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <p
                      title={record.topic}
                      className="max-w-[210px] truncate text-xs font-medium text-gray-700"
                    >
                      {record.topic}
                    </p>

                  </td>

                  <td className="px-5 py-4 font-bold text-red-500">
                    {record.occurrences}
                  </td>

                  <td className="px-5 py-4">
                    <SeverityBadge severity={record.severity} />
                  </td>

                  <td className="px-5 py-4 text-xs text-gray-600">
                    {formatDate(record.lastDetected)}
                  </td>

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        onClick={() => openDetails(record)}
                        title="View Error Details"
                        aria-label={`View ${record.id}`}
                        className={`${actionButton} text-blue-600 hover:bg-blue-50`}
                      >
                        <FiEye size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={openSkillGaps}
                        title="View Skill Gaps"
                        aria-label="View skill gaps"
                        className={`${actionButton} text-[#AD4719] hover:bg-[#FFF3EB]`}
                      >
                        <FiTarget size={16} />
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>

                  <td
                    colSpan={9}
                    className="px-5 py-16 text-center"
                  >

                    <FiAlertTriangle
                      size={35}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Error Records Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      No records match your selected filters.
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

        <div className="border-t border-gray-100 px-5 py-4">

          <p className="text-xs text-gray-500">

            Showing {filteredRecords.length} of{" "}
            {errorRecords.length} error patterns ·{" "}

            {filteredRecords.reduce(
              (sum, record) => sum + record.occurrences,
              0
            )} occurrences

          </p>

        </div>

      </section>

      {/* ================= ERROR DETAILS MODAL ================= */}

      {selectedError && (

        <Modal
          title="Programming Error Details"
          subtitle={`${selectedError.id} · ${selectedError.studentName}`}
          onClose={closeDetails}
        >

          {/* ================= MODAL TABS ================= */}

          <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-6">

            {[
              { label: "Overview", icon: FiActivity },
              { label: "Code Analysis", icon: FiCode },
              { label: "Recommendations", icon: FiBookOpen },
            ].map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setModalTab(tab.label)}
                  className={`
                    flex shrink-0 cursor-pointer items-center
                    gap-2 border-b-2 px-3 py-4
                    text-xs font-semibold transition-all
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

          <div className="space-y-6 p-6">

            {/* ================= OVERVIEW ================= */}

            {modalTab === "Overview" && (
              <>

                <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#AD4719] text-2xl font-bold text-white">
                    {selectedError.studentName.charAt(0)}
                  </div>

                  <div className="flex-1">

                    <h3 className="text-lg font-bold text-gray-800">
                      {selectedError.studentName}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {selectedError.rollNumber}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {selectedError.department} · Year{" "}
                      {selectedError.year} · Section{" "}
                      {selectedError.section}
                    </p>

                  </div>

                  <SeverityBadge severity={selectedError.severity} />

                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {[
                    ["Error Type", selectedError.errorType],
                    ["Programming Language", selectedError.language],
                    ["Affected Topic", selectedError.topic],
                    ["Occurrences", selectedError.occurrences],
                    ["Severity", selectedError.severity],
                    ["Last Detected", formatDate(selectedError.lastDetected)],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-gray-200 p-4"
                    >

                      <p className="text-xs text-gray-500">
                        {label}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-gray-800">
                        {value}
                      </p>

                    </div>
                  ))}

                </div>

                <section className="rounded-xl border border-red-100 bg-red-50 p-5">

                  <h3 className="flex items-center gap-2 text-sm font-semibold text-red-700">
                    <FiAlertTriangle size={18} />
                    Error Description
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-700">
                    {selectedError.description}
                  </p>

                </section>

              </>
            )}

            {/* ================= CODE ANALYSIS ================= */}

            {modalTab === "Code Analysis" && (
              <>

                <section>

                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-red-600">
                    <FiAlertCircle size={18} />
                    Incorrect Code Example
                  </h3>

                  <div className="overflow-hidden rounded-xl border border-red-200">

                    <div className="border-b border-red-100 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                      {selectedError.language}
                    </div>

                    <pre className="max-h-[350px] overflow-auto hide-scrollbar bg-[#FAFAFA] p-5 text-sm leading-7 text-gray-800">
                      {selectedError.example}
                    </pre>

                  </div>

                </section>

                <section>

                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-600">
                    <FiCode size={18} />
                    Recommended Corrected Code
                  </h3>

                  <div className="overflow-hidden rounded-xl border border-green-200">

                    <div className="border-b border-green-100 bg-green-50 px-4 py-3 text-xs font-semibold text-green-700">
                      {selectedError.language}
                    </div>

                    <pre className="max-h-[350px] overflow-auto hide-scrollbar bg-[#FAFAFA] p-5 text-sm leading-7 text-gray-800">
                      {selectedError.correctedCode}
                    </pre>

                  </div>

                </section>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">

                  <p className="text-xs leading-6 text-gray-500">
                    These code snippets demonstrate the identified error
                    and a possible correction. Original student
                    submissions remain unchanged.
                  </p>

                </div>

              </>
            )}

            {/* ================= RECOMMENDATIONS ================= */}

            {modalTab === "Recommendations" && (
              <>

                <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#AD4719]">
                    <FiBookOpen size={18} />
                    Personalized Learning Recommendation
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {selectedError.recommendation}
                  </p>

                </section>

                <section>

                  <h3 className="mb-4 text-sm font-semibold text-gray-800">
                    Suggested Corrective Learning Plan
                  </h3>

                  <div className="space-y-3">

                    {[
                      `Review fundamental concepts of ${selectedError.topic}.`,
                      `Understand the causes of ${selectedError.errorType.toLowerCase()}.`,
                      "Practice coding questions with different input conditions.",
                      "Execute and verify solutions against multiple test cases.",
                      "Review skill gaps and assign a recovery assessment if required.",
                    ].map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 rounded-lg border border-gray-200 p-4"
                      >

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-xs font-bold text-[#AD4719]">
                          {index + 1}
                        </div>

                        <p className="text-sm leading-6 text-gray-600">
                          {step}
                        </p>

                      </div>
                    ))}

                  </div>

                </section>

              </>
            )}

            {/* ================= MODAL FOOTER ================= */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                onClick={closeDetails}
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

export default ErrorPatterns;
