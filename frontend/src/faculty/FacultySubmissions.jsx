
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiFileText,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiCode,
  FiCopy,
  FiDownload,
  FiTerminal,
  FiUsers,
  FiInfo,
  FiArrowRight,
  FiAlertCircle,
  FiClipboard,
  FiCpu,
} from "react-icons/fi";

// ================= DUMMY SUBMISSIONS =================

const initialSubmissions = [
  {
    id: "SUB001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    assessmentId: "ASM001",
    assessmentTitle: "Python Fundamentals Assessment",
    questionTitle: "Array Sum",
    language: "Python",
    submittedAt: "25/11/2026 10:35 AM",
    evaluationStatus: "Evaluated",
    executionStatus: "Accepted",
    publicationStatus: "Published",
    score: 20,
    totalMarks: 20,
    executionTime: "0.02 sec",
    memoryUsed: "8.4 MB",
    sourceCode: `def array_sum(arr):
    return sum(arr)

n = int(input())
arr = list(map(int, input().split()))
print(array_sum(arr))`,
    testCases: [
      {
        id: "TC001",
        name: "Basic array",
        input: "5\n1 2 3 4 5",
        expectedOutput: "15",
        actualOutput: "15",
        status: "Passed",
      },
      {
        id: "TC002",
        name: "Negative numbers",
        input: "3\n-1 -2 -3",
        expectedOutput: "-6",
        actualOutput: "-6",
        status: "Passed",
      },
      {
        id: "TC003",
        name: "Single element",
        input: "1\n10",
        expectedOutput: "10",
        actualOutput: "10",
        status: "Passed",
      },
    ],
  },
  {
    id: "SUB002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assessmentId: "ASM004",
    assessmentTitle: "Python Searching and Sorting",
    questionTitle: "Linear Search",
    language: "Python",
    submittedAt: "28/11/2026 02:35 PM",
    evaluationStatus: "Evaluated",
    executionStatus: "Wrong Answer",
    publicationStatus: "Not Published",
    score: 10,
    totalMarks: 20,
    executionTime: "0.03 sec",
    memoryUsed: "8.7 MB",
    sourceCode: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return 0

n = int(input())
arr = list(map(int, input().split()))
target = int(input())
print(linear_search(arr, target))`,
    testCases: [
      {
        id: "TC004",
        name: "Target found",
        input: "5\n10 20 30 40 50\n30",
        expectedOutput: "2",
        actualOutput: "2",
        status: "Passed",
      },
      {
        id: "TC005",
        name: "Target not found",
        input: "3\n10 20 30\n50",
        expectedOutput: "-1",
        actualOutput: "0",
        status: "Failed",
      },
      {
        id: "TC006",
        name: "Missing target",
        input: "1\n10\n20",
        expectedOutput: "-1",
        actualOutput: "0",
        status: "Failed",
      },
    ],
  },
  {
    id: "SUB003",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    assessmentId: "ASM001",
    assessmentTitle: "Python Fundamentals Assessment",
    questionTitle: "Even or Odd Number",
    language: "Python",
    submittedAt: "25/11/2026 10:48 AM",
    evaluationStatus: "Evaluated",
    executionStatus: "Compilation Error",
    publicationStatus: "Published",
    score: 0,
    totalMarks: 20,
    executionTime: "--",
    memoryUsed: "--",
    sourceCode: `n = int(input())

if n % 2 == 0
    print("Even")
else:
    print("Odd")`,
    testCases: [
      {
        id: "TC007",
        name: "Even number",
        input: "10",
        expectedOutput: "Even",
        actualOutput: "SyntaxError: expected ':'",
        status: "Failed",
      },
      {
        id: "TC008",
        name: "Odd number",
        input: "7",
        expectedOutput: "Odd",
        actualOutput: "--",
        status: "Not Executed",
      },
    ],
  },
  {
    id: "SUB004",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assessmentId: "ASM004",
    assessmentTitle: "Python Searching and Sorting",
    questionTitle: "Binary Search",
    language: "Python",
    submittedAt: "28/11/2026 03:10 PM",
    evaluationStatus: "Pending",
    executionStatus: "Pending",
    publicationStatus: "Not Published",
    score: null,
    totalMarks: 20,
    executionTime: "--",
    memoryUsed: "--",
    sourceCode: `def binary_search(arr, target):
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

n = int(input())
arr = list(map(int, input().split()))
target = int(input())
print(binary_search(arr, target))`,
    testCases: [],
  },
];

// ================= MAIN COMPONENT =================

const FacultySubmissions = () => {

  const navigate = useNavigate();

  // ================= STATES =================

  const [submissions] = useState(initialSubmissions);

  const [search, setSearch] = useState("");

  const [assessmentFilter, setAssessmentFilter] =
    useState("All");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [evaluationFilter, setEvaluationFilter] =
    useState("All");

  const [executionFilter, setExecutionFilter] =
    useState("All");

  const [activeTab, setActiveTab] =
    useState("All");

  const [selectedSubmission, setSelectedSubmission] =
    useState(null);

  const [modalTab, setModalTab] =
    useState("Overview");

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

  const getPassedTestCases = (submission) =>
    submission.testCases.filter(
      (item) => item.status === "Passed"
    ).length;

  const getFailedTestCases = (submission) =>
    submission.testCases.filter(
      (item) => item.status === "Failed"
    ).length;

  const getScorePercentage = (submission) => {

    if (
      submission.score === null ||
      submission.totalMarks <= 0
    ) {
      return null;
    }

    return Math.round(
      (submission.score / submission.totalMarks) * 100
    );
  };

  const getStatusStyle = (status) => {

    switch (status) {

      case "Accepted":
      case "Evaluated":
      case "Passed":
      case "Published":
        return "bg-green-50 text-green-700";

      case "Wrong Answer":
      case "Compilation Error":
      case "Runtime Error":
      case "Failed":
        return "bg-red-50 text-red-600";

      case "Pending":
      case "Not Published":
      case "Time Limit Exceeded":
        return "bg-amber-50 text-amber-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // ================= STATISTICS =================

  const totalSubmissions = submissions.length;

  const evaluatedCount = submissions.filter(
    (item) => item.evaluationStatus === "Evaluated"
  ).length;

  const pendingCount = submissions.filter(
    (item) => item.evaluationStatus === "Pending"
  ).length;

  const acceptedCount = submissions.filter(
    (item) => item.executionStatus === "Accepted"
  ).length;

  const unsuccessfulCount = submissions.filter(
    (item) =>
      item.evaluationStatus === "Evaluated" &&
      item.executionStatus !== "Accepted"
  ).length;

  const uniqueStudents = new Set(
    submissions.map((item) => item.rollNumber)
  ).size;

  const stats = [
    {
      title: "Total Submissions",
      value: totalSubmissions,
      icon: FiFileText,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Evaluated",
      value: evaluatedCount,
      icon: FiClipboard,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Accepted",
      value: acceptedCount,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Unsuccessful",
      value: unsuccessfulCount,
      icon: FiXCircle,
      color: "text-red-500",
      background: "bg-red-50",
    },
    {
      title: "Pending Evaluation",
      value: pendingCount,
      icon: FiClock,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
  ];

  // ================= ASSESSMENT OPTIONS =================

  const assessmentOptions = [
    ...new Map(
      submissions.map((item) => [
        item.assessmentId,
        {
          id: item.assessmentId,
          title: item.assessmentTitle,
        },
      ])
    ).values(),
  ];

  // ================= OPEN DETAILS MODAL =================

  const openDetailsModal = (submission) => {

    setSelectedSubmission(submission);

    setModalTab("Overview");
  };

  // ================= CLOSE DETAILS MODAL =================

  const closeDetailsModal = () => {

    setSelectedSubmission(null);

    setModalTab("Overview");
  };

  // ================= COPY SOURCE CODE =================

  const handleCopyCode = async (sourceCode) => {

    try {

      await navigator.clipboard.writeText(sourceCode);

      toast.success(
        "Source code copied successfully."
      );

    } catch {

      toast.error(
        "Unable to copy source code."
      );
    }
  };

  // ================= DOWNLOAD SOURCE CODE =================

  const downloadSourceCode = (submission) => {

    const extensions = {
      Python: ".py",
      Java: ".java",
      C: ".c",
    };

    const extension =
      extensions[submission.language] || ".txt";

    const fileName =
      `${submission.rollNumber}_${submission.id}${extension}`;

    const blob = new Blob(
      [submission.sourceCode],
      { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success("Source code download initiated.");
  };

  // ================= GO TO CODE EVALUATION =================

  const openCodeEvaluation = (submissionId = null) => {

    navigate("/faculty/code-evaluation", {
      state: {
        submissionId,
      },
    });
  };

  // ================= FILTER SUBMISSIONS =================

  const filteredSubmissions = submissions.filter(
    (item) => {

      const searchValue =
        search.trim().toLowerCase();

      const matchesSearch =
        item.studentName.toLowerCase().includes(searchValue) ||
        item.rollNumber.toLowerCase().includes(searchValue) ||
        item.assessmentTitle.toLowerCase().includes(searchValue) ||
        item.questionTitle.toLowerCase().includes(searchValue) ||
        item.id.toLowerCase().includes(searchValue);

      const matchesAssessment =
        assessmentFilter === "All" ||
        item.assessmentId === assessmentFilter;

      const matchesLanguage =
        languageFilter === "All" ||
        item.language === languageFilter;

      const matchesEvaluation =
        evaluationFilter === "All" ||
        item.evaluationStatus === evaluationFilter;

      const matchesExecution =
        executionFilter === "All" ||
        item.executionStatus === executionFilter;

      let matchesTab = true;

      if (activeTab === "Pending") {

        matchesTab =
          item.evaluationStatus === "Pending";

      } else if (activeTab === "Evaluated") {

        matchesTab =
          item.evaluationStatus === "Evaluated";

      } else if (activeTab === "Accepted") {

        matchesTab =
          item.executionStatus === "Accepted";

      } else if (activeTab === "Unsuccessful") {

        matchesTab =
          item.evaluationStatus === "Evaluated" &&
          item.executionStatus !== "Accepted";
      }

      return (
        matchesSearch &&
        matchesAssessment &&
        matchesLanguage &&
        matchesEvaluation &&
        matchesExecution &&
        matchesTab
      );
    }
  );

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");

    setAssessmentFilter("All");

    setLanguageFilter("All");

    setEvaluationFilter("All");

    setExecutionFilter("All");

    setActiveTab("All");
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
          Student Submissions
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Student Submissions
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor student coding submissions and evaluation results.
          </p>

        </div>

        <button
          type="button"
          onClick={() => openCodeEvaluation()}
          className={primaryButton}
        >

          <FiTerminal size={18} />

          Code Evaluation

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
                    flex h-11 w-11 shrink-0 items-center
                    justify-center rounded-xl
                    ${item.color} ${item.background}
                  `}
                >
                  <Icon size={21} />
                </div>

              </div>

            </div>

          );

        })}

      </div>

      {/* ================= SUBMISSION INFORMATION ================= */}

      <div
        className="
          mb-7 flex items-start gap-3 rounded-xl
          border border-[#EACDBB] bg-[#FFF8F3] p-4
        "
      >

        <FiInfo
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#AD4719]">
            Student Submission Management
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            View submitted coding solutions, inspect source code
            and monitor test case execution results. Pending
            submissions can be processed through the Code
            Evaluation module.
          </p>

        </div>

      </div>

      {/* ================= SUBMISSION OVERVIEW ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 lg:grid-cols-2">

        {/* Evaluation Progress */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Evaluation Progress
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Overall submission evaluation status.
          </p>

          <div className="mt-6 flex items-center justify-between">

            <span className="text-sm text-gray-500">
              Evaluated Submissions
            </span>

            <span className="text-sm font-bold text-[#AD4719]">

              {totalSubmissions > 0
                ? Math.round(
                    (evaluatedCount / totalSubmissions) * 100
                  )
                : 0}%

            </span>

          </div>

          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#F1DFD3]">

            <div
              className="
                h-full rounded-full bg-[#AD4719]
                transition-all duration-300
              "
              style={{
                width: `${
                  totalSubmissions > 0
                    ? (evaluatedCount / totalSubmissions) * 100
                    : 0
                }%`,
              }}
            />

          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">

            <div className="rounded-lg border border-gray-200 p-4">

              <p className="text-xs text-gray-500">
                Evaluated
              </p>

              <h3 className="mt-2 text-xl font-bold text-green-600">
                {evaluatedCount}
              </h3>

            </div>

            <div className="rounded-lg border border-gray-200 p-4">

              <p className="text-xs text-gray-500">
                Awaiting Evaluation
              </p>

              <h3 className="mt-2 text-xl font-bold text-amber-600">
                {pendingCount}
              </h3>

            </div>

          </div>

        </section>

        {/* Execution Summary */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Execution Summary
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Coding submission outcomes.
          </p>

          <div className="mt-5 space-y-4">

            {[
              {
                label: "Accepted",
                value: acceptedCount,
                color: "bg-green-500",
              },
              {
                label: "Wrong Answer",
                value: submissions.filter(
                  (item) =>
                    item.executionStatus === "Wrong Answer"
                ).length,
                color: "bg-red-400",
              },
              {
                label: "Compilation Error",
                value: submissions.filter(
                  (item) =>
                    item.executionStatus === "Compilation Error"
                ).length,
                color: "bg-orange-500",
              },
              {
                label: "Pending",
                value: pendingCount,
                color: "bg-amber-400",
              },
            ].map((item) => (

              <div key={item.label}>

                <div className="mb-2 flex justify-between text-xs">

                  <span className="text-gray-600">
                    {item.label}
                  </span>

                  <span className="font-semibold text-gray-800">
                    {item.value}
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${
                        totalSubmissions > 0
                          ? (item.value / totalSubmissions) * 100
                          : 0
                      }%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">

            <FiUsers size={16} className="text-[#AD4719]" />

            {uniqueStudents} unique students submitted solutions.

          </div>

        </section>

      </div>

      {/* ================= SUBMISSIONS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            All Student Submissions
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Search, filter and review submitted coding solutions.
          </p>

          {/* ================= TABS ================= */}

          <div className="mt-5 flex gap-2 overflow-x-auto codedex-sidebar-scroll">

            {[
              {
                label: "All",
                count: totalSubmissions,
              },
              {
                label: "Pending",
                count: pendingCount,
              },
              {
                label: "Evaluated",
                count: evaluatedCount,
              },
              {
                label: "Accepted",
                count: acceptedCount,
              },
              {
                label: "Unsuccessful",
                count: unsuccessfulCount,
              },
            ].map((tab) => (

              <button
                key={tab.label}
                type="button"
                onClick={() => {

                  setActiveTab(tab.label);

                  setEvaluationFilter("All");

                  setExecutionFilter("All");

                }}
                className={`
                  flex shrink-0 cursor-pointer items-center
                  gap-2 rounded-lg border px-4 py-2.5
                  text-xs font-semibold transition-all
                  ${
                    activeTab === tab.label
                      ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                      : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                  }
                `}
              >

                {tab.label}

                <span
                  className={`
                    rounded-md px-2 py-0.5 text-[10px]
                    ${
                      activeTab === tab.label
                        ? "bg-[#AD4719] text-white"
                        : "bg-gray-100 text-gray-600"
                    }
                  `}
                >
                  {tab.count}
                </span>

              </button>

            ))}

          </div>

          {/* ================= SEARCH ================= */}

          <div className="relative mt-5">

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
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search student, roll number, assessment or question..."
              aria-label="Search submissions"
              className={`${inputStyle} pl-10`}
            />

          </div>

          {/* ================= FILTERS ================= */}

          <div className="mt-3 flex flex-wrap items-center gap-3">

            <select
              value={assessmentFilter}
              onChange={(e) =>
                setAssessmentFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by assessment"
            >

              <option value="All">
                All Assessments
              </option>

              {assessmentOptions.map((item) => (

                <option key={item.id} value={item.id}>
                  {item.title}
                </option>

              ))}

            </select>

            <select
              value={languageFilter}
              onChange={(e) =>
                setLanguageFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by language"
            >

              <option value="All">All Languages</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="C">C</option>

            </select>

            <select
              value={evaluationFilter}
              onChange={(e) =>
                setEvaluationFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by evaluation status"
            >

              <option value="All">All Evaluations</option>
              <option value="Pending">Pending</option>
              <option value="Evaluated">Evaluated</option>

            </select>

            <select
              value={executionFilter}
              onChange={(e) =>
                setExecutionFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by execution status"
            >

              <option value="All">All Execution Results</option>
              <option value="Accepted">Accepted</option>
              <option value="Wrong Answer">Wrong Answer</option>
              <option value="Compilation Error">Compilation Error</option>
              <option value="Runtime Error">Runtime Error</option>
              <option value="Time Limit Exceeded">Time Limit Exceeded</option>
              <option value="Pending">Pending</option>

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
                  "Assessment / Question",
                  "Language",
                  "Submitted At",
                  "Execution",
                  "Score",
                  "Evaluation",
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

                    {/* Student */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-10 w-10 shrink-0 items-center
                            justify-center rounded-xl
                            bg-[#FFF3EB] text-sm font-bold
                            text-[#AD4719]
                          "
                        >
                          {item.studentName.charAt(0)}
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.studentName}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {item.rollNumber}
                          </p>

                          <p className="mt-1 text-[10px] text-gray-400">

                            {item.department} · Year{" "}
                            {item.year} - {item.section}

                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Assessment */}

                    <td className="px-5 py-4">

                      <p className="max-w-[230px] truncate font-medium text-gray-800" title={item.assessmentTitle}>
                        {item.assessmentTitle}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.questionTitle}
                      </p>

                      <p className="mt-1 text-[10px] text-gray-400">
                        {item.id}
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

                    {/* Submission Date */}

                    <td className="px-5 py-4 text-xs text-gray-600">
                      {item.submittedAt}
                    </td>

                    {/* Execution Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${getStatusStyle(item.executionStatus)}
                        `}
                      >
                        {item.executionStatus}
                      </span>

                    </td>

                    {/* Score */}

                    <td className="px-5 py-4">

                      {item.score === null ? (

                        <span className="text-xs text-gray-400">
                          Not Evaluated
                        </span>

                      ) : (

                        <div>

                          <p className="text-sm font-semibold text-gray-800">
                            {item.score}/{item.totalMarks}
                          </p>

                          <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-gray-100">

                            <div
                              className="h-full rounded-full bg-[#AD4719]"
                              style={{
                                width: `${getScorePercentage(item)}%`,
                              }}
                            />

                          </div>

                        </div>

                      )}

                    </td>

                    {/* Evaluation Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${getStatusStyle(item.evaluationStatus)}
                        `}
                      >
                        {item.evaluationStatus}
                      </span>

                    </td>

                    {/* Actions */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            openDetailsModal(item)
                          }
                          title="View Submission"
                          aria-label={`View submission ${item.id}`}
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
                          onClick={() =>
                            downloadSourceCode(item)
                          }
                          title="Download Source Code"
                          aria-label={`Download source code ${item.id}`}
                          className={`
                            ${actionButton}
                            text-[#AD4719] hover:bg-[#FFF3EB]
                            hover:border-[#EACDBB]
                          `}
                        >
                          <FiDownload size={16} />
                        </button>

                        {item.evaluationStatus === "Pending" && (

                          <button
                            type="button"
                            onClick={() =>
                              openCodeEvaluation(item.id)
                            }
                            title="Evaluate Submission"
                            aria-label={`Evaluate submission ${item.id}`}
                            className={`
                              ${actionButton}
                              text-green-600 hover:bg-green-50
                              hover:border-green-200
                            `}
                          >
                            <FiTerminal size={16} />
                          </button>

                        )}

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan={9} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16 items-center
                          justify-center rounded-2xl
                          bg-[#FFF3EB] text-[#AD4719]
                        "
                      >
                        <FiFileText size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Submissions Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        No student submissions match your selected filters.
                      </p>

                      <button
                        type="button"
                        onClick={clearFilters}
                        className="
                          mt-4 cursor-pointer text-sm
                          font-semibold text-[#AD4719]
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
            {submissions.length} student submissions

          </p>

        </div>

      </section>

      {/* ================= SUBMISSION DETAILS MODAL ================= */}

      {selectedSubmission && (

        <div
          className={modalOverlay}
          onClick={closeDetailsModal}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="submission-details-title"
            className="
              w-full max-w-[950px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="submission-details-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Submission Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedSubmission.id} ·{" "}
                  {selectedSubmission.studentName}
                </p>

              </div>

              <button
                type="button"
                onClick={closeDetailsModal}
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

            <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-6">

              {[
                {
                  label: "Overview",
                  icon: FiClipboard,
                },
                {
                  label: "Source Code",
                  icon: FiCode,
                },
                {
                  label: "Test Cases",
                  icon: FiTerminal,
                },
                {
                  label: "Execution Details",
                  icon: FiCpu,
                },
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

            {/* ================= MODAL BODY ================= */}

            <div className="space-y-6 p-6">

              {/* ================= OVERVIEW TAB ================= */}

              {modalTab === "Overview" && (

                <>

                  {/* Student Details */}

                  <div
                    className="
                      flex flex-wrap items-center gap-4
                      rounded-xl border border-[#EACDBB]
                      bg-[#FFF8F3] p-5
                    "
                  >

                    <div
                      className="
                        flex h-16 w-16 shrink-0 items-center
                        justify-center rounded-xl
                        bg-[#AD4719] text-2xl font-bold text-white
                      "
                    >
                      {selectedSubmission.studentName.charAt(0)}
                    </div>

                    <div className="flex-1">

                      <h3 className="text-lg font-bold text-gray-800">
                        {selectedSubmission.studentName}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {selectedSubmission.rollNumber}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">

                        {selectedSubmission.department} · Year{" "}
                        {selectedSubmission.year} · Section{" "}
                        {selectedSubmission.section}

                      </p>

                    </div>

                    <span
                      className={`
                        rounded-full px-4 py-2
                        text-xs font-semibold
                        ${getStatusStyle(
                          selectedSubmission.executionStatus
                        )}
                      `}
                    >
                      {selectedSubmission.executionStatus}
                    </span>

                  </div>

                  {/* Assessment Information */}

                  <section>

                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Assessment Information
                    </h3>

                    <div className="rounded-xl border border-gray-200 p-5">

                      <h3 className="font-semibold text-gray-800">
                        {selectedSubmission.assessmentTitle}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {selectedSubmission.assessmentId}
                      </p>

                      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {[
                          {
                            label: "Question Title",
                            value: selectedSubmission.questionTitle,
                          },
                          {
                            label: "Programming Language",
                            value: selectedSubmission.language,
                          },
                          {
                            label: "Submitted At",
                            value: selectedSubmission.submittedAt,
                          },
                          {
                            label: "Evaluation Status",
                            value: selectedSubmission.evaluationStatus,
                          },
                          {
                            label: "Publication Status",
                            value: selectedSubmission.publicationStatus,
                          },
                          {
                            label: "Submission ID",
                            value: selectedSubmission.id,
                          },
                        ].map((item) => (

                          <div
                            key={item.label}
                            className="rounded-lg bg-gray-50 p-4"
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

                    </div>

                  </section>

                  {/* Score Summary */}

                  <section>

                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Evaluation Summary
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                      <div className="rounded-xl border border-gray-200 p-5">

                        <p className="text-xs text-gray-500">
                          Obtained Marks
                        </p>

                        <h3 className="mt-3 text-2xl font-bold text-[#AD4719]">

                          {selectedSubmission.score === null
                            ? "--"
                            : `${selectedSubmission.score}/${selectedSubmission.totalMarks}`}

                        </h3>

                      </div>

                      <div className="rounded-xl border border-gray-200 p-5">

                        <p className="text-xs text-gray-500">
                          Passed Test Cases
                        </p>

                        <h3 className="mt-3 text-2xl font-bold text-green-600">

                          {selectedSubmission.evaluationStatus === "Pending"
                            ? "--"
                            : `${getPassedTestCases(selectedSubmission)}/${selectedSubmission.testCases.length}`}

                        </h3>

                      </div>

                      <div className="rounded-xl border border-gray-200 p-5">

                        <p className="text-xs text-gray-500">
                          Failed Test Cases
                        </p>

                        <h3 className="mt-3 text-2xl font-bold text-red-500">

                          {selectedSubmission.evaluationStatus === "Pending"
                            ? "--"
                            : getFailedTestCases(selectedSubmission)}

                        </h3>

                      </div>

                    </div>

                    {selectedSubmission.score !== null && (

                      <div
                        className="
                          mt-4 rounded-xl border border-[#EACDBB]
                          bg-[#FFF8F3] p-5
                        "
                      >

                        <div className="mb-3 flex justify-between text-sm">

                          <span className="font-medium text-gray-600">
                            Score Percentage
                          </span>

                          <span className="font-bold text-[#AD4719]">
                            {getScorePercentage(selectedSubmission)}%
                          </span>

                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-[#F1DFD3]">

                          <div
                            className="h-full rounded-full bg-[#AD4719]"
                            style={{
                              width: `${getScorePercentage(selectedSubmission)}%`,
                            }}
                          />

                        </div>

                      </div>

                    )}

                  </section>

                </>

              )}

              {/* ================= SOURCE CODE TAB ================= */}

              {modalTab === "Source Code" && (

                <section>

                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        Submitted Source Code
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Read-only student coding solution.
                      </p>

                    </div>

                    <div className="flex flex-wrap items-center gap-2">

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCode(
                            selectedSubmission.sourceCode
                          )
                        }
                        className={secondaryButton}
                      >

                        <FiCopy size={15} />

                        Copy Code

                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          downloadSourceCode(selectedSubmission)
                        }
                        className={secondaryButton}
                      >

                        <FiDownload size={15} />

                        Download

                      </button>

                    </div>

                  </div>

                  {/* Code Viewer */}

                  <div className="overflow-hidden rounded-xl border border-gray-200">

                    <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-3">

                      <span className="flex items-center gap-2 text-xs font-semibold text-[#AD4719]">

                        <FiCode size={16} />

                        {selectedSubmission.language}

                      </span>

                      <span className="text-xs text-gray-500">

                        {selectedSubmission.sourceCode.split("\n").length} Lines

                      </span>

                    </div>

                    <div className="max-h-[450px] overflow-auto hide-scrollbar bg-[#FAFAFA]">

                      <div className="min-w-max py-4">

                        {selectedSubmission.sourceCode
                          .split("\n")
                          .map((line, index) => (

                            <div
                              key={index}
                              className="flex font-mono text-[13px] leading-7"
                            >

                              <span className="w-12 shrink-0 select-none border-r border-gray-200 pr-3 text-right text-gray-400">
                                {index + 1}
                              </span>

                              <pre className="px-4 text-gray-800">
                                {line || " "}
                              </pre>

                            </div>

                          ))}

                      </div>

                    </div>

                  </div>

                </section>

              )}

              {/* ================= TEST CASES TAB ================= */}

              {modalTab === "Test Cases" && (

                <section>

                  <div className="mb-5">

                    <h3 className="text-sm font-semibold text-gray-800">
                      Test Case Results
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Compare expected and actual program outputs.
                    </p>

                  </div>

                  {selectedSubmission.testCases.length > 0 ? (

                    <div className="space-y-4">

                      {selectedSubmission.testCases.map((testCase, index) => (

                        <div
                          key={testCase.id}
                          className="overflow-hidden rounded-xl border border-gray-200"
                        >

                          {/* Test Case Header */}

                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 p-4">

                            <div className="flex items-center gap-3">

                              <div
                                className="
                                  flex h-9 w-9 items-center
                                  justify-center rounded-lg
                                  bg-[#FFF3EB] text-xs font-bold
                                  text-[#AD4719]
                                "
                              >
                                {index + 1}
                              </div>

                              <div>

                                <h3 className="text-sm font-semibold text-gray-800">
                                  {testCase.name}
                                </h3>

                                <p className="mt-1 text-xs text-gray-400">
                                  {testCase.id}
                                </p>

                              </div>

                            </div>

                            <span
                              className={`
                                rounded-full px-3 py-1.5
                                text-xs font-medium
                                ${getStatusStyle(testCase.status)}
                              `}
                            >
                              {testCase.status}
                            </span>

                          </div>

                          {/* Test Case Body */}

                          <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">

                            <div>

                              <p className="mb-2 text-xs font-semibold text-gray-600">
                                Input
                              </p>

                              <pre className="min-h-[75px] whitespace-pre-wrap break-all rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
                                {testCase.input}
                              </pre>

                            </div>

                            <div>

                              <p className="mb-2 text-xs font-semibold text-gray-600">
                                Expected Output
                              </p>

                              <pre className="min-h-[75px] whitespace-pre-wrap break-all rounded-lg border border-green-100 bg-green-50 p-3 text-xs text-green-700">
                                {testCase.expectedOutput}
                              </pre>

                            </div>

                            <div>

                              <p className="mb-2 text-xs font-semibold text-gray-600">
                                Actual Output
                              </p>

                              <pre
                                className={`
                                  min-h-[75px] whitespace-pre-wrap
                                  break-all rounded-lg border p-3 text-xs
                                  ${
                                    testCase.status === "Passed"
                                      ? "border-green-100 bg-green-50 text-green-700"
                                      : testCase.status === "Failed"
                                        ? "border-red-100 bg-red-50 text-red-600"
                                        : "border-gray-200 bg-gray-50 text-gray-500"
                                  }
                                `}
                              >
                                {testCase.actualOutput}
                              </pre>

                            </div>

                          </div>

                        </div>

                      ))}

                    </div>

                  ) : (

                    <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">

                      <FiClock
                        size={32}
                        className="mx-auto mb-4 text-amber-500"
                      />

                      <h3 className="text-sm font-semibold text-gray-800">
                        Awaiting Evaluation
                      </h3>

                      <p className="mt-2 text-xs text-gray-500">
                        Test case results will be available after code evaluation.
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          openCodeEvaluation(selectedSubmission.id)
                        }
                        className="mx-auto mt-5 flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#AD4719] hover:underline"
                      >

                        Go to Code Evaluation

                        <FiArrowRight size={16} />

                      </button>

                    </div>

                  )}

                </section>

              )}

              {/* ================= EXECUTION DETAILS TAB ================= */}

              {modalTab === "Execution Details" && (

                <section>

                  <h3 className="mb-4 text-sm font-semibold text-gray-800">
                    Program Execution Information
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    {[
                      {
                        label: "Programming Language",
                        value: selectedSubmission.language,
                        icon: FiCode,
                      },
                      {
                        label: "Execution Status",
                        value: selectedSubmission.executionStatus,
                        icon: FiTerminal,
                      },
                      {
                        label: "Execution Time",
                        value: selectedSubmission.executionTime,
                        icon: FiClock,
                      },
                      {
                        label: "Memory Usage",
                        value: selectedSubmission.memoryUsed,
                        icon: FiCpu,
                      },
                    ].map((item) => {

                      const Icon = item.icon;

                      return (

                        <div
                          key={item.label}
                          className="rounded-xl border border-gray-200 p-5"
                        >

                          <div className="flex items-center gap-2">

                            <Icon
                              size={17}
                              className="text-[#AD4719]"
                            />

                            <p className="text-xs text-gray-500">
                              {item.label}
                            </p>

                          </div>

                          <h3 className="mt-4 text-base font-bold text-gray-800">
                            {item.value}
                          </h3>

                        </div>

                      );

                    })}

                  </div>

                  {/* Execution Result Message */}

                  <div
                    className={`
                      mt-5 flex items-start gap-3
                      rounded-xl border p-4
                      ${
                        selectedSubmission.executionStatus === "Accepted"
                          ? "border-green-200 bg-green-50"
                          : selectedSubmission.executionStatus === "Pending"
                            ? "border-amber-200 bg-amber-50"
                            : "border-red-200 bg-red-50"
                      }
                    `}
                  >

                    {selectedSubmission.executionStatus === "Accepted" ? (

                      <FiCheckCircle
                        size={22}
                        className="shrink-0 text-green-600"
                      />

                    ) : (

                      <FiAlertCircle
                        size={22}
                        className={`shrink-0 ${
                          selectedSubmission.executionStatus === "Pending"
                            ? "text-amber-600"
                            : "text-red-600"
                        }`}
                      />

                    )}

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        {selectedSubmission.executionStatus}
                      </h3>

                      <p className="mt-1 text-xs leading-6 text-gray-600">

                        {selectedSubmission.executionStatus === "Accepted"
                          ? "The submitted program successfully passed all configured test cases."
                          : selectedSubmission.executionStatus === "Wrong Answer"
                            ? "The submitted program produced incorrect output for one or more test cases."
                            : selectedSubmission.executionStatus === "Compilation Error"
                              ? "The submitted program contains syntax or compilation errors."
                              : selectedSubmission.executionStatus === "Pending"
                                ? "The submitted program has not been evaluated yet."
                                : "The program did not complete execution successfully."}

                      </p>

                    </div>

                  </div>

                </section>

              )}

              {/* ================= MODAL FOOTER ================= */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeDetailsModal}
                  className={secondaryButton}
                >
                  Close
                </button>

                {selectedSubmission.evaluationStatus === "Pending" && (

                  <button
                    type="button"
                    onClick={() =>
                      openCodeEvaluation(selectedSubmission.id)
                    }
                    className={primaryButton}
                  >

                    <FiTerminal size={17} />

                    Evaluate Submission

                  </button>

                )}

              </div>

            </div>

          </div>

        </div>

      )}

    </div>

  );
};

export default FacultySubmissions;
