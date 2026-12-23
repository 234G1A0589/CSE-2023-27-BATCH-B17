import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiFileText,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiCode,
  FiDownload,
  FiCopy,
  FiCpu,
  FiActivity,
  FiUser,
  FiAlertCircle,
  FiAward,
} from "react-icons/fi";

// ================= DUMMY SUBMISSIONS =================

const initialSubmissions = [
  {
    id: 1,
    submissionId: "SUB001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    assessment: "Python Fundamentals Assessment",
    question: "Find the sum of elements in an array",
    language: "Python",
    submittedAt: "25/11/2026 10:35 AM",
    status: "Evaluated",
    executionStatus: "Accepted",
    score: 20,
    totalMarks: 20,
    executionTime: "0.024 s",
    memoryUsage: "12 MB",
    resultStatus: "Published",

    code: `def array_sum(arr):
    return sum(arr)

n = int(input())
arr = list(map(int, input().split()))
print(array_sum(arr))`,

    testCases: [
      {
        id: 1,
        input: "5\\n1 2 3 4 5",
        expectedOutput: "15",
        actualOutput: "15",
        status: "Passed",
      },
      {
        id: 2,
        input: "3\\n10 20 30",
        expectedOutput: "60",
        actualOutput: "60",
        status: "Passed",
      },
      {
        id: 3,
        input: "4\\n-1 2 -3 4",
        expectedOutput: "2",
        actualOutput: "2",
        status: "Passed",
      },
    ],

    aiFeedback: {
      summary:
        "The student implemented a correct and efficient solution using Python's built-in sum function.",
      strengths: [
        "Correct algorithm implementation",
        "Clean and readable source code",
        "Efficient time complexity",
      ],
      improvements: [
        "Consider validating the number of input elements.",
        "Add comments to explain the function.",
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      codeQuality: 92,
    },
  },

  {
    id: 2,
    submissionId: "SUB002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assessment: "Python Searching and Sorting",
    question: "Implement linear search",
    language: "Python",
    submittedAt: "28/11/2026 02:45 PM",
    status: "Evaluated",
    executionStatus: "Wrong Answer",
    score: 10,
    totalMarks: 20,
    executionTime: "0.031 s",
    memoryUsage: "13 MB",
    resultStatus: "Not Published",

    code: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return 0

arr = list(map(int, input().split()))
target = int(input())
print(linear_search(arr, target))`,

    testCases: [
      {
        id: 1,
        input: "10 20 30 40\\n30",
        expectedOutput: "2",
        actualOutput: "2",
        status: "Passed",
      },
      {
        id: 2,
        input: "5 10 15\\n25",
        expectedOutput: "-1",
        actualOutput: "0",
        status: "Failed",
      },
      {
        id: 3,
        input: "2 4 6\\n9",
        expectedOutput: "-1",
        actualOutput: "0",
        status: "Failed",
      },
    ],

    aiFeedback: {
      summary:
        "The search logic is correct when the target exists, but the solution fails when the target is unavailable.",
      strengths: [
        "Correct iteration through the array",
        "Good understanding of conditional statements",
      ],
      improvements: [
        "Handle unsuccessful search conditions.",
        "Return -1 when the target is not found.",
        "Practice boundary and edge cases.",
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      codeQuality: 68,
    },
  },

  {
    id: 3,
    submissionId: "SUB003",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    assessment: "Python Fundamentals Assessment",
    question: "Check whether a number is even or odd",
    language: "Python",
    submittedAt: "25/11/2026 10:42 AM",
    status: "Evaluated",
    executionStatus: "Compilation Error",
    score: 0,
    totalMarks: 20,
    executionTime: "—",
    memoryUsage: "—",
    resultStatus: "Published",

    code: `number = int(input())

if number % 2 == 0
    print("Even")
else:
    print("Odd")`,

    testCases: [
      {
        id: 1,
        input: "10",
        expectedOutput: "Even",
        actualOutput: "SyntaxError: expected ':'",
        status: "Failed",
      },
      {
        id: 2,
        input: "7",
        expectedOutput: "Odd",
        actualOutput: "Not Executed",
        status: "Not Executed",
      },
    ],

    aiFeedback: {
      summary:
        "The submitted program contains a syntax error in the if statement.",
      strengths: [
        "Correct mathematical condition",
        "Appropriate use of conditional branching",
      ],
      improvements: [
        "Add a colon after the if condition.",
        "Practice Python syntax fundamentals.",
        "Execute code before final submission.",
      ],
      timeComplexity: "Not Evaluated",
      spaceComplexity: "Not Evaluated",
      codeQuality: 40,
    },
  },

  {
    id: 4,
    submissionId: "SUB004",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assessment: "Python Searching and Sorting",
    question: "Implement binary search",
    language: "Python",
    submittedAt: "28/11/2026 03:10 PM",
    status: "Pending",
    executionStatus: "Pending",
    score: null,
    totalMarks: 20,
    executionTime: "—",
    memoryUsage: "—",
    resultStatus: "Not Published",

    code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = (low + high) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1

arr = list(map(int, input().split()))
target = int(input())
print(binary_search(arr, target))`,

    testCases: [],
    aiFeedback: null,
  },
];

// ================= CONSTANTS =================

const departments = ["CSE", "ECE", "IT"];

const languages = ["Python", "Java", "C"];

const executionStatuses = [
  "Accepted",
  "Wrong Answer",
  "Compilation Error",
  "Runtime Error",
  "Time Limit Exceeded",
  "Pending",
];

const executionStyles = {
  Accepted: "bg-green-50 text-green-700",
  "Wrong Answer": "bg-red-50 text-red-600",
  "Compilation Error": "bg-red-50 text-red-600",
  "Runtime Error": "bg-red-50 text-red-600",
  "Time Limit Exceeded": "bg-amber-50 text-amber-700",
  Pending: "bg-gray-100 text-gray-600",
};

// ================= MAIN COMPONENT =================

const ViewSubmissions = () => {

  // ================= STATES =================

  const [submissions] = useState(initialSubmissions);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [executionFilter, setExecutionFilter] =
    useState("All");

  const [evaluationFilter, setEvaluationFilter] =
    useState("All");

  const [assessmentFilter, setAssessmentFilter] =
    useState("All");

  const [selectedSubmission, setSelectedSubmission] =
    useState(null);

  const [activeTab, setActiveTab] =
    useState("overview");

  // ================= STATISTICS =================

  const totalSubmissions = submissions.length;

  const evaluatedSubmissions = submissions.filter(
    (item) => item.status === "Evaluated"
  ).length;

  const pendingSubmissions = submissions.filter(
    (item) => item.status === "Pending"
  ).length;

  const acceptedSubmissions = submissions.filter(
    (item) => item.executionStatus === "Accepted"
  ).length;

  const failedSubmissions = submissions.filter(
    (item) =>
      item.status === "Evaluated" &&
      item.executionStatus !== "Accepted"
  ).length;

  const stats = [
    {
      title: "Total Submissions",
      value: totalSubmissions,
      icon: FiFileText,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Evaluated",
      value: evaluatedSubmissions,
      icon: FiActivity,
      background: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Accepted",
      value: acceptedSubmissions,
      icon: FiCheckCircle,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Unsuccessful",
      value: failedSubmissions,
      icon: FiXCircle,
      background: "bg-red-50",
      color: "text-red-500",
    },
    {
      title: "Pending Evaluation",
      value: pendingSubmissions,
      icon: FiClock,
      background: "bg-amber-50",
      color: "text-amber-600",
    },
  ];

  // ================= ASSESSMENT OPTIONS =================

  const assessmentOptions = [
    ...new Set(
      submissions.map((item) => item.assessment)
    ),
  ];

  // ================= SEARCH AND FILTER =================

  const filteredSubmissions = submissions.filter((item) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      item.studentName,
      item.rollNumber,
      item.submissionId,
      item.assessment,
      item.question,
    ].some((value) =>
      value.toLowerCase().includes(searchValue)
    );

    return (
      matchesSearch &&
      (
        departmentFilter === "All" ||
        item.department === departmentFilter
      ) &&
      (
        languageFilter === "All" ||
        item.language === languageFilter
      ) &&
      (
        executionFilter === "All" ||
        item.executionStatus === executionFilter
      ) &&
      (
        evaluationFilter === "All" ||
        item.status === evaluationFilter
      ) &&
      (
        assessmentFilter === "All" ||
        item.assessment === assessmentFilter
      )
    );
  });

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setLanguageFilter("All");
    setExecutionFilter("All");
    setEvaluationFilter("All");
    setAssessmentFilter("All");
  };

  // ================= VIEW SUBMISSION =================

  const handleView = (item) => {
    setSelectedSubmission(item);
    setActiveTab("overview");
  };

  const closeModal = () => {
    setSelectedSubmission(null);
    setActiveTab("overview");
  };

  // ================= COPY SOURCE CODE =================

  const handleCopyCode = async () => {

    if (!selectedSubmission) return;

    try {
      await navigator.clipboard.writeText(
        selectedSubmission.code
      );

      toast.success("Source code copied successfully.");

    } catch {
      toast.error("Unable to copy source code.");
    }
  };

  // ================= DOWNLOAD SOURCE CODE =================

  const handleDownloadCode = () => {

    if (!selectedSubmission) return;

    const extensions = {
      Python: ".py",
      Java: ".java",
      C: ".c",
    };

    try {
      const blob = new Blob(
        [selectedSubmission.code],
        { type: "text/plain;charset=utf-8" }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download =
        selectedSubmission.submissionId +
        (extensions[selectedSubmission.language] || ".txt");

      document.body.appendChild(link);

      link.click();

      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      toast.success("Source code download initiated.");

    } catch {
      toast.error("Failed to download source code.");
    }
  };

  // ================= EXPORT CSV =================

  const handleExport = () => {

    if (filteredSubmissions.length === 0) {
      toast.warning("No submissions available to export.");
      return;
    }

    try {

      const headers = [
        "Submission ID",
        "Student Name",
        "Roll Number",
        "Department",
        "Assessment",
        "Question",
        "Language",
        "Score",
        "Total Marks",
        "Evaluation Status",
        "Execution Status",
        "Result Status",
        "Submitted At",
      ];

      const escapeCSV = (value) => {

        let text = String(value ?? "");

        if (/^[=+\-@\t\r]/.test(text)) {
          text = "'" + text;
        }

        return `"${text.replace(/"/g, '""')}"`;
      };

      const rows = filteredSubmissions.map((item) => [
        item.submissionId,
        item.studentName,
        item.rollNumber,
        item.department,
        item.assessment,
        item.question,
        item.language,
        item.score ?? "Pending",
        item.totalMarks,
        item.status,
        item.executionStatus,
        item.resultStatus,
        item.submittedAt,
      ]);

      const csvContent = [headers, ...rows]
        .map((row) =>
          row.map(escapeCSV).join(",")
        )
        .join("\r\n");

      const blob = new Blob(
        ["\uFEFF", csvContent],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "CODEDEX_Submissions.csv";

      document.body.appendChild(link);

      link.click();

      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      toast.success("Submission export initiated successfully.");

    } catch {
      toast.error("Failed to export submissions.");
    }
  };

  // ================= COMMON STYLES =================

  const inputStyle = `
    w-full rounded-lg border border-gray-200
    bg-white px-4 py-3 text-sm text-gray-800
    placeholder:text-gray-400 outline-none
    focus:border-[#AD4719]
    focus:ring-2 focus:ring-[#AD4719]/10
    transition-all duration-200
  `;

  const filterStyle = `
    min-w-[130px] cursor-pointer rounded-lg
    border border-gray-200 bg-white
    px-3 py-3 text-sm text-gray-600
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
    bg-white px-4 py-2.5 text-xs font-medium
    text-gray-600 hover:bg-gray-50
    transition-all
  `;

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

        <span>Admin</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          View Submissions
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            View Submissions
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor student coding submissions, evaluation
            results and AI feedback.
          </p>

        </div>

        <button
          type="button"
          onClick={handleExport}
          className={primaryButton}
        >
          <FiDownload size={18} />
          Export Submissions
        </button>

      </div>

      {/* ================= STATISTICS CARDS ================= */}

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

                  <p className="text-xs text-gray-500">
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
                  <Icon size={21} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* ================= SUBMISSIONS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* ================= TABLE HEADER ================= */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Student Coding Submissions
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View submitted solutions and automated evaluation results.
          </p>

          {/* ================= EVALUATION TABS ================= */}

          <div className="mt-5 flex flex-wrap gap-2">

            {["All", "Evaluated", "Pending"].map((item) => (

              <button
                type="button"
                key={item}
                onClick={() => setEvaluationFilter(item)}
                className={`
                  cursor-pointer rounded-lg border
                  px-4 py-2.5 text-xs font-medium
                  transition-all

                  ${
                    evaluationFilter === item
                      ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                      : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                  }
                `}
              >
                {item === "All" ? "All Submissions" : item}
              </button>

            ))}

          </div>

          {/* ================= SEARCH AND FILTERS ================= */}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            <div className="relative min-w-[220px] flex-1">

              <FiSearch
                size={18}
                className="
                  absolute left-3 top-1/2
                  -translate-y-1/2 text-gray-400
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students or submissions..."
                aria-label="Search submissions"
                className={`${inputStyle} pl-10`}
              />

            </div>

            {/* Department Filter */}

            <select
              value={departmentFilter}
              onChange={(e) =>
                setDepartmentFilter(e.target.value)
              }
              aria-label="Filter department"
              className={filterStyle}
            >
              <option value="All">All Departments</option>

              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

            {/* Language Filter */}

            <select
              value={languageFilter}
              onChange={(e) =>
                setLanguageFilter(e.target.value)
              }
              aria-label="Filter language"
              className={filterStyle}
            >
              <option value="All">All Languages</option>

              {languages.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

            {/* Execution Status Filter */}

            <select
              value={executionFilter}
              onChange={(e) =>
                setExecutionFilter(e.target.value)
              }
              aria-label="Filter execution status"
              className={filterStyle}
            >
              <option value="All">All Execution Status</option>

              {executionStatuses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

            {/* Assessment Filter */}

            <select
              value={assessmentFilter}
              onChange={(e) =>
                setAssessmentFilter(e.target.value)
              }
              aria-label="Filter assessment"
              className={`${filterStyle} max-w-[240px]`}
            >
              <option value="All">All Assessments</option>

              {assessmentOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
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

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Student",
                  "Assessment",
                  "Language",
                  "Score",
                  "Execution Status",
                  "Evaluation",
                  "Submitted At",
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

              {filteredSubmissions.length > 0 ? (

                filteredSubmissions.map((item, index) => (

                  <tr
                    key={item.id}
                    className="
                      border-b border-gray-100
                      transition-colors hover:bg-[#FFFBF8]
                    "
                  >

                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* Student Information */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-11 w-11 shrink-0
                            items-center justify-center
                            rounded-full border border-[#EACDBB]
                            bg-[#FFF3EB] text-[#AD4719]
                          "
                        >
                          <FiUser size={19} />
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.studentName}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-500">
                            {item.rollNumber} | {item.department}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Assessment */}

                    <td className="px-5 py-4">

                      <p className="max-w-[220px] truncate text-xs font-semibold text-gray-800">
                        {item.assessment}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-500">
                        {item.submissionId}
                      </p>

                    </td>

                    {/* Language */}

                    <td className="px-5 py-4">

                      <span
                        className="
                          rounded-md border border-[#EACDBB]
                          bg-[#FFF3EB] px-3 py-1.5
                          text-xs font-semibold text-[#AD4719]
                        "
                      >
                        {item.language}
                      </span>

                    </td>

                    {/* Score */}

                    <td className="px-5 py-4">

                      <span className="text-sm font-semibold text-gray-800">

                        {item.score !== null
                          ? `${item.score}/${item.totalMarks}`
                          : "Pending"}

                      </span>

                    </td>

                    {/* Execution Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${executionStyles[item.executionStatus]}
                        `}
                      >
                        {item.executionStatus}
                      </span>

                    </td>

                    {/* Evaluation Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium

                          ${
                            item.status === "Evaluated"
                              ? "bg-green-50 text-green-700"
                              : "bg-amber-50 text-amber-700"
                          }
                        `}
                      >
                        {item.status}
                      </span>

                    </td>

                    {/* Submitted Date */}

                    <td className="px-5 py-4 text-xs text-gray-600">
                      {item.submittedAt}
                    </td>

                    {/* View Action */}

                    <td className="px-5 py-4">

                      <button
                        type="button"
                        onClick={() => handleView(item)}
                        title="View Submission"
                        aria-label={`View ${item.submissionId}`}
                        className="
                          flex h-9 w-9 cursor-pointer
                          items-center justify-center
                          rounded-lg border border-gray-200
                          text-[#AD4719] transition-all
                          hover:border-[#EACDBB]
                          hover:bg-[#FFF3EB]
                        "
                      >
                        <FiEye size={17} />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan={9} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16
                          items-center justify-center
                          rounded-2xl bg-[#FFF3EB]
                          text-[#AD4719]
                        "
                      >
                        <FiFileText size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Submissions Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        No submissions match your search or filters.
                      </p>

                      <button
                        type="button"
                        onClick={clearFilters}
                        className="
                          mt-4 cursor-pointer text-sm
                          font-medium text-[#AD4719]
                          hover:underline
                        "
                      >
                        Clear Filters
                      </button>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ================= TABLE FOOTER ================= */}

        <div className="border-t border-gray-100 px-5 py-4">

          <p className="text-xs text-gray-500">
            Showing {filteredSubmissions.length} of{" "}
            {submissions.length} submissions
          </p>

        </div>

      </section>

      {/* ================= SUBMISSION DETAILS MODAL ================= */}

      {selectedSubmission && (

        <div
        onClick={() => setSelectedSubmission(null)}
          className="
            fixed inset-0 z-[9999] flex items-center
            justify-center bg-black/20
            backdrop-blur-[2px] p-4
          "
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submission-modal-title"
            className="
              w-full max-w-[900px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
             onClick={(e) => e.stopPropagation()}
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="submission-modal-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Submission Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedSubmission.submissionId} |{" "}
                  {selectedSubmission.studentName}
                </p>

              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close submission details"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>

            </div>

            {/* ================= MODAL TABS ================= */}

            <div className="flex flex-wrap gap-2 border-b border-gray-100 px-6 py-4">

              {[
                {
                  id: "overview",
                  label: "Overview",
                  icon: FiFileText,
                },
                {
                  id: "code",
                  label: "Source Code",
                  icon: FiCode,
                },
                {
                  id: "testcases",
                  label: "Test Cases",
                  icon: FiCheckCircle,
                },
                {
                  id: "feedback",
                  label: "AI Feedback",
                  icon: FiCpu,
                },
              ].map((tab) => {

                const Icon = tab.icon;

                return (

                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      flex cursor-pointer items-center
                      gap-2 rounded-lg border
                      px-4 py-2.5 text-xs font-medium
                      transition-all

                      ${
                        activeTab === tab.id
                          ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                          : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                      }
                    `}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>

                );
              })}

            </div>

            <div className="p-6">

              {/* ================= OVERVIEW TAB ================= */}

              {activeTab === "overview" && (

                <div className="space-y-6">

                  {/* Question Information */}

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                    <p className="text-xs font-semibold text-[#AD4719]">
                      {selectedSubmission.assessment}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-gray-800">
                      {selectedSubmission.question}
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      Submitted on {selectedSubmission.submittedAt}
                    </p>

                  </div>

                  {/* Student Details */}

                  <section>

                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Student Information
                    </h3>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                      {[
                        {
                          label: "Student Name",
                          value: selectedSubmission.studentName,
                        },
                        {
                          label: "Roll Number",
                          value: selectedSubmission.rollNumber,
                        },
                        {
                          label: "Department",
                          value: selectedSubmission.department,
                        },
                        {
                          label: "Year",
                          value: `Year ${selectedSubmission.year}`,
                        },
                        {
                          label: "Section",
                          value: selectedSubmission.section,
                        },
                        {
                          label: "Language",
                          value: selectedSubmission.language,
                        },
                      ].map((item) => (

                        <div
                          key={item.label}
                          className="rounded-lg border border-gray-200 p-4"
                        >

                          <p className="text-xs text-gray-500">
                            {item.label}
                          </p>

                          <p className="mt-2 text-sm font-semibold text-gray-800">
                            {item.value}
                          </p>

                        </div>

                      ))}

                    </div>

                  </section>

                  {/* Evaluation Summary */}

                  <section>

                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Evaluation Summary
                    </h3>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                      {[
                        {
                          label: "Score",
                          value:
                            selectedSubmission.score !== null
                              ? `${selectedSubmission.score}/${selectedSubmission.totalMarks}`
                              : "Pending",
                          icon: FiAward,
                        },
                        {
                          label: "Execution Time",
                          value: selectedSubmission.executionTime,
                          icon: FiClock,
                        },
                        {
                          label: "Memory Usage",
                          value: selectedSubmission.memoryUsage,
                          icon: FiCpu,
                        },
                      ].map((item) => {

                        const Icon = item.icon;

                        return (

                          <div
                            key={item.label}
                            className="rounded-xl border border-gray-200 p-4"
                          >

                            <Icon
                              size={22}
                              className="mb-3 text-[#AD4719]"
                            />

                            <p className="text-xs text-gray-500">
                              {item.label}
                            </p>

                            <h4 className="mt-2 text-lg font-bold text-gray-800">
                              {item.value}
                            </h4>

                          </div>

                        );
                      })}

                    </div>

                  </section>

                  {/* Execution and Publication */}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <div className="rounded-lg border border-gray-200 p-4">

                      <p className="mb-3 text-xs text-gray-500">
                        Execution Status
                      </p>

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${executionStyles[selectedSubmission.executionStatus]}
                        `}
                      >
                        {selectedSubmission.executionStatus}
                      </span>

                    </div>

                    <div className="rounded-lg border border-gray-200 p-4">

                      <p className="mb-3 text-xs text-gray-500">
                        Result Publication
                      </p>

                      <span
                        className={`
                          rounded-full px-3 py-1.5 text-xs

                          ${
                            selectedSubmission.resultStatus === "Published"
                              ? "bg-green-50 text-green-700"
                              : "bg-amber-50 text-amber-700"
                          }
                        `}
                      >
                        {selectedSubmission.resultStatus}
                      </span>

                    </div>

                  </div>

                </div>

              )}

              {/* ================= SOURCE CODE TAB ================= */}

              {activeTab === "code" && (

                <div>

                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                    <div>

                      <h3 className="text-base font-semibold text-gray-800">
                        Submitted Source Code
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Programming Language:{" "}
                        {selectedSubmission.language}
                      </p>

                    </div>

                    <div className="flex gap-2">

                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className={secondaryButton}
                      >
                        <FiCopy size={15} />
                        Copy
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadCode}
                        className={secondaryButton}
                      >
                        <FiDownload size={15} />
                        Download
                      </button>

                    </div>

                  </div>

                  {/* Code Viewer */}

                  <div className="overflow-hidden rounded-xl border border-gray-800 bg-[#171717]">

                    <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">

                      <div className="flex items-center gap-2">

                        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />

                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />

                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

                      </div>

                      <span className="text-xs text-gray-400">
                        {selectedSubmission.language}
                      </span>

                    </div>

                    <div className="overflow-x-auto p-5">

                      {selectedSubmission.code
                        .split("\n")
                        .map((line, index) => (

                          <div
                            key={index}
                            className="flex min-w-max font-mono text-xs leading-7"
                          >

                            <span className="mr-5 w-6 shrink-0 select-none text-right text-gray-500">
                              {index + 1}
                            </span>

                            <pre className="whitespace-pre text-green-300">
                              {line || " "}
                            </pre>

                          </div>

                        ))}

                    </div>

                  </div>

                </div>

              )}

              {/* ================= TEST CASES TAB ================= */}

              {activeTab === "testcases" && (

                <div>

                  <h3 className="text-base font-semibold text-gray-800">
                    Test Case Evaluation
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Review expected and actual program outputs.
                  </p>

                  {selectedSubmission.testCases.length > 0 ? (

                    <>

                      {/* Test Case Summary */}

                      <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">

                        {[
                          {
                            label: "Total Test Cases",
                            value:
                              selectedSubmission.testCases.length,
                            color: "text-[#AD4719]",
                          },
                          {
                            label: "Passed",
                            value:
                              selectedSubmission.testCases.filter(
                                (item) => item.status === "Passed"
                              ).length,
                            color: "text-green-600",
                          },
                          {
                            label: "Failed",
                            value:
                              selectedSubmission.testCases.filter(
                                (item) => item.status === "Failed"
                              ).length,
                            color: "text-red-500",
                          },
                        ].map((item) => (

                          <div
                            key={item.label}
                            className="rounded-xl border border-gray-200 p-4"
                          >

                            <p className="text-xs text-gray-500">
                              {item.label}
                            </p>

                            <h4 className={`mt-2 text-2xl font-bold ${item.color}`}>
                              {item.value}
                            </h4>

                          </div>

                        ))}

                      </div>

                      {/* Individual Test Cases */}

                      <div className="space-y-4">

                        {selectedSubmission.testCases.map((item, index) => (

                          <div
                            key={item.id}
                            className="rounded-xl border border-gray-200 p-4"
                          >

                            <div className="mb-4 flex items-center justify-between">

                              <h4 className="text-sm font-semibold text-gray-800">
                                Test Case {index + 1}
                              </h4>

                              <span
                                className={`
                                  rounded-full px-3 py-1.5
                                  text-xs font-medium

                                  ${
                                    item.status === "Passed"
                                      ? "bg-green-50 text-green-700"
                                      : item.status === "Failed"
                                      ? "bg-red-50 text-red-600"
                                      : "bg-gray-100 text-gray-500"
                                  }
                                `}
                              >
                                {item.status}
                              </span>

                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                              {[
                                {
                                  label: "Input",
                                  value: item.input,
                                },
                                {
                                  label: "Expected Output",
                                  value: item.expectedOutput,
                                },
                                {
                                  label: "Actual Output",
                                  value: item.actualOutput,
                                },
                              ].map((field) => (

                                <div
                                  key={field.label}
                                  className="rounded-lg bg-gray-50 p-3"
                                >

                                  <p className="mb-2 text-xs font-medium text-gray-500">
                                    {field.label}
                                  </p>

                                  <pre className="whitespace-pre-wrap break-words font-mono text-xs text-gray-800">
                                    {field.value.replace(/\\n/g, "\n")}
                                  </pre>

                                </div>

                              ))}

                            </div>

                          </div>

                        ))}

                      </div>

                    </>

                  ) : (

                    <div className="flex flex-col items-center py-16 text-center">

                      <FiClock
                        size={40}
                        className="mb-4 text-[#AD4719]"
                      />

                      <h4 className="font-semibold text-gray-800">
                        Evaluation Pending
                      </h4>

                      <p className="mt-2 text-sm text-gray-500">
                        Test case results will appear after evaluation.
                      </p>

                    </div>

                  )}

                </div>

              )}

              {/* ================= AI FEEDBACK TAB ================= */}

              {activeTab === "feedback" && (

                <div>

                  <div className="mb-5 flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                      <FiCpu size={24} />
                    </div>

                    <div>

                      <h3 className="text-base font-semibold text-gray-800">
                        AI Code Analysis
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Code quality, complexity and improvement suggestions.
                      </p>

                    </div>

                  </div>

                  {selectedSubmission.aiFeedback ? (

                    <div className="space-y-5">

                      {/* AI Summary */}

                      <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                        <h4 className="text-sm font-semibold text-[#AD4719]">
                          Analysis Summary
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-gray-600">
                          {selectedSubmission.aiFeedback.summary}
                        </p>

                      </div>

                      {/* Complexity Cards */}

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                        {[
                          {
                            label: "Time Complexity",
                            value:
                              selectedSubmission.aiFeedback.timeComplexity,
                          },
                          {
                            label: "Space Complexity",
                            value:
                              selectedSubmission.aiFeedback.spaceComplexity,
                          },
                          {
                            label: "Code Quality",
                            value:
                              `${selectedSubmission.aiFeedback.codeQuality}%`,
                          },
                        ].map((item) => (

                          <div
                            key={item.label}
                            className="rounded-xl border border-gray-200 p-4"
                          >

                            <p className="text-xs text-gray-500">
                              {item.label}
                            </p>

                            <h4 className="mt-2 text-lg font-bold text-[#AD4719]">
                              {item.value}
                            </h4>

                          </div>

                        ))}

                      </div>

                      {/* Code Quality Progress */}

                      <div className="rounded-xl border border-gray-200 p-4">

                        <div className="mb-3 flex items-center justify-between text-sm">

                          <span className="font-medium text-gray-700">
                            Overall Code Quality
                          </span>

                          <span className="font-bold text-[#AD4719]">
                            {selectedSubmission.aiFeedback.codeQuality}%
                          </span>

                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                          <div
                            className="h-full rounded-full bg-[#AD4719]"
                            style={{
                              width: `${selectedSubmission.aiFeedback.codeQuality}%`,
                            }}
                          />

                        </div>

                      </div>

                      {/* Strengths and Improvements */}

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        {/* Strengths */}

                        <div className="rounded-xl border border-green-200 bg-green-50 p-5">

                          <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-green-700">

                            <FiCheckCircle size={18} />

                            Strengths

                          </h4>

                          <div className="space-y-3">

                            {selectedSubmission.aiFeedback.strengths.map(
                              (item, index) => (

                                <div
                                  key={index}
                                  className="flex items-start gap-2 text-xs leading-6 text-green-800"
                                >

                                  <FiCheckCircle
                                    size={15}
                                    className="mt-1 shrink-0"
                                  />

                                  {item}

                                </div>

                              )
                            )}

                          </div>

                        </div>

                        {/* Improvement Areas */}

                        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">

                          <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-amber-700">

                            <FiAlertCircle size={18} />

                            Areas for Improvement

                          </h4>

                          <div className="space-y-3">

                            {selectedSubmission.aiFeedback.improvements.map(
                              (item, index) => (

                                <div
                                  key={index}
                                  className="flex items-start gap-2 text-xs leading-6 text-amber-800"
                                >

                                  <FiAlertCircle
                                    size={15}
                                    className="mt-1 shrink-0"
                                  />

                                  {item}

                                </div>

                              )
                            )}

                          </div>

                        </div>

                      </div>

                    </div>

                  ) : (

                    <div className="flex flex-col items-center py-16 text-center">

                      <FiCpu
                        size={42}
                        className="mb-4 text-[#AD4719]"
                      />

                      <h4 className="font-semibold text-gray-800">
                        AI Analysis Not Available
                      </h4>

                      <p className="mt-2 text-sm text-gray-500">
                        Feedback will appear after automated code analysis.
                      </p>

                    </div>

                  )}

                </div>

              )}

              {/* ================= MODAL FOOTER ================= */}

              <div className="mt-6 flex justify-end border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeModal}
                  className={primaryButton}
                >
                  Close Details
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ViewSubmissions;