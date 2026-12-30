
import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCpu,
  FiCode,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiRefreshCw,
  FiClipboard,
  FiTrendingUp,
  FiTarget,
  FiCopy,
  FiCheckSquare,
  FiSend,
  FiInfo,
  FiAlertTriangle,
  FiArrowRight,
  FiLock,
  FiThumbsUp,
  FiEdit2,
  FiActivity,
  FiLayers,
} from "react-icons/fi";

// ================= DUMMY AI ANALYSIS =================

const analysisTemplates = {
  SUB001: {
    qualityScore: 92,
    correctness: 100,
    readability: 90,
    efficiency: 95,
    bestPractices: 83,

    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",

    complexityExplanation:
      "The sum function traverses the array once. The function uses constant auxiliary space, excluding storage for the input array.",

    summary:
      "The submitted solution is correct, concise and efficient. All configured test cases passed successfully.",

    strengths: [
      "Correct implementation using the built-in sum function.",
      "Clear and meaningful function name.",
      "Efficient linear-time solution.",
      "All configured test cases passed.",
    ],

    errors: [],

    improvements: [
      "Add a short function documentation string.",
      "Validate the number of input elements when required.",
      "Follow consistent formatting conventions.",
    ],

    skillGaps: [],

    recommendedTopics: [
      "Python Functions",
      "Input Validation",
      "Python Coding Standards",
    ],

    correctedCode: `def array_sum(arr):
    """Return the sum of array elements."""
    return sum(arr)


n = int(input())
arr = list(map(int, input().split()))
print(array_sum(arr))`,
  },

  SUB002: {
    qualityScore: 68,
    correctness: 50,
    readability: 85,
    efficiency: 80,
    bestPractices: 57,

    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",

    complexityExplanation:
      "The algorithm checks array elements sequentially. In the worst case, all elements are visited. Only constant auxiliary space is required.",

    summary:
      "The linear search logic is mostly correct. However, the incorrect return value when the target is missing causes multiple test case failures.",

    strengths: [
      "Correct use of loops.",
      "Correct comparison of array elements.",
      "Returns the correct index when the target exists.",
    ],

    errors: [
      {
        type: "Logical Error",
        severity: "High",
        line: 5,
        description:
          "The function returns 0 when the target is not found.",
        recommendation:
          "Return -1 instead of 0 when the search is unsuccessful.",
      },
    ],

    improvements: [
      "Correct the default return value.",
      "Practice edge-case handling.",
      "Test solutions with missing target values.",
      "Use enumerate for cleaner iteration.",
    ],

    skillGaps: [
      "Searching Algorithms",
      "Edge Case Handling",
      "Logical Reasoning",
    ],

    recommendedTopics: [
      "Linear Search",
      "Conditional Statements",
      "Boundary Test Cases",
    ],

    correctedCode: `def linear_search(arr, target):
    for index, value in enumerate(arr):
        if value == target:
            return index
    return -1


n = int(input())
arr = list(map(int, input().split()))
target = int(input())
print(linear_search(arr, target))`,
  },

  SUB003: {
    qualityScore: 40,
    correctness: 0,
    readability: 75,
    efficiency: 50,
    bestPractices: 35,

    timeComplexity: "O(1) after correction",
    spaceComplexity: "O(1) after correction",

    complexityExplanation:
      "The original program cannot execute because of a syntax error. After correction, the parity check uses a constant number of operations and constant auxiliary space.",

    summary:
      "The student understands the basic even-or-odd logic, but a missing colon prevents successful program execution.",

    strengths: [
      "Correct use of the modulus operator.",
      "Appropriate if-else decision structure.",
      "Correct expected output messages.",
    ],

    errors: [
      {
        type: "Syntax Error",
        severity: "High",
        line: 3,
        description:
          "A colon is missing at the end of the if statement.",
        recommendation:
          "Add a colon after the condition n % 2 == 0.",
      },
    ],

    improvements: [
      "Review Python conditional statement syntax.",
      "Execute code before final submission.",
      "Pay attention to indentation and punctuation.",
      "Practice debugging basic syntax errors.",
    ],

    skillGaps: [
      "Python Syntax",
      "Conditional Statements",
      "Debugging",
    ],

    recommendedTopics: [
      "Python Fundamentals",
      "If-Else Statements",
      "Syntax Error Handling",
    ],

    correctedCode: `n = int(input())

if n % 2 == 0:
    print("Even")
else:
    print("Odd")`,
  },

  SUB004: {
    qualityScore: 94,
    correctness: 100,
    readability: 92,
    efficiency: 98,
    bestPractices: 86,

    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",

    complexityExplanation:
      "Binary search repeatedly divides the search interval into two halves. The iterative implementation requires constant auxiliary space, excluding the input array.",

    summary:
      "The student implemented an efficient iterative binary search algorithm with correct boundary updates and termination conditions.",

    strengths: [
      "Correct binary search implementation.",
      "Efficient logarithmic search complexity.",
      "Proper handling of missing target values.",
      "Correct boundary updates.",
      "All four demonstration test cases passed.",
    ],

    errors: [],

    improvements: [
      "Document the requirement for a sorted input array.",
      "Add a function documentation string.",
      "Use descriptive variable names.",
      "Practice binary search variations.",
    ],

    skillGaps: [],

    recommendedTopics: [
      "Binary Search Variations",
      "Lower Bound and Upper Bound",
      "Advanced Searching Algorithms",
    ],

    correctedCode: `def binary_search(arr, target):
    """Search a sorted array for the target."""
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = low + (high - low) // 2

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
  },
};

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
    executionStatus: "Accepted",
    evaluationStatus: "Evaluated",
    publicationStatus: "Published",
    score: 20,
    totalMarks: 20,

    sourceCode: `def array_sum(arr):
    return sum(arr)

n = int(input())
arr = list(map(int, input().split()))
print(array_sum(arr))`,

    analysisStatus: "Approved",
    analysis: analysisTemplates.SUB001,
    facultyRemarks:
      "Good implementation. Continue practicing advanced Python concepts.",
    analyzedAt: "25/11/2026 11:10 AM",
    reviewedAt: "25/11/2026 11:20 AM",
    reviewedBy: "Ramesh Kumar",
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
    executionStatus: "Wrong Answer",
    evaluationStatus: "Evaluated",
    publicationStatus: "Not Published",
    score: 10,
    totalMarks: 20,

    sourceCode: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return 0

n = int(input())
arr = list(map(int, input().split()))
target = int(input())
print(linear_search(arr, target))`,

    analysisStatus: "Pending Review",
    analysis: analysisTemplates.SUB002,
    facultyRemarks: "",
    analyzedAt: "28/11/2026 03:45 PM",
    reviewedAt: null,
    reviewedBy: null,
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
    executionStatus: "Compilation Error",
    evaluationStatus: "Evaluated",
    publicationStatus: "Published",
    score: 0,
    totalMarks: 20,

    sourceCode: `n = int(input())

if n % 2 == 0
    print("Even")
else:
    print("Odd")`,

    analysisStatus: "Approved",
    analysis: analysisTemplates.SUB003,
    facultyRemarks:
      "Practice Python conditional statements and check syntax before submitting.",
    analyzedAt: "25/11/2026 11:10 AM",
    reviewedAt: "25/11/2026 11:20 AM",
    reviewedBy: "Ramesh Kumar",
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
    executionStatus: "Accepted",
    evaluationStatus: "Evaluated",
    publicationStatus: "Not Published",
    score: 20,
    totalMarks: 20,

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

    analysisStatus: "Pending Analysis",
    analysis: null,
    facultyRemarks: "",
    analyzedAt: null,
    reviewedAt: null,
    reviewedBy: null,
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

// ================= HELPER FUNCTIONS =================

const getStatusStyle = (status) => {

  switch (status) {

    case "Approved":
    case "Accepted":
    case "Published":
      return "bg-green-50 text-green-700";

    case "Pending Review":
      return "bg-blue-50 text-blue-700";

    case "Pending Analysis":
    case "Not Published":
      return "bg-amber-50 text-amber-700";

    case "Wrong Answer":
    case "Compilation Error":
    case "Runtime Error":
      return "bg-red-50 text-red-600";

    case "Analyzing":
      return "bg-purple-50 text-purple-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

const getQualityLabel = (score) => {

  if (score >= 85) return "Excellent";

  if (score >= 70) return "Good";

  if (score >= 50) return "Average";

  return "Needs Improvement";
};

const getQualityColor = (score) => {

  if (score >= 85) return "text-green-600";

  if (score >= 70) return "text-blue-600";

  if (score >= 50) return "text-amber-600";

  return "text-red-500";
};

const getQualityBar = (score) => {

  if (score >= 85) return "bg-green-500";

  if (score >= 70) return "bg-blue-500";

  if (score >= 50) return "bg-amber-500";

  return "bg-red-500";
};

// ================= STATUS BADGE =================

const StatusBadge = ({ status }) => (

  <span
    className={`
      inline-flex items-center rounded-full
      px-3 py-1.5 text-xs font-medium
      ${getStatusStyle(status)}
    `}
  >
    {status}
  </span>

);

// ================= REUSABLE MODAL =================

const Modal = ({
  title,
  subtitle,
  onClose,
  children,
  width = "max-w-[950px]",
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
      className={`
        w-full ${width} max-h-[90vh]
        overflow-y-auto hide-scrollbar rounded-2xl
        border border-gray-200 bg-white shadow-xl
      `}
    >

      <div className="flex items-center justify-between gap-4 border-b border-gray-100 p-6">

        <div>

          <h2 className="text-xl font-bold text-gray-800">
            {title}
          </h2>

          {subtitle && (

            <p className="mt-1 text-xs text-gray-500">
              {subtitle}
            </p>

          )}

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

// ================= CODE VIEWER =================

const CodeViewer = ({ code, language, onCopy }) => (

  <div className="overflow-hidden rounded-xl border border-gray-200">

    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-gray-50 px-4 py-3">

      <div className="flex items-center gap-2 text-xs font-semibold text-[#AD4719]">

        <FiCode size={16} />

        {language}

      </div>

      <button
        type="button"
        onClick={() => onCopy(code)}
        className="
          flex cursor-pointer items-center gap-2
          rounded-md border border-gray-200
          bg-white px-3 py-2 text-xs
          text-gray-600 hover:text-[#AD4719]
        "
      >

        <FiCopy size={14} />

        Copy Code

      </button>

    </div>

    <div className="max-h-[420px] overflow-auto hide-scrollbar bg-[#FAFAFA]">

      <div className="min-w-max py-4">

        {code.split("\n").map((line, index) => (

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

);

// ================= MAIN COMPONENT =================

const AICodeAnalysis = () => {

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

  const [qualityFilter, setQualityFilter] =
    useState("All");

  const [activeTab, setActiveTab] =
    useState("All");

  const [selectedSubmissionId, setSelectedSubmissionId] =
    useState(null);

  const [modalTab, setModalTab] =
    useState("Overview");

  const [analysisRequest, setAnalysisRequest] =
    useState(null);

  const [reviewSubmission, setReviewSubmission] =
    useState(null);

  const [facultyRemarks, setFacultyRemarks] =
    useState("");

  const [isAnalyzing, setIsAnalyzing] =
    useState(false);

  const [analyzingIds, setAnalyzingIds] =
    useState([]);

  const [analysisProgress, setAnalysisProgress] =
    useState(0);

  const [analysisMessage, setAnalysisMessage] =
    useState("");

  const timerRef = useRef(null);

  const runningRef = useRef(false);

  // ================= TIMER CLEANUP =================

  useEffect(() => {

    return () => {

      if (timerRef.current) {

        clearInterval(timerRef.current);
      }

      runningRef.current = false;
    };

  }, []);

  // ================= NAVIGATION FROM CODE EVALUATION =================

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

  // ================= DERIVED DATA =================

  const selectedSubmission = submissions.find(
    (item) => item.id === selectedSubmissionId
  );

  const pendingSubmissions = submissions.filter(
    (item) =>
      item.analysisStatus === "Pending Analysis"
  );

  const analyzedSubmissions = submissions.filter(
    (item) => item.analysis !== null
  );

  const pendingReviewSubmissions = submissions.filter(
    (item) =>
      item.analysisStatus === "Pending Review"
  );

  const approvedSubmissions = submissions.filter(
    (item) => item.analysisStatus === "Approved"
  );

  const averageQuality =
    analyzedSubmissions.length > 0
      ? Math.round(
          analyzedSubmissions.reduce(
            (sum, item) =>
              sum + item.analysis.qualityScore,
            0
          ) / analyzedSubmissions.length
        )
      : 0;

  const analysisCompletion =
    submissions.length > 0
      ? Math.round(
          (analyzedSubmissions.length /
            submissions.length) * 100
        )
      : 0;

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Evaluated Submissions",
      value: submissions.length,
      icon: FiClipboard,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Pending Analysis",
      value: pendingSubmissions.length,
      icon: FiClock,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "AI Analyzed",
      value: analyzedSubmissions.length,
      icon: FiCpu,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Pending Review",
      value: pendingReviewSubmissions.length,
      icon: FiAlertCircle,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
    {
      title: "Approved Feedback",
      value: approvedSubmissions.length,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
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

  // ================= ERROR PATTERN SUMMARY =================

  const errorSummary = analyzedSubmissions.reduce(
    (result, item) => {

      item.analysis.errors.forEach((error) => {

        result[error.type] =
          (result[error.type] || 0) + 1;

      });

      return result;

    },
    {}
  );

  const errorPatterns =
    Object.entries(errorSummary).map(
      ([type, count]) => ({
        type,
        count,
      })
    );

  const totalErrors = errorPatterns.reduce(
    (sum, item) => sum + item.count,
    0
  );

  // ================= QUALITY DISTRIBUTION =================

  const qualityDistribution = [
    {
      label: "Excellent",
      count: analyzedSubmissions.filter(
        (item) => item.analysis.qualityScore >= 85
      ).length,
      color: "bg-green-500",
    },
    {
      label: "Good",
      count: analyzedSubmissions.filter(
        (item) =>
          item.analysis.qualityScore >= 70 &&
          item.analysis.qualityScore < 85
      ).length,
      color: "bg-blue-500",
    },
    {
      label: "Average",
      count: analyzedSubmissions.filter(
        (item) =>
          item.analysis.qualityScore >= 50 &&
          item.analysis.qualityScore < 70
      ).length,
      color: "bg-amber-500",
    },
    {
      label: "Needs Improvement",
      count: analyzedSubmissions.filter(
        (item) => item.analysis.qualityScore < 50
      ).length,
      color: "bg-red-500",
    },
  ];

  // ================= OPEN DETAILS =================

  const openDetails = (submission) => {

    setSelectedSubmissionId(submission.id);

    setModalTab("Overview");
  };

  const closeDetails = () => {

    setSelectedSubmissionId(null);

    setModalTab("Overview");
  };

  // ================= COPY CODE =================

  const copyCode = async (code) => {

    try {

      await navigator.clipboard.writeText(code);

      toast.success("Code copied successfully.");

    } catch {

      toast.error("Unable to copy code.");
    }
  };

  // ================= REQUEST AI ANALYSIS =================

  const requestAnalysis = (submission) => {

    if (runningRef.current) {

      toast.info(
        "Another analysis is already running."
      );

      return;
    }

    if (
      submission.evaluationStatus !== "Evaluated"
    ) {

      toast.warning(
        "Complete code evaluation before AI analysis."
      );

      return;
    }

    if (
      submission.publicationStatus === "Published"
    ) {

      toast.warning(
        "Published feedback cannot be regenerated."
      );

      return;
    }

    setAnalysisRequest({
      ids: [submission.id],
      title: submission.questionTitle,
      regenerate: Boolean(submission.analysis),
    });
  };

  // ================= BULK ANALYSIS =================

  const requestBulkAnalysis = () => {

    if (runningRef.current) return;

    const eligible = pendingSubmissions.filter(
      (item) =>
        item.evaluationStatus === "Evaluated" &&
        item.publicationStatus !== "Published"
    );

    if (eligible.length === 0) {

      toast.info(
        "No eligible submissions awaiting AI analysis."
      );

      return;
    }

    setAnalysisRequest({
      ids: eligible.map((item) => item.id),
      title: "All Pending Submissions",
      regenerate: false,
    });
  };

  // ================= START SIMULATED ANALYSIS =================

  const startAnalysis = () => {

    if (
      !analysisRequest ||
      runningRef.current
    ) {
      return;
    }

    const selectedIds = analysisRequest.ids;

    const eligible = submissions.filter(
      (item) =>
        selectedIds.includes(item.id) &&
        item.evaluationStatus === "Evaluated" &&
        item.publicationStatus !== "Published"
    );

    if (eligible.length === 0) {

      toast.warning(
        "No eligible submissions selected."
      );

      setAnalysisRequest(null);

      return;
    }

    runningRef.current = true;

    setIsAnalyzing(true);

    setAnalyzingIds(
      eligible.map((item) => item.id)
    );

    setAnalysisProgress(0);

    setAnalysisMessage(
      "Preparing demonstration analysis..."
    );

    setAnalysisRequest(null);

    let progress = 0;

    timerRef.current = setInterval(() => {

      progress = Math.min(
        progress + 10,
        100
      );

      setAnalysisProgress(progress);

      if (progress <= 20) {

        setAnalysisMessage(
          "Preparing submission information..."
        );

      } else if (progress <= 40) {

        setAnalysisMessage(
          "Loading sample error analysis..."
        );

      } else if (progress <= 60) {

        setAnalysisMessage(
          "Preparing sample complexity information..."
        );

      } else if (progress <= 80) {

        setAnalysisMessage(
          "Preparing code improvement suggestions..."
        );

      } else if (progress < 100) {

        setAnalysisMessage(
          "Preparing feedback report..."
        );
      }

      if (progress === 100) {

        clearInterval(timerRef.current);

        timerRef.current = null;

        const completedIds = eligible
          .filter(
            (item) => analysisTemplates[item.id]
          )
          .map((item) => item.id);

        const timestamp =
          new Date().toLocaleString("en-IN");

        setSubmissions((prev) =>
          prev.map((item) => {

            if (
              !completedIds.includes(item.id)
            ) {
              return item;
            }

            return {
              ...item,
              analysis:
                analysisTemplates[item.id],
              analysisStatus:
                "Pending Review",
              facultyRemarks: "",
              analyzedAt: timestamp,
              reviewedAt: null,
              reviewedBy: null,
            };

          })
        );

        setIsAnalyzing(false);

        setAnalyzingIds([]);

        runningRef.current = false;

        const failedCount =
          eligible.length - completedIds.length;

        setAnalysisMessage(
          failedCount > 0
            ? "Demo analysis finished with missing templates."
            : "Demo analysis completed successfully."
        );

        if (completedIds.length > 0) {

          toast.success(
            `Analysis prepared for ${completedIds.length} submission(s).`
          );
        }

        if (failedCount > 0) {

          toast.error(
            `${failedCount} submission(s) have no demonstration template.`
          );
        }
      }

    }, 200);
  };

  // ================= FACULTY REVIEW =================

  const openReviewModal = (submission) => {

    if (
      submission.publicationStatus === "Published"
    ) {

      toast.warning(
        "Published feedback is locked."
      );

      return;
    }

    if (!submission.analysis) {

      toast.warning(
        "Generate AI analysis before reviewing."
      );

      return;
    }

    if (isAnalyzing) {

      toast.info(
        "Complete the current analysis first."
      );

      return;
    }

    closeDetails();

    setReviewSubmission(submission);

    setFacultyRemarks(
      submission.facultyRemarks || ""
    );
  };

  const closeReviewModal = () => {

    setReviewSubmission(null);

    setFacultyRemarks("");
  };

  // ================= APPROVE FEEDBACK =================

  const approveFeedback = () => {

    if (!reviewSubmission) return;

    const current = submissions.find(
      (item) => item.id === reviewSubmission.id
    );

    if (
      !current ||
      !current.analysis ||
      current.publicationStatus === "Published" ||
      isAnalyzing
    ) {

      toast.error(
        "This feedback cannot currently be reviewed."
      );

      return;
    }

    const remarks =
      facultyRemarks.trim();

    if (!remarks) {

      toast.error(
        "Please enter faculty review remarks."
      );

      return;
    }

    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === reviewSubmission.id
          ? {
              ...item,
              analysisStatus: "Approved",
              facultyRemarks: remarks,
              reviewedAt:
                new Date().toLocaleString("en-IN"),
              reviewedBy: "Ramesh Kumar",
            }
          : item
      )
    );

    toast.success(
      "AI feedback reviewed and approved successfully."
    );

    closeReviewModal();
  };

  // ================= RETURN FOR RE-ANALYSIS =================

  const returnForAnalysis = () => {

    if (!reviewSubmission) return;

    const current = submissions.find(
      (item) => item.id === reviewSubmission.id
    );

    if (
      !current ||
      current.publicationStatus === "Published" ||
      isAnalyzing
    ) {

      toast.error(
        "This feedback cannot currently be modified."
      );

      return;
    }

    const remarks =
      facultyRemarks.trim();

    if (!remarks) {

      toast.error(
        "Enter the reason for requesting re-analysis."
      );

      return;
    }

    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === reviewSubmission.id
          ? {
              ...item,
              analysisStatus: "Pending Analysis",
              analysis: null,
              facultyRemarks: remarks,
              analyzedAt: null,
              reviewedAt: null,
              reviewedBy: null,
            }
          : item
      )
    );

    toast.info(
      "Feedback returned for re-analysis."
    );

    closeReviewModal();
  };

  // ================= FILTER SUBMISSIONS =================

  const filteredSubmissions = submissions.filter(
    (item) => {

      const value =
        search.trim().toLowerCase();

      const matchesSearch =
        item.studentName.toLowerCase().includes(value) ||
        item.rollNumber.toLowerCase().includes(value) ||
        item.questionTitle.toLowerCase().includes(value) ||
        item.assessmentTitle.toLowerCase().includes(value) ||
        item.id.toLowerCase().includes(value);

      const matchesAssessment =
        assessmentFilter === "All" ||
        item.assessmentId === assessmentFilter;

      const matchesLanguage =
        languageFilter === "All" ||
        item.language === languageFilter;

      const matchesQuality =
        qualityFilter === "All" ||
        (
          item.analysis &&
          getQualityLabel(
            item.analysis.qualityScore
          ) === qualityFilter
        );

      const matchesTab =
        activeTab === "All" ||
        item.analysisStatus === activeTab;

      return (
        matchesSearch &&
        matchesAssessment &&
        matchesLanguage &&
        matchesQuality &&
        matchesTab
      );

    }
  );

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");

    setAssessmentFilter("All");

    setLanguageFilter("All");

    setQualityFilter("All");

    setActiveTab("All");
  };

  // ================= PUBLISH RESULTS NAVIGATION =================

  const openPublishResults = (
    assessmentId = null
  ) => {

    navigate("/faculty/publish-results", {
      state: {
        assessmentId,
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
          AI Code Analysis
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            AI Code Analysis
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Analyze coding solutions and review AI-generated student feedback.
          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <button
            type="button"
            onClick={() => openPublishResults()}
            disabled={isAnalyzing}
            className={secondaryButton}
          >

            <FiSend size={17} />

            Publish Results

          </button>

          <button
            type="button"
            onClick={requestBulkAnalysis}
            disabled={
              isAnalyzing ||
              pendingSubmissions.length === 0
            }
            className={primaryButton}
          >

            <FiCpu size={18} />

            Analyze All Pending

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
            AI-Assisted Code Analysis
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Review code correctness, readability, efficiency,
            complexity and programming mistakes. Faculty must
            review and approve feedback before publication.
          </p>

          <p className="mt-2 text-xs font-semibold text-[#AD4719]">
            Demo Mode: AI analysis uses predefined feedback responses.
          </p>

        </div>

      </div>

      {/* ================= ANALYSIS PROGRESS ================= */}

      {(isAnalyzing || analysisProgress === 100) && (

        <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                {isAnalyzing ? (

                  <FiRefreshCw
                    size={22}
                    className="animate-spin"
                  />

                ) : (

                  <FiCpu size={22} />

                )}

              </div>

              <div>

                <h3 className="text-sm font-semibold text-gray-800">
                  {isAnalyzing
                    ? "AI Analysis in Progress"
                    : "AI Analysis Finished"}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {analysisMessage}
                </p>

              </div>

            </div>

            <span className="text-lg font-bold text-[#AD4719]">
              {analysisProgress}%
            </span>

          </div>

          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[#F1DFD3]">

            <div
              className="h-full rounded-full bg-[#AD4719] transition-all duration-200"
              style={{
                width: `${analysisProgress}%`,
              }}
            />

          </div>

          {!isAnalyzing && (

            <button
              type="button"
              onClick={() => setAnalysisProgress(0)}
              className="mt-4 cursor-pointer text-xs text-gray-500 hover:text-[#AD4719]"
            >
              Dismiss
            </button>

          )}

        </section>

      )}

      {/* ================= ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ================= ANALYSIS OVERVIEW ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Analysis Overview
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Overall submission analysis progress.
          </p>

          <div className="my-6 flex justify-center">

            <div
              className="flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(
                  #AD4719 ${analysisCompletion}%,
                  #F1DFD3 0
                )`,
              }}
            >

              <div className="flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full bg-white">

                <span className="text-3xl font-bold text-[#AD4719]">
                  {analysisCompletion}%
                </span>

                <span className="mt-1 text-[10px] text-gray-500">
                  Analyzed
                </span>

              </div>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-3">

            <div className="rounded-lg border border-gray-200 p-3">

              <p className="text-xs text-gray-500">
                Avg. Code Quality
              </p>

              <h3 className="mt-2 text-xl font-bold text-[#AD4719]">
                {averageQuality}%
              </h3>

            </div>

            <div className="rounded-lg border border-gray-200 p-3">

              <p className="text-xs text-gray-500">
                Approved
              </p>

              <h3 className="mt-2 text-xl font-bold text-green-600">
                {approvedSubmissions.length}
              </h3>

            </div>

          </div>

        </section>

        {/* ================= QUALITY DISTRIBUTION ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Code Quality Distribution
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Quality levels of analyzed solutions.
          </p>

          <div className="mt-6 space-y-6">

            {qualityDistribution.map((item) => (

              <div key={item.label}>

                <div className="mb-2 flex justify-between text-xs">

                  <span className="text-gray-600">
                    {item.label}
                  </span>

                  <span className="font-semibold text-gray-800">
                    {item.count}
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${
                        analyzedSubmissions.length > 0
                          ? (item.count /
                              analyzedSubmissions.length) *
                            100
                          : 0
                      }%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* ================= COMMON ERRORS ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Identified Error Patterns
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Common mistakes in analyzed submissions.
          </p>

          {errorPatterns.length > 0 ? (

            <div className="mt-6 space-y-5">

              {errorPatterns.map((item) => (

                <div key={item.type}>

                  <div className="mb-2 flex justify-between text-xs">

                    <span className="flex items-center gap-2 text-gray-600">

                      <FiAlertCircle
                        size={15}
                        className="text-red-500"
                      />

                      {item.type}

                    </span>

                    <span className="font-semibold text-gray-800">
                      {item.count}
                    </span>

                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                    <div
                      className="h-full rounded-full bg-[#AD4719]"
                      style={{
                        width: `${
                          totalErrors > 0
                            ? (item.count / totalErrors) * 100
                            : 0
                        }%`,
                      }}
                    />

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="py-10 text-center">

              <FiCheckCircle
                size={30}
                className="mx-auto mb-3 text-green-600"
              />

              <p className="text-xs text-gray-500">
                No errors identified.
              </p>

            </div>

          )}

          <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4">

            <p className="text-xs text-gray-500">
              Total Identified Errors
            </p>

            <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
              {totalErrors}
            </h3>

          </div>

        </section>

      </div>

      {/* ================= ANALYSIS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Student Code Analysis
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Generate, inspect and approve coding feedback.
          </p>

          {/* ================= STATUS TABS ================= */}

          <div className="mt-5 flex gap-2 overflow-x-auto codedex-sidebar-scroll">

            {[
              {
                label: "All",
                count: submissions.length,
              },
              {
                label: "Pending Analysis",
                count: pendingSubmissions.length,
              },
              {
                label: "Pending Review",
                count: pendingReviewSubmissions.length,
              },
              {
                label: "Approved",
                count: approvedSubmissions.length,
              },
            ].map((tab) => (

              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(tab.label)}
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
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student, assessment or question..."
              aria-label="Search code analysis"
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

              <option value="All">All Assessments</option>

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
              aria-label="Filter by programming language"
            >

              <option value="All">All Languages</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="C">C</option>

            </select>

            <select
              value={qualityFilter}
              onChange={(e) =>
                setQualityFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by code quality"
            >

              <option value="All">All Quality Levels</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Average">Average</option>
              <option value="Needs Improvement">
                Needs Improvement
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
                  "Question",
                  "Language",
                  "Marks",
                  "Code Quality",
                  "Analysis Status",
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
                    analyzingIds.includes(item.id);

                  const isPublished =
                    item.publicationStatus === "Published";

                  return (

                    <tr
                      key={item.id}
                      className="border-b border-gray-100 transition-colors hover:bg-[#FFFBF8]"
                    >

                      <td className="px-5 py-4 text-gray-500">
                        {index + 1}
                      </td>

                      {/* Student */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] font-bold text-[#AD4719]">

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

                        <span className="rounded-md border border-[#EACDBB] bg-[#FFF3EB] px-3 py-1.5 text-xs font-semibold text-[#AD4719]">
                          {item.language}
                        </span>

                      </td>

                      {/* Marks */}

                      <td className="px-5 py-4 font-semibold text-gray-700">

                        {item.score}/{item.totalMarks}

                      </td>

                      {/* Quality */}

                      <td className="px-5 py-4">

                        {item.analysis ? (

                          <div>

                            <p
                              className={`
                                font-semibold
                                ${getQualityColor(
                                  item.analysis.qualityScore
                                )}
                              `}
                            >
                              {item.analysis.qualityScore}%
                            </p>

                            <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-gray-100">

                              <div
                                className={`
                                  h-full rounded-full
                                  ${getQualityBar(
                                    item.analysis.qualityScore
                                  )}
                                `}
                                style={{
                                  width: `${item.analysis.qualityScore}%`,
                                }}
                              />

                            </div>

                            <p className="mt-1 text-[10px] text-gray-500">

                              {getQualityLabel(
                                item.analysis.qualityScore
                              )}

                            </p>

                          </div>

                        ) : (

                          <span className="text-xs text-gray-400">
                            Not Analyzed
                          </span>

                        )}

                      </td>

                      {/* Status */}

                      <td className="px-5 py-4">

                        <StatusBadge
                          status={
                            isProcessing
                              ? "Analyzing"
                              : item.analysisStatus
                          }
                        />

                      </td>

                      {/* Actions */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            onClick={() => openDetails(item)}
                            title="View Analysis"
                            aria-label={`View analysis ${item.id}`}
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
                              title="Published Feedback Locked"
                              aria-label="Published feedback locked"
                              className={`${actionButton} text-gray-500`}
                            >
                              <FiLock size={15} />
                            </button>

                          ) : (

                            <>

                              <button
                                type="button"
                                disabled={isAnalyzing}
                                onClick={() =>
                                  requestAnalysis(item)
                                }
                                title={
                                  item.analysis
                                    ? "Regenerate AI Analysis"
                                    : "Generate AI Analysis"
                                }
                                aria-label={`Analyze ${item.id}`}
                                className={`
                                  ${actionButton}
                                  text-[#AD4719]
                                  hover:bg-[#FFF3EB]
                                  hover:border-[#EACDBB]
                                `}
                              >

                                {isProcessing ? (

                                  <FiRefreshCw
                                    size={16}
                                    className="animate-spin"
                                  />

                                ) : item.analysis ? (

                                  <FiRefreshCw size={16} />

                                ) : (

                                  <FiCpu size={16} />

                                )}

                              </button>

                              {item.analysis && (

                                <button
                                  type="button"
                                  disabled={isAnalyzing}
                                  onClick={() =>
                                    openReviewModal(item)
                                  }
                                  title="Review AI Feedback"
                                  aria-label={`Review ${item.id}`}
                                  className={`
                                    ${actionButton}
                                    text-green-600
                                    hover:bg-green-50
                                    hover:border-green-200
                                  `}
                                >

                                  {item.analysisStatus === "Approved"
                                    ? <FiEdit2 size={15} />
                                    : <FiCheckSquare size={16} />}

                                </button>

                              )}

                            </>

                          )}

                        </div>

                      </td>

                    </tr>

                  );

                })

              ) : (

                <tr>

                  <td colSpan={8} className="px-5 py-16 text-center">

                    <FiCpu
                      size={35}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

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
            {submissions.length} evaluated submissions

          </p>

        </div>

      </section>

      {/* ================= AI ANALYSIS DETAILS MODAL ================= */}

      {selectedSubmission && (

        <Modal
          title="AI Code Analysis Details"
          subtitle={`${selectedSubmission.id} · ${selectedSubmission.studentName}`}
          onClose={closeDetails}
        >

          {/* ================= MODAL TABS ================= */}

          <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-6">

            {[
              {
                label: "Overview",
                icon: FiClipboard,
              },
              {
                label: "Code Quality",
                icon: FiActivity,
              },
              {
                label: "Complexity",
                icon: FiLayers,
              },
              {
                label: "Errors",
                icon: FiAlertTriangle,
              },
              {
                label: "Suggestions",
                icon: FiTrendingUp,
              },
              {
                label: "Source Code",
                icon: FiCode,
              },
              {
                label: "Faculty Review",
                icon: FiCheckSquare,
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
                    ${
                      modalTab === tab.label
                        ? "border-[#AD4719] text-[#AD4719]"
                        : "border-transparent text-gray-500 hover:text-[#AD4719]"
                    }
                  `}
                >

                  <Icon size={15} />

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
                      {" · Year "}
                      {selectedSubmission.year}
                      {" · Section "}
                      {selectedSubmission.section}

                    </p>

                  </div>

                  <StatusBadge
                    status={selectedSubmission.analysisStatus}
                  />

                </div>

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
                      label: "Obtained Marks",
                      value: `${selectedSubmission.score}/${selectedSubmission.totalMarks}`,
                    },
                    {
                      label: "Execution Status",
                      value: selectedSubmission.executionStatus,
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

                {selectedSubmission.analysis ? (

                  <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#AD4719]">

                      <FiCpu size={18} />

                      AI Analysis Summary

                    </h3>

                    <p className="text-sm leading-7 text-gray-600">
                      {selectedSubmission.analysis.summary}
                    </p>

                    <p className="mt-4 text-xs text-gray-500">

                      Analyzed At:{" "}
                      {selectedSubmission.analyzedAt}

                    </p>

                  </section>

                ) : (

                  <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">

                    <FiCpu
                      size={32}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="text-sm font-semibold text-gray-800">
                      AI Analysis Pending
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      Generate analysis to view code quality and feedback.
                    </p>

                  </div>

                )}

              </>

            )}

            {/* ================= CODE QUALITY TAB ================= */}

            {modalTab === "Code Quality" &&
              selectedSubmission.analysis && (

                <>

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6 text-center">

                    <p className="text-sm text-gray-500">
                      Overall Code Quality Score
                    </p>

                    <h3
                      className={`
                        mt-3 text-5xl font-bold
                        ${getQualityColor(
                          selectedSubmission.analysis.qualityScore
                        )}
                      `}
                    >

                      {selectedSubmission.analysis.qualityScore}%

                    </h3>

                    <p className="mt-3 text-sm font-semibold text-gray-600">

                      {getQualityLabel(
                        selectedSubmission.analysis.qualityScore
                      )}

                    </p>

                    <div className="mx-auto mt-5 h-2.5 max-w-[400px] overflow-hidden rounded-full bg-[#F1DFD3]">

                      <div
                        className={`
                          h-full rounded-full
                          ${getQualityBar(
                            selectedSubmission.analysis.qualityScore
                          )}
                        `}
                        style={{
                          width: `${selectedSubmission.analysis.qualityScore}%`,
                        }}
                      />

                    </div>

                  </div>

                  <section className="rounded-xl border border-gray-200 p-5">

                    <h3 className="mb-6 text-sm font-semibold text-gray-800">
                      Quality Assessment Metrics
                    </h3>

                    <div className="space-y-6">

                      {[
                        {
                          label: "Code Correctness",
                          value: selectedSubmission.analysis.correctness,
                        },
                        {
                          label: "Readability",
                          value: selectedSubmission.analysis.readability,
                        },
                        {
                          label: "Efficiency",
                          value: selectedSubmission.analysis.efficiency,
                        },
                        {
                          label: "Coding Best Practices",
                          value: selectedSubmission.analysis.bestPractices,
                        },
                      ].map((item) => (

                        <div key={item.label}>

                          <div className="mb-2 flex justify-between text-sm">

                            <span className="text-gray-600">
                              {item.label}
                            </span>

                            <span
                              className={`
                                font-semibold
                                ${getQualityColor(item.value)}
                              `}
                            >
                              {item.value}%
                            </span>

                          </div>

                          <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                            <div
                              className={`
                                h-full rounded-full
                                ${getQualityBar(item.value)}
                              `}
                              style={{
                                width: `${item.value}%`,
                              }}
                            />

                          </div>

                        </div>

                      ))}

                    </div>

                  </section>

                  {/* Strengths */}

                  <section>

                    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                      <FiThumbsUp
                        size={18}
                        className="text-green-600"
                      />

                      Coding Strengths

                    </h3>

                    <div className="space-y-3">

                      {selectedSubmission.analysis.strengths.map(
                        (strength, index) => (

                          <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg border border-green-100 bg-green-50 p-4"
                          >

                            <FiCheckCircle
                              size={17}
                              className="mt-0.5 shrink-0 text-green-600"
                            />

                            <p className="text-sm leading-6 text-green-800">
                              {strength}
                            </p>

                          </div>

                        )
                      )}

                    </div>

                  </section>

                </>

              )}

            {/* ================= COMPLEXITY TAB ================= */}

            {modalTab === "Complexity" &&
              selectedSubmission.analysis && (

                <section>

                  <h3 className="mb-4 text-sm font-semibold text-gray-800">
                    Algorithm Complexity Analysis
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6">

                      <div className="flex items-center gap-2 text-[#AD4719]">

                        <FiClock size={20} />

                        <span className="text-sm font-semibold">
                          Time Complexity
                        </span>

                      </div>

                      <h3 className="mt-5 text-2xl font-bold text-[#AD4719]">
                        {selectedSubmission.analysis.timeComplexity}
                      </h3>

                      <p className="mt-3 text-xs leading-5 text-gray-500">
                        Estimated growth of algorithm running time.
                      </p>

                    </div>

                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-6">

                      <div className="flex items-center gap-2 text-blue-700">

                        <FiLayers size={20} />

                        <span className="text-sm font-semibold">
                          Space Complexity
                        </span>

                      </div>

                      <h3 className="mt-5 text-2xl font-bold text-blue-700">
                        {selectedSubmission.analysis.spaceComplexity}
                      </h3>

                      <p className="mt-3 text-xs leading-5 text-gray-500">
                        Estimated additional memory requirements.
                      </p>

                    </div>

                  </div>

                  <div className="mt-5 rounded-xl border border-gray-200 p-5">

                    <h3 className="mb-3 text-sm font-semibold text-gray-800">
                      Complexity Explanation
                    </h3>

                    <p className="text-sm leading-7 text-gray-600">
                      {selectedSubmission.analysis.complexityExplanation}
                    </p>

                  </div>

                </section>

              )}

            {/* ================= ERRORS TAB ================= */}

            {modalTab === "Errors" &&
              selectedSubmission.analysis && (

                <section>

                  <h3 className="mb-4 text-sm font-semibold text-gray-800">
                    Identified Programming Errors
                  </h3>

                  {selectedSubmission.analysis.errors.length > 0 ? (

                    <div className="space-y-4">

                      {selectedSubmission.analysis.errors.map(
                        (error, index) => (

                          <div
                            key={index}
                            className="overflow-hidden rounded-xl border border-red-200"
                          >

                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-red-100 bg-red-50 p-4">

                              <div className="flex items-center gap-3">

                                <FiAlertTriangle
                                  size={20}
                                  className="text-red-500"
                                />

                                <div>

                                  <h3 className="text-sm font-semibold text-red-700">
                                    {error.type}
                                  </h3>

                                  <p className="mt-1 text-xs text-red-500">
                                    Line {error.line}
                                  </p>

                                </div>

                              </div>

                              <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">

                                {error.severity} Severity

                              </span>

                            </div>

                            <div className="space-y-4 p-5">

                              <div>

                                <p className="mb-2 text-xs font-semibold text-gray-700">
                                  Error Description
                                </p>

                                <p className="text-sm leading-6 text-gray-600">
                                  {error.description}
                                </p>

                              </div>

                              <div className="rounded-lg border border-green-100 bg-green-50 p-4">

                                <p className="mb-2 text-xs font-semibold text-green-700">
                                  Recommended Solution
                                </p>

                                <p className="text-sm leading-6 text-green-800">
                                  {error.recommendation}
                                </p>

                              </div>

                            </div>

                          </div>

                        )
                      )}

                    </div>

                  ) : (

                    <div className="rounded-xl border border-green-100 bg-green-50 p-10 text-center">

                      <FiCheckCircle
                        size={40}
                        className="mx-auto mb-4 text-green-600"
                      />

                      <h3 className="font-semibold text-green-700">
                        No Errors Identified
                      </h3>

                      <p className="mt-2 text-sm text-green-600">
                        The demonstration analysis reports no coding errors.
                      </p>

                    </div>

                  )}

                  {/* ================= SKILL GAPS ================= */}

                  <div className="mt-6">

                    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                      <FiTarget
                        size={18}
                        className="text-[#AD4719]"
                      />

                      Identified Skill Gaps

                    </h3>

                    {selectedSubmission.analysis.skillGaps.length > 0 ? (

                      <div className="flex flex-wrap gap-3">

                        {selectedSubmission.analysis.skillGaps.map(
                          (skill) => (

                            <span
                              key={skill}
                              className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-700"
                            >
                              {skill}
                            </span>

                          )
                        )}

                      </div>

                    ) : (

                      <p className="rounded-lg border border-gray-200 p-4 text-sm text-gray-500">
                        No specific skill gaps were identified in this submission.
                      </p>

                    )}

                  </div>

                </section>

              )}

            {/* ================= SUGGESTIONS TAB ================= */}

            {modalTab === "Suggestions" &&
              selectedSubmission.analysis && (

                <>

                  <section>

                    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                      <FiTrendingUp
                        size={18}
                        className="text-[#AD4719]"
                      />

                      Code Improvement Suggestions

                    </h3>

                    <div className="space-y-3">

                      {selectedSubmission.analysis.improvements.map(
                        (suggestion, index) => (

                          <div
                            key={index}
                            className="flex items-start gap-3 rounded-lg border border-gray-200 p-4"
                          >

                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-xs font-bold text-[#AD4719]">
                              {index + 1}
                            </div>

                            <p className="text-sm leading-6 text-gray-600">
                              {suggestion}
                            </p>

                          </div>

                        )
                      )}

                    </div>

                  </section>

                  {/* Recommended Learning Topics */}

                  <section>

                    <h3 className="mb-4 text-sm font-semibold text-gray-800">
                      Recommended Learning Topics
                    </h3>

                    <div className="flex flex-wrap gap-3">

                      {selectedSubmission.analysis.recommendedTopics.map(
                        (topic) => (

                          <span
                            key={topic}
                            className="rounded-lg border border-[#EACDBB] bg-[#FFF8F3] px-4 py-2 text-xs font-medium text-[#AD4719]"
                          >
                            {topic}
                          </span>

                        )
                      )}

                    </div>

                  </section>

                  {/* Recommended Code */}

                  <section>

                    <h3 className="mb-2 text-sm font-semibold text-gray-800">
                      Recommended Improved Code
                    </h3>

                    <p className="mb-4 text-xs text-gray-500">
                      Reference solution for student learning.
                      The original submission remains unchanged.
                    </p>

                    <CodeViewer
                      code={selectedSubmission.analysis.correctedCode}
                      language={selectedSubmission.language}
                      onCopy={copyCode}
                    />

                  </section>

                </>

              )}

            {/* ================= SOURCE CODE TAB ================= */}

            {modalTab === "Source Code" && (

              <section>

                <h3 className="mb-2 text-sm font-semibold text-gray-800">
                  Original Student Source Code
                </h3>

                <p className="mb-4 text-xs text-gray-500">
                  Read-only source code submitted by the student.
                </p>

                <CodeViewer
                  code={selectedSubmission.sourceCode}
                  language={selectedSubmission.language}
                  onCopy={copyCode}
                />

              </section>

            )}

            {/* ================= FACULTY REVIEW TAB ================= */}

            {modalTab === "Faculty Review" && (

              <section>

                <div className="rounded-xl border border-gray-200 p-5">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <h3 className="text-sm font-semibold text-gray-800">
                      Faculty Feedback Review
                    </h3>

                    <StatusBadge
                      status={selectedSubmission.analysisStatus}
                    />

                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="rounded-lg bg-gray-50 p-4">

                      <p className="text-xs text-gray-500">
                        Reviewed By
                      </p>

                      <p className="mt-2 text-sm font-semibold text-gray-800">

                        {selectedSubmission.reviewedBy || "Not Reviewed"}

                      </p>

                    </div>

                    <div className="rounded-lg bg-gray-50 p-4">

                      <p className="text-xs text-gray-500">
                        Reviewed At
                      </p>

                      <p className="mt-2 text-sm font-semibold text-gray-800">

                        {selectedSubmission.reviewedAt || "--"}

                      </p>

                    </div>

                  </div>

                  <h4 className="mb-3 mt-5 text-xs font-semibold text-gray-700">
                    Faculty Remarks
                  </h4>

                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">

                    <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">

                      {selectedSubmission.facultyRemarks ||
                        "No faculty remarks provided."}

                    </p>

                  </div>

                </div>

                {selectedSubmission.publicationStatus === "Published" && (

                  <div className="mt-5 flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">

                    <FiLock
                      size={18}
                      className="shrink-0 text-gray-500"
                    />

                    <p className="text-xs text-gray-600">
                      Feedback has already been published and is locked from editing.
                    </p>

                  </div>

                )}

              </section>

            )}

            {/* ================= PENDING ANALYSIS PLACEHOLDER ================= */}

            {!selectedSubmission.analysis &&
              [
                "Code Quality",
                "Complexity",
                "Errors",
                "Suggestions",
              ].includes(modalTab) && (

                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 py-12 text-center">

                  <FiClock
                    size={34}
                    className="mx-auto mb-4 text-amber-500"
                  />

                  <h3 className="text-sm font-semibold text-gray-800">
                    Analysis Not Available
                  </h3>

                  <p className="mt-2 text-xs text-gray-500">
                    Generate AI analysis to access this information.
                  </p>

                </div>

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

              {selectedSubmission.publicationStatus !== "Published" &&
                !selectedSubmission.analysis && (

                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() => {

                      const submission =
                        selectedSubmission;

                      closeDetails();

                      requestAnalysis(submission);

                    }}
                    className={primaryButton}
                  >

                    <FiCpu size={17} />

                    Generate AI Analysis

                  </button>

                )}

              {selectedSubmission.publicationStatus !== "Published" &&
                selectedSubmission.analysis && (

                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() =>
                      openReviewModal(selectedSubmission)
                    }
                    className={primaryButton}
                  >

                    <FiCheckSquare size={17} />

                    Review Feedback

                  </button>

                )}

              {selectedSubmission.analysisStatus === "Approved" &&
                selectedSubmission.publicationStatus !== "Published" && (

                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() =>
                      openPublishResults(
                        selectedSubmission.assessmentId
                      )
                    }
                    className={secondaryButton}
                  >

                    <FiSend size={16} />

                    Publish Results

                    <FiArrowRight size={15} />

                  </button>

                )}

            </div>

          </div>

        </Modal>

      )}

      {/* ================= ANALYSIS CONFIRMATION MODAL ================= */}

      {analysisRequest && (

        <Modal
          title={
            analysisRequest.regenerate
              ? "Regenerate AI Analysis"
              : "Generate AI Analysis"
          }
          onClose={() => setAnalysisRequest(null)}
          width="max-w-[460px]"
        >

          <div className="p-6">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

              <FiCpu size={28} />

            </div>

            <p className="text-sm leading-6 text-gray-600">

              Generate demonstration feedback for{" "}

              <strong className="text-gray-800">
                {analysisRequest.title}
              </strong>

              ?

            </p>

            <div className="mt-4 rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">

              <p className="text-xs text-gray-500">
                Selected Submissions
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                {analysisRequest.ids.length}
              </h3>

            </div>

            {analysisRequest.regenerate && (

              <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">

                <FiAlertTriangle
                  size={18}
                  className="shrink-0 text-amber-600"
                />

                <p className="text-xs leading-5 text-amber-700">
                  Existing unpublished feedback and faculty approval
                  will be replaced. Faculty must review the feedback again.
                </p>

              </div>

            )}

            <p className="mt-4 text-xs leading-6 text-gray-500">
              This demonstration loads predefined analysis responses.
              No external AI service is called.
            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-3">

              <button
                type="button"
                onClick={() => setAnalysisRequest(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={startAnalysis}
                className={primaryButton}
              >

                <FiCpu size={17} />

                Start Analysis

              </button>

            </div>

          </div>

        </Modal>

      )}

      {/* ================= FACULTY REVIEW MODAL ================= */}

      {reviewSubmission && (

        <Modal
          title="Review AI Feedback"
          subtitle={`${reviewSubmission.id} · ${reviewSubmission.studentName}`}
          onClose={closeReviewModal}
          width="max-w-[650px]"
        >

          <div className="space-y-5 p-6">

            <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

              <h3 className="text-sm font-semibold text-gray-800">
                {reviewSubmission.questionTitle}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                {reviewSubmission.assessmentTitle}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4">

                <div>

                  <p className="text-xs text-gray-500">
                    Obtained Marks
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-[#AD4719]">

                    {reviewSubmission.score}/
                    {reviewSubmission.totalMarks}

                  </h3>

                </div>

                <div>

                  <p className="text-xs text-gray-500">
                    Code Quality
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-[#AD4719]">

                    {reviewSubmission.analysis.qualityScore}%

                  </h3>

                </div>

              </div>

            </div>

            <div>

              <h3 className="mb-3 text-sm font-semibold text-gray-800">
                AI Feedback Summary
              </h3>

              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">

                <p className="text-sm leading-6 text-gray-600">
                  {reviewSubmission.analysis.summary}
                </p>

              </div>

            </div>

            <div>

              <label
                htmlFor="facultyRemarks"
                className="mb-2 block text-sm font-medium text-gray-700"
              >

                Faculty Remarks

                <span className="ml-1 text-red-500">*</span>

              </label>

              <textarea
                id="facultyRemarks"
                value={facultyRemarks}
                onChange={(e) =>
                  setFacultyRemarks(e.target.value)
                }
                placeholder="Enter your review remarks and additional guidance for the student..."
                rows={5}
                maxLength={1000}
                className={`${inputStyle} resize-none`}
              />

              <p className="mt-2 text-right text-xs text-gray-400">
                {facultyRemarks.length}/1000
              </p>

            </div>

            <div className="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-4">

              <FiInfo
                size={18}
                className="shrink-0 text-blue-600"
              />

              <p className="text-xs leading-6 text-blue-700">
                Approving feedback confirms the faculty review.
                Students will receive approved feedback only after
                the assessment results are published.
              </p>

            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                onClick={closeReviewModal}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={returnForAnalysis}
                className={`
                  ${secondaryButton}
                  border-amber-200 text-amber-700
                  hover:bg-amber-50
                `}
              >

                <FiRefreshCw size={16} />

                Request Re-analysis

              </button>

              <button
                type="button"
                onClick={approveFeedback}
                className={primaryButton}
              >

                <FiCheckCircle size={17} />

                Approve Feedback

              </button>

            </div>

          </div>

        </Modal>

      )}

    </div>

  );
};

export default AICodeAnalysis;
