
import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiTerminal,
  FiCode,
  FiPlay,
  FiRefreshCw,
  FiSearch,
  FiEye,
  FiX,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiChevronRight,
  FiClipboard,
  FiCpu,
  FiInfo,
  FiAlertTriangle,
  FiArrowRight,
  FiLock,
  FiCopy,
} from "react-icons/fi";

// ================= DUMMY SUBMISSIONS =================

const initialSubmissions = [
  {
    id: "SUB001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    assessmentId: "ASM001",
    assessmentTitle: "Python Fundamentals Assessment",
    questionTitle: "Array Sum",
    language: "Python",
    submittedAt: "25/11/2026 10:35 AM",
    evaluationStatus: "Evaluated",
    executionStatus: "Accepted",
    publicationStatus: "Published",
    totalMarks: 20,
    score: 20,
    executionTime: "0.02 sec",
    memoryUsed: "8.4 MB",
    evaluatedAt: "25/11/2026 11:05 AM",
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
        marks: 10,
        status: "Passed",
      },
      {
        id: "TC002",
        name: "Negative numbers",
        input: "3\n-1 -2 -3",
        expectedOutput: "-6",
        actualOutput: "-6",
        marks: 5,
        status: "Passed",
      },
      {
        id: "TC003",
        name: "Single element",
        input: "1\n10",
        expectedOutput: "10",
        actualOutput: "10",
        marks: 5,
        status: "Passed",
      },
    ],
  },
  {
    id: "SUB002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    assessmentId: "ASM004",
    assessmentTitle: "Python Searching and Sorting",
    questionTitle: "Linear Search",
    language: "Python",
    submittedAt: "28/11/2026 02:35 PM",
    evaluationStatus: "Evaluated",
    executionStatus: "Wrong Answer",
    publicationStatus: "Not Published",
    totalMarks: 20,
    score: 10,
    executionTime: "0.03 sec",
    memoryUsed: "8.7 MB",
    evaluatedAt: "28/11/2026 03:40 PM",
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
        marks: 10,
        status: "Passed",
      },
      {
        id: "TC005",
        name: "Target not found",
        input: "3\n10 20 30\n50",
        expectedOutput: "-1",
        actualOutput: "0",
        marks: 5,
        status: "Failed",
      },
      {
        id: "TC006",
        name: "Missing target",
        input: "1\n10\n20",
        expectedOutput: "-1",
        actualOutput: "0",
        marks: 5,
        status: "Failed",
      },
    ],
  },
  {
    id: "SUB003",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    assessmentId: "ASM001",
    assessmentTitle: "Python Fundamentals Assessment",
    questionTitle: "Even or Odd Number",
    language: "Python",
    submittedAt: "25/11/2026 10:48 AM",
    evaluationStatus: "Evaluated",
    executionStatus: "Compilation Error",
    publicationStatus: "Published",
    totalMarks: 20,
    score: 0,
    executionTime: "--",
    memoryUsed: "--",
    evaluatedAt: "25/11/2026 11:05 AM",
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
        marks: 10,
        status: "Failed",
      },
      {
        id: "TC008",
        name: "Odd number",
        input: "7",
        expectedOutput: "Odd",
        actualOutput: "--",
        marks: 10,
        status: "Not Executed",
      },
    ],
  },
  {
    id: "SUB004",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    assessmentId: "ASM004",
    assessmentTitle: "Python Searching and Sorting",
    questionTitle: "Binary Search",
    language: "Python",
    submittedAt: "28/11/2026 03:10 PM",
    evaluationStatus: "Pending",
    executionStatus: "Pending",
    publicationStatus: "Not Published",
    totalMarks: 20,
    score: null,
    executionTime: "--",
    memoryUsed: "--",
    evaluatedAt: null,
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

// ================= SIMULATED EVALUATION DATA =================

const simulationResults = {
  SUB004: {
    executionStatus: "Accepted",
    executionTime: "0.03 sec",
    memoryUsed: "8.6 MB",
    testCases: [
      {
        id: "TC001",
        name: "Basic search",
        input: "5\n1 3 5 7 9\n5",
        expectedOutput: "2",
        actualOutput: "2",
        marks: 5,
        status: "Passed",
      },
      {
        id: "TC002",
        name: "Target not found",
        input: "4\n2 4 6 8\n10",
        expectedOutput: "-1",
        actualOutput: "-1",
        marks: 5,
        status: "Passed",
      },
      {
        id: "TC003",
        name: "Single element",
        input: "1\n15\n15",
        expectedOutput: "0",
        actualOutput: "0",
        marks: 5,
        status: "Passed",
      },
      {
        id: "TC004",
        name: "Negative numbers",
        input: "5\n-10 -5 0 5 10\n-5",
        expectedOutput: "1",
        actualOutput: "1",
        marks: 5,
        status: "Passed",
      },
    ],
  },
};

// ================= HELPER FUNCTIONS =================

const getPassedCount = (submission) =>
  submission.testCases.filter(
    (item) => item.status === "Passed"
  ).length;

const getFailedCount = (submission) =>
  submission.testCases.filter(
    (item) => item.status === "Failed"
  ).length;

const getScorePercentage = (submission) => {

  if (
    submission.score === null ||
    submission.totalMarks <= 0
  ) {
    return 0;
  }

  return Math.round(
    (submission.score / submission.totalMarks) * 100
  );
};

const getStatusStyle = (status) => {

  switch (status) {

    case "Evaluated":
    case "Accepted":
    case "Passed":
    case "Published":
      return "bg-green-50 text-green-700";

    case "Wrong Answer":
    case "Compilation Error":
    case "Runtime Error":
    case "Failed":
      return "bg-red-50 text-red-600";

    case "Pending":
    case "Time Limit Exceeded":
    case "Not Published":
      return "bg-amber-50 text-amber-700";

    case "Evaluating":
      return "bg-blue-50 text-blue-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

// ================= MAIN COMPONENT =================

const CodeEvaluation = () => {

  const navigate = useNavigate();

  const location = useLocation();

  // ================= STATES =================

  const [submissions, setSubmissions] =
    useState(initialSubmissions);

  const [search, setSearch] =
    useState("");

  const [assessmentFilter, setAssessmentFilter] =
    useState("All");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [activeTab, setActiveTab] =
    useState("All");

  const [selectedSubmissionId, setSelectedSubmissionId] =
    useState(null);

  const [modalTab, setModalTab] =
    useState("Overview");

  const [evaluationQueue, setEvaluationQueue] =
    useState(null);

  const [isEvaluating, setIsEvaluating] =
    useState(false);

  const [evaluatingIds, setEvaluatingIds] =
    useState([]);

  const [evaluationProgress, setEvaluationProgress] =
    useState(0);

  const [evaluationMessage, setEvaluationMessage] =
    useState("");

  const timerRef = useRef(null);

  const runningRef = useRef(false);

  // ================= CLEANUP =================

  useEffect(() => {

    return () => {

      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      runningRef.current = false;
    };

  }, []);

  // ================= NAVIGATION FROM SUBMISSIONS =================

  useEffect(() => {

    const submissionId =
      location.state?.submissionId;

    if (
      submissionId &&
      initialSubmissions.some(
        (item) => item.id === submissionId
      )
    ) {

      setSelectedSubmissionId(submissionId);

      setModalTab("Overview");
    }

  }, [location.state]);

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
    disabled:cursor-not-allowed disabled:opacity-50
  `;

  const secondaryButton = `
    flex cursor-pointer items-center justify-center
    gap-2 rounded-lg border border-gray-200
    bg-white px-4 py-2.5 text-sm font-medium
    text-gray-600 transition-all hover:bg-gray-50
    disabled:cursor-not-allowed disabled:opacity-50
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

  // ================= DERIVED DATA =================

  const selectedSubmission = submissions.find(
    (item) => item.id === selectedSubmissionId
  );

  const pendingSubmissions = submissions.filter(
    (item) => item.evaluationStatus === "Pending"
  );

  const evaluatedSubmissions = submissions.filter(
    (item) => item.evaluationStatus === "Evaluated"
  );

  const acceptedSubmissions = submissions.filter(
    (item) => item.executionStatus === "Accepted"
  );

  const unsuccessfulSubmissions = submissions.filter(
    (item) =>
      item.evaluationStatus === "Evaluated" &&
      item.executionStatus !== "Accepted"
  );

  const overallProgress =
    submissions.length > 0
      ? Math.round(
          (evaluatedSubmissions.length /
            submissions.length) * 100
        )
      : 0;

  const totalObtainedMarks =
    evaluatedSubmissions.reduce(
      (sum, item) => sum + (item.score ?? 0),
      0
    );

  const totalAvailableMarks =
    evaluatedSubmissions.reduce(
      (sum, item) => sum + item.totalMarks,
      0
    );

  const overallScore =
    totalAvailableMarks > 0
      ? Math.round(
          (totalObtainedMarks /
            totalAvailableMarks) * 100
        )
      : 0;

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Total Submissions",
      value: submissions.length,
      icon: FiClipboard,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Pending Evaluation",
      value: pendingSubmissions.length,
      icon: FiClock,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Evaluated",
      value: evaluatedSubmissions.length,
      icon: FiTerminal,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Accepted",
      value: acceptedSubmissions.length,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Unsuccessful",
      value: unsuccessfulSubmissions.length,
      icon: FiXCircle,
      color: "text-red-500",
      background: "bg-red-50",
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

  // ================= DETAILS MODAL =================

  const openDetailsModal = (submission) => {

    setSelectedSubmissionId(submission.id);

    setModalTab("Overview");
  };

  const closeDetailsModal = () => {

    setSelectedSubmissionId(null);

    setModalTab("Overview");
  };

  // ================= COPY CODE =================

  const handleCopyCode = async (sourceCode) => {

    try {

      await navigator.clipboard.writeText(
        sourceCode
      );

      toast.success(
        "Source code copied successfully."
      );

    } catch {

      toast.error(
        "Unable to copy source code."
      );
    }
  };

  // ================= REQUEST EVALUATION =================

  const requestEvaluation = (submission) => {

    if (runningRef.current) {

      toast.info(
        "An evaluation is already in progress."
      );

      return;
    }

    if (
      submission.publicationStatus === "Published"
    ) {

      toast.warning(
        "Published submissions cannot be re-evaluated."
      );

      return;
    }

    setEvaluationQueue({
      type:
        submission.evaluationStatus === "Evaluated"
          ? "Re-evaluation"
          : "Evaluation",
      ids: [submission.id],
      title: submission.questionTitle,
    });
  };

  // ================= REQUEST BULK EVALUATION =================

  const requestBulkEvaluation = () => {

    if (runningRef.current) {

      toast.info(
        "An evaluation is already in progress."
      );

      return;
    }

    const eligible = pendingSubmissions.filter(
      (item) =>
        item.publicationStatus !== "Published"
    );

    if (eligible.length === 0) {

      toast.info(
        "No pending submissions available for evaluation."
      );

      return;
    }

    setEvaluationQueue({
      type: "Bulk Evaluation",
      ids: eligible.map((item) => item.id),
      title: "All Pending Submissions",
    });
  };

  // ================= SIMULATED EVALUATION =================

  const evaluateSubmission = (submission) => {

    const simulation =
      simulationResults[submission.id];

    // Pending submissions must have a configured fixture.

    if (
      submission.evaluationStatus === "Pending" &&
      !simulation
    ) {
      throw new Error(
        "No simulation result configured."
      );
    }

    // Previously evaluated submissions reuse recorded
    // results during demonstration re-evaluation.

    const testCases = (
      simulation?.testCases ||
      submission.testCases
    ).map((item) => {

      if (
        submission.executionStatus ===
          "Compilation Error" &&
        !simulation
      ) {
        return { ...item };
      }

      if (
        item.status === "Not Executed"
      ) {
        return { ...item };
      }

      return {
        ...item,
        status:
          String(item.actualOutput).trim() ===
          String(item.expectedOutput).trim()
            ? "Passed"
            : "Failed",
      };
    });

    if (testCases.length === 0) {

      throw new Error(
        "No configured test cases available."
      );
    }

    const configuredMarks = testCases.reduce(
      (sum, item) => sum + item.marks,
      0
    );

    if (
      configuredMarks !== submission.totalMarks
    ) {

      throw new Error(
        "Test case marks do not match question marks."
      );
    }

    const executionError = [
      "Compilation Error",
      "Runtime Error",
      "Time Limit Exceeded",
    ].includes(
      simulation?.executionStatus ||
      submission.executionStatus
    );

    const score = executionError
      ? 0
      : testCases.reduce(
          (sum, item) =>
            sum +
            (
              item.status === "Passed"
                ? item.marks
                : 0
            ),
          0
        );

    const allPassed = testCases.every(
      (item) => item.status === "Passed"
    );

    const executionStatus = executionError
      ? (
          simulation?.executionStatus ||
          submission.executionStatus
        )
      : allPassed
        ? "Accepted"
        : "Wrong Answer";

    return {
      ...submission,
      testCases,
      score,
      executionStatus,
      evaluationStatus: "Evaluated",
      executionTime:
        simulation?.executionTime ||
        submission.executionTime,
      memoryUsed:
        simulation?.memoryUsed ||
        submission.memoryUsed,
      evaluatedAt:
        new Date().toLocaleString("en-IN"),
    };
  };

  // ================= START EVALUATION =================

  const startEvaluation = () => {

    if (
      !evaluationQueue ||
      runningRef.current
    ) {
      return;
    }

    const ids = evaluationQueue.ids;

    const eligibleSubmissions = submissions.filter(
      (item) =>
        ids.includes(item.id) &&
        item.publicationStatus !== "Published"
    );

    if (eligibleSubmissions.length === 0) {

      toast.warning(
        "No eligible submissions selected."
      );

      setEvaluationQueue(null);

      return;
    }

    runningRef.current = true;

    setIsEvaluating(true);

    setEvaluatingIds(
      eligibleSubmissions.map(
        (item) => item.id
      )
    );

    setEvaluationQueue(null);

    setEvaluationProgress(0);

    setEvaluationMessage(
      "Preparing evaluation environment..."
    );

    let progress = 0;

    timerRef.current = setInterval(() => {

      progress = Math.min(
        progress + 10,
        100
      );

      setEvaluationProgress(progress);

      if (progress <= 20) {

        setEvaluationMessage(
          "Preparing test cases..."
        );

      } else if (progress <= 40) {

        setEvaluationMessage(
          "Checking source code..."
        );

      } else if (progress <= 70) {

        setEvaluationMessage(
          "Simulating test case execution..."
        );

      } else if (progress < 100) {

        setEvaluationMessage(
          "Calculating obtained marks..."
        );
      }

      if (progress === 100) {

        clearInterval(timerRef.current);

        timerRef.current = null;

        const results = [];

        let failedCount = 0;

        eligibleSubmissions.forEach(
          (submission) => {

            try {

              results.push(
                evaluateSubmission(submission)
              );

            } catch {

              failedCount += 1;
            }
          }
        );

        const resultMap = new Map(
          results.map(
            (item) => [item.id, item]
          )
        );

        setSubmissions((prev) =>
          prev.map((item) =>
            resultMap.get(item.id) || item
          )
        );

        setEvaluationMessage(
          failedCount > 0
            ? "Evaluation finished with errors."
            : "Evaluation completed successfully."
        );

        setEvaluatingIds([]);

        setIsEvaluating(false);

        runningRef.current = false;

        if (results.length > 0) {

          toast.success(
            `${results.length} submission(s) evaluated successfully.`
          );
        }

        if (failedCount > 0) {

          toast.error(
            `${failedCount} submission(s) could not be evaluated.`
          );
        }
      }

    }, 200);
  };

  // ================= FILTER SUBMISSIONS =================

  const filteredSubmissions = submissions.filter(
    (item) => {

      const value =
        search.trim().toLowerCase();

      const matchesSearch =
        item.studentName.toLowerCase().includes(value) ||
        item.rollNumber.toLowerCase().includes(value) ||
        item.assessmentTitle.toLowerCase().includes(value) ||
        item.questionTitle.toLowerCase().includes(value) ||
        item.id.toLowerCase().includes(value);

      const matchesAssessment =
        assessmentFilter === "All" ||
        item.assessmentId === assessmentFilter;

      const matchesLanguage =
        languageFilter === "All" ||
        item.language === languageFilter;

      const matchesStatus =
        statusFilter === "All" ||
        item.executionStatus === statusFilter;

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
        matchesStatus &&
        matchesTab
      );
    }
  );

  const clearFilters = () => {

    setSearch("");

    setAssessmentFilter("All");

    setLanguageFilter("All");

    setStatusFilter("All");

    setActiveTab("All");
  };

  // ================= AI CODE ANALYSIS NAVIGATION =================

  const openAIAnalysis = (submissionId = null) => {

    navigate("/faculty/ai-code-analysis", {
      state: {
        submissionId,
      },
    });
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
          Code Evaluation
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Code Evaluation
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Evaluate coding submissions and calculate student marks.
          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <button
            type="button"
            onClick={() => openAIAnalysis()}
            disabled={isEvaluating}
            className={secondaryButton}
          >

            <FiCpu size={17} />

            AI Code Analysis

          </button>

          <button
            type="button"
            onClick={requestBulkEvaluation}
            disabled={
              isEvaluating ||
              pendingSubmissions.length === 0
            }
            className={primaryButton}
          >

            <FiPlay size={18} />

            Evaluate All Pending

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
                    flex h-11 w-11 shrink-0 items-center
                    justify-center rounded-xl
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
            Automatic Code Evaluation
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Evaluate submissions against configured test cases.
            Marks are awarded according to the passed test cases.
            Published submissions are locked from further evaluation.
          </p>

          <p className="mt-2 text-xs font-semibold text-[#AD4719]">
            Demo Mode: Evaluation results are simulated using predefined test data.
          </p>

        </div>

      </div>

      {/* ================= LIVE EVALUATION PROGRESS ================= */}

      {(isEvaluating || evaluationProgress === 100) && (

        <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

          <div className="flex items-center justify-between gap-3">

            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-11 w-11 shrink-0 items-center
                  justify-center rounded-xl
                  bg-[#FFF3EB] text-[#AD4719]
                "
              >

                {isEvaluating ? (

                  <FiRefreshCw
                    size={22}
                    className="animate-spin"
                  />

                ) : (

                  <FiCheckCircle size={22} />

                )}

              </div>

              <div>

                <h3 className="text-sm font-semibold text-gray-800">

                  {isEvaluating
                    ? "Evaluation in Progress"
                    : "Evaluation Finished"}

                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {evaluationMessage}
                </p>

              </div>

            </div>

            <span className="text-lg font-bold text-[#AD4719]">
              {evaluationProgress}%
            </span>

          </div>

          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[#F1DFD3]">

            <div
              className="
                h-full rounded-full bg-[#AD4719]
                transition-all duration-200
              "
              style={{
                width: `${evaluationProgress}%`,
              }}
            />

          </div>

          {!isEvaluating && (

            <button
              type="button"
              onClick={() =>
                setEvaluationProgress(0)
              }
              className="mt-4 cursor-pointer text-xs text-gray-500 hover:text-[#AD4719]"
            >
              Dismiss
            </button>

          )}

        </section>

      )}

      {/* ================= EVALUATION ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 lg:grid-cols-2">

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Evaluation Completion
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Overall progress of coding submission evaluation.
          </p>

          <div className="mt-6 flex justify-between text-sm">

            <span className="text-gray-500">
              Completed Evaluations
            </span>

            <span className="font-bold text-[#AD4719]">
              {overallProgress}%
            </span>

          </div>

          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#F1DFD3]">

            <div
              className="h-full rounded-full bg-[#AD4719] transition-all duration-300"
              style={{
                width: `${overallProgress}%`,
              }}
            />

          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">

            <div className="rounded-lg border border-gray-200 p-4">

              <p className="text-xs text-gray-500">
                Evaluated
              </p>

              <h3 className="mt-2 text-2xl font-bold text-green-600">
                {evaluatedSubmissions.length}
              </h3>

            </div>

            <div className="rounded-lg border border-gray-200 p-4">

              <p className="text-xs text-gray-500">
                Remaining
              </p>

              <h3 className="mt-2 text-2xl font-bold text-amber-600">
                {pendingSubmissions.length}
              </h3>

            </div>

          </div>

        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Evaluation Performance
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Aggregate marks and submission success rate.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4">

            <div className="rounded-lg border border-gray-200 p-4">

              <p className="text-xs text-gray-500">
                Overall Score
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                {overallScore}%
              </h3>

              <p className="mt-2 text-[11px] text-gray-500">
                {totalObtainedMarks}/{totalAvailableMarks} Marks
              </p>

            </div>

            <div className="rounded-lg border border-gray-200 p-4">

              <p className="text-xs text-gray-500">
                Acceptance Rate
              </p>

              <h3 className="mt-2 text-2xl font-bold text-green-600">

                {evaluatedSubmissions.length > 0
                  ? Math.round(
                      (acceptedSubmissions.length /
                        evaluatedSubmissions.length) * 100
                    )
                  : 0}%

              </h3>

              <p className="mt-2 text-[11px] text-gray-500">
                {acceptedSubmissions.length} accepted submissions
              </p>

            </div>

          </div>

        </section>

      </div>

      {/* ================= SUBMISSION QUEUE TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Submission Evaluation Queue
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Evaluate and monitor individual coding submissions.
          </p>

          {/* ================= TABS ================= */}

          <div className="mt-5 flex gap-2 overflow-x-auto codedex-sidebar-scroll">

            {[
              {
                label: "All",
                count: submissions.length,
              },
              {
                label: "Pending",
                count: pendingSubmissions.length,
              },
              {
                label: "Evaluated",
                count: evaluatedSubmissions.length,
              },
              {
                label: "Accepted",
                count: acceptedSubmissions.length,
              },
              {
                label: "Unsuccessful",
                count: unsuccessfulSubmissions.length,
              },
            ].map((tab) => (

              <button
                key={tab.label}
                type="button"
                onClick={() => {

                  setActiveTab(tab.label);

                  setStatusFilter("All");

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
              placeholder="Search student, assessment, question or submission ID..."
              aria-label="Search evaluation queue"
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
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by execution status"
            >

              <option value="All">All Execution Results</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Wrong Answer">Wrong Answer</option>
              <option value="Compilation Error">Compilation Error</option>
              <option value="Runtime Error">Runtime Error</option>
              <option value="Time Limit Exceeded">Time Limit Exceeded</option>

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
                  "Question",
                  "Language",
                  "Test Cases",
                  "Marks",
                  "Execution Status",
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

                filteredSubmissions.map((item, index) => {

                  const isProcessing =
                    evaluatingIds.includes(item.id);

                  const isPublished =
                    item.publicationStatus === "Published";

                  return (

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
                              flex h-10 w-10 shrink-0
                              items-center justify-center
                              rounded-xl bg-[#FFF3EB]
                              text-sm font-bold text-[#AD4719]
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

                          </div>

                        </div>

                      </td>

                      {/* Question */}

                      <td className="px-5 py-4">

                        <p className="font-medium text-gray-800">
                          {item.questionTitle}
                        </p>

                        <p
                          title={item.assessmentTitle}
                          className="mt-1 max-w-[190px] truncate text-xs text-gray-500"
                        >
                          {item.assessmentTitle}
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

                      {/* Test Cases */}

                      <td className="px-5 py-4">

                        {item.evaluationStatus === "Pending" ? (

                          <span className="text-xs text-gray-400">
                            Not Executed
                          </span>

                        ) : (

                          <div>

                            <p className="text-xs font-semibold text-green-600">

                              {getPassedCount(item)}/
                              {item.testCases.length} Passed

                            </p>

                            <p className="mt-1 text-[11px] text-red-500">
                              {getFailedCount(item)} Failed
                            </p>

                          </div>

                        )}

                      </td>

                      {/* Marks */}

                      <td className="px-5 py-4">

                        {item.score === null ? (

                          <span className="text-gray-400">
                            --
                          </span>

                        ) : (

                          <div>

                            <p className="font-semibold text-gray-800">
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

                      {/* Evaluation Status */}

                      <td className="px-5 py-4">

                        <span
                          className={`
                            inline-flex items-center gap-1.5
                            rounded-full px-3 py-1.5
                            text-xs font-medium
                            ${getStatusStyle(
                              isProcessing
                                ? "Evaluating"
                                : item.evaluationStatus
                            )}
                          `}
                        >

                          {isProcessing && (

                            <FiRefreshCw
                              size={12}
                              className="animate-spin"
                            />

                          )}

                          {isProcessing
                            ? "Evaluating"
                            : item.evaluationStatus}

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
                            title="View Evaluation Details"
                            aria-label={`View ${item.id}`}
                            className={`
                              ${actionButton}
                              text-blue-600 hover:bg-blue-50
                              hover:border-blue-200
                            `}
                          >
                            <FiEye size={16} />
                          </button>

                          {isPublished ? (

                            <button
                              type="button"
                              disabled
                              title="Published Result Locked"
                              aria-label="Published result locked"
                              className={`${actionButton} text-gray-500`}
                            >
                              <FiLock size={15} />
                            </button>

                          ) : (

                            <button
                              type="button"
                              disabled={isEvaluating}
                              onClick={() =>
                                requestEvaluation(item)
                              }
                              title={
                                item.evaluationStatus === "Pending"
                                  ? "Evaluate Submission"
                                  : "Re-evaluate Submission"
                              }
                              aria-label={`Evaluate ${item.id}`}
                              className={`
                                ${actionButton}
                                text-[#AD4719]
                                hover:bg-[#FFF3EB]
                                hover:border-[#EACDBB]
                              `}
                            >

                              {isProcessing ? (

                                <FiRefreshCw
                                  size={15}
                                  className="animate-spin"
                                />

                              ) : item.evaluationStatus === "Pending" ? (

                                <FiPlay size={16} />

                              ) : (

                                <FiRefreshCw size={15} />

                              )}

                            </button>

                          )}

                        </div>

                      </td>

                    </tr>

                  );

                })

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
                        <FiTerminal size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Submissions Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        No submissions match the selected filters.
                      </p>

                      <button
                        type="button"
                        onClick={clearFilters}
                        className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719] hover:underline"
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

      {/* ================= EVALUATION DETAILS MODAL ================= */}

      {selectedSubmission && (

        <div
          className={modalOverlay}
          onClick={closeDetailsModal}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="evaluation-details-title"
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
                  id="evaluation-details-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Code Evaluation Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedSubmission.id} ·{" "}
                  {selectedSubmission.studentName}
                </p>

              </div>

              <button
                type="button"
                onClick={closeDetailsModal}
                aria-label="Close evaluation details"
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
                  label: "Evaluation Result",
                  icon: FiCheckCircle,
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
                        {selectedSubmission.department}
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

                  <section>

                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Submission Information
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                      {[
                        {
                          label: "Assessment",
                          value: selectedSubmission.assessmentTitle,
                        },
                        {
                          label: "Question",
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

                  <section>

                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Evaluation Summary
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                      {[
                        {
                          label: "Obtained Marks",
                          value:
                            selectedSubmission.score === null
                              ? "--"
                              : `${selectedSubmission.score}/${selectedSubmission.totalMarks}`,
                          color: "text-[#AD4719]",
                        },
                        {
                          label: "Passed Test Cases",
                          value:
                            selectedSubmission.evaluationStatus === "Pending"
                              ? "--"
                              : `${getPassedCount(selectedSubmission)}/${selectedSubmission.testCases.length}`,
                          color: "text-green-600",
                        },
                        {
                          label: "Failed Test Cases",
                          value:
                            selectedSubmission.evaluationStatus === "Pending"
                              ? "--"
                              : getFailedCount(selectedSubmission),
                          color: "text-red-500",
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

                  </section>

                </>

              )}

              {/* ================= SOURCE CODE TAB ================= */}

              {modalTab === "Source Code" && (

                <section>

                  <div className="mb-4 flex items-center justify-between gap-3">

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        Submitted Source Code
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Original student submission — read only.
                      </p>

                    </div>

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

                  </div>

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

                  <h3 className="text-sm font-semibold text-gray-800">
                    Test Case Execution Results
                  </h3>

                  <p className="mb-5 mt-1 text-xs text-gray-500">
                    Compare expected and actual outputs and awarded marks.
                  </p>

                  {selectedSubmission.testCases.length > 0 ? (

                    <div className="space-y-4">

                      {selectedSubmission.testCases.map(
                        (testCase, index) => (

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

                              <div className="flex items-center gap-3">

                                <span className="text-xs font-semibold text-[#AD4719]">

                                  {testCase.status === "Passed" &&
                                  ![
                                    "Compilation Error",
                                    "Runtime Error",
                                    "Time Limit Exceeded",
                                  ].includes(selectedSubmission.executionStatus)
                                    ? testCase.marks
                                    : 0}
                                  /{testCase.marks} Marks

                                </span>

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

                            </div>

                            {/* Test Case Body */}

                            <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">

                              <div>

                                <p className="mb-2 text-xs font-semibold text-gray-600">
                                  Input
                                </p>

                                <pre className="min-h-[80px] whitespace-pre-wrap break-all rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
                                  {testCase.input}
                                </pre>

                              </div>

                              <div>

                                <p className="mb-2 text-xs font-semibold text-gray-600">
                                  Expected Output
                                </p>

                                <pre className="min-h-[80px] whitespace-pre-wrap break-all rounded-lg border border-green-100 bg-green-50 p-3 text-xs text-green-700">
                                  {testCase.expectedOutput}
                                </pre>

                              </div>

                              <div>

                                <p className="mb-2 text-xs font-semibold text-gray-600">
                                  Actual Output
                                </p>

                                <pre
                                  className={`
                                    min-h-[80px] whitespace-pre-wrap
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

                        )
                      )}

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
                        Evaluate the submission to display test case results.
                      </p>

                    </div>

                  )}

                </section>

              )}

              {/* ================= EVALUATION RESULT TAB ================= */}

              {modalTab === "Evaluation Result" && (

                <section>

                  {selectedSubmission.evaluationStatus === "Pending" ? (

                    <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">

                      <FiClock
                        size={32}
                        className="mx-auto mb-4 text-amber-500"
                      />

                      <h3 className="text-sm font-semibold text-gray-800">
                        Evaluation Pending
                      </h3>

                      <p className="mt-2 text-xs text-gray-500">
                        Results will be available after evaluation.
                      </p>

                    </div>

                  ) : (

                    <>

                      <div
                        className="
                          rounded-xl border border-[#EACDBB]
                          bg-[#FFF8F3] p-6 text-center
                        "
                      >

                        <p className="text-sm text-gray-500">
                          Final Question Score
                        </p>

                        <h3 className="mt-3 text-4xl font-bold text-[#AD4719]">

                          {selectedSubmission.score}
                          <span className="text-xl font-medium text-gray-400">
                            /{selectedSubmission.totalMarks}
                          </span>

                        </h3>

                        <div className="mx-auto mt-5 h-2.5 max-w-[400px] overflow-hidden rounded-full bg-[#F1DFD3]">

                          <div
                            className="h-full rounded-full bg-[#AD4719]"
                            style={{
                              width: `${getScorePercentage(selectedSubmission)}%`,
                            }}
                          />

                        </div>

                        <p className="mt-3 text-sm font-semibold text-[#AD4719]">
                          {getScorePercentage(selectedSubmission)}%
                        </p>

                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {[
                          {
                            label: "Execution Status",
                            value: selectedSubmission.executionStatus,
                          },
                          {
                            label: "Execution Time",
                            value: selectedSubmission.executionTime,
                          },
                          {
                            label: "Memory Usage",
                            value: selectedSubmission.memoryUsed,
                          },
                          {
                            label: "Evaluated At",
                            value: selectedSubmission.evaluatedAt || "--",
                          },
                        ].map((item) => (

                          <div
                            key={item.label}
                            className="rounded-xl border border-gray-200 p-5"
                          >

                            <p className="text-xs text-gray-500">
                              {item.label}
                            </p>

                            <h3 className="mt-3 text-sm font-semibold text-gray-800">
                              {item.value}
                            </h3>

                          </div>

                        ))}

                      </div>

                      {selectedSubmission.publicationStatus === "Published" && (

                        <div className="mt-5 flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">

                          <FiLock
                            size={18}
                            className="shrink-0 text-gray-500"
                          />

                          <p className="text-xs text-gray-600">
                            This result has already been published and cannot be re-evaluated.
                          </p>

                        </div>

                      )}

                    </>

                  )}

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

                {selectedSubmission.publicationStatus !== "Published" && (

                  <button
                    type="button"
                    disabled={isEvaluating}
                    onClick={() => {

                      const submission =
                        selectedSubmission;

                      closeDetailsModal();

                      requestEvaluation(submission);

                    }}
                    className={primaryButton}
                  >

                    {selectedSubmission.evaluationStatus === "Pending" ? (

                      <FiPlay size={17} />

                    ) : (

                      <FiRefreshCw size={17} />

                    )}

                    {selectedSubmission.evaluationStatus === "Pending"
                      ? "Evaluate Submission"
                      : "Re-evaluate Submission"}

                  </button>

                )}

                {selectedSubmission.evaluationStatus === "Evaluated" && (

                  <button
                    type="button"
                    disabled={isEvaluating}
                    onClick={() =>
                      openAIAnalysis(selectedSubmission.id)
                    }
                    className={secondaryButton}
                  >

                    <FiCpu size={17} />

                    AI Code Analysis

                    <FiArrowRight size={15} />

                  </button>

                )}

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= EVALUATION CONFIRMATION MODAL ================= */}

      {evaluationQueue && (

        <div
          className={modalOverlay}
          onClick={() =>
            setEvaluationQueue(null)
          }
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="evaluation-confirmation-title"
            className="
              w-full max-w-[460px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white p-6 shadow-xl
            "
          >

            <div
              className="
                mb-4 flex h-14 w-14 items-center
                justify-center rounded-xl
                bg-[#FFF3EB] text-[#AD4719]
              "
            >

              <FiTerminal size={28} />

            </div>

            <h2
              id="evaluation-confirmation-title"
              className="text-xl font-bold text-gray-800"
            >
              Confirm {evaluationQueue.type}
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Start {evaluationQueue.type.toLowerCase()} for{" "}

              <strong className="text-gray-800">
                {evaluationQueue.title}
              </strong>

              ?

            </p>

            <div
              className="
                mt-4 rounded-lg border border-[#EACDBB]
                bg-[#FFF8F3] p-4
              "
            >

              <p className="text-xs text-gray-500">
                Selected Submissions
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                {evaluationQueue.ids.length}
              </h3>

            </div>

            {evaluationQueue.type === "Re-evaluation" && (

              <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-amber-600">

                <FiAlertTriangle
                  size={17}
                  className="shrink-0"
                />

                The existing unpublished evaluation result will be replaced.

              </div>

            )}

            <p className="mt-4 text-xs leading-5 text-gray-500">
              Demo evaluation uses predefined test case outputs.
              Student source code will not be executed.
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() =>
                  setEvaluationQueue(null)
                }
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={startEvaluation}
                className={primaryButton}
              >

                <FiPlay size={16} />

                Start Evaluation

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
};

export default CodeEvaluation;
