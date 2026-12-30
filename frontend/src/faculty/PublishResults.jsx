
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiSend,
  FiClipboard,
  FiUsers,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiDownload,
  FiInfo,
  FiAlertTriangle,
  FiLock,
  FiCpu,
  FiTerminal,
  FiAward,
  FiCheckSquare,
  FiTrendingUp,
} from "react-icons/fi";

// ================= DUMMY ASSESSMENTS =================

const assessments = [
  {
    id: "ASM001",
    title: "Python Fundamentals Assessment",
    language: "Python",
    date: "25/11/2026",
    status: "Completed",
    totalMarks: 100,
    passingPercentage: 40,

    questions: [
      {
        id: "Q001",
        title: "Array Sum",
        marks: 20,
      },
      {
        id: "Q002",
        title: "Even or Odd Number",
        marks: 20,
      },
      {
        id: "Q003",
        title: "Student Grade Calculation",
        marks: 20,
      },
      {
        id: "Q004",
        title: "List Element Counting",
        marks: 20,
      },
      {
        id: "Q005",
        title: "String Manipulation",
        marks: 20,
      },
    ],
  },

  {
    id: "ASM004",
    title: "Python Searching and Sorting",
    language: "Python",
    date: "28/11/2026",
    status: "Completed",
    totalMarks: 100,
    passingPercentage: 40,

    questions: [
      {
        id: "Q006",
        title: "Linear Search",
        marks: 20,
      },
      {
        id: "Q007",
        title: "Binary Search",
        marks: 20,
      },
      {
        id: "Q008",
        title: "Bubble Sort",
        marks: 15,
      },
      {
        id: "Q009",
        title: "Selection Sort",
        marks: 15,
      },
      {
        id: "Q010",
        title: "First Occurrence",
        marks: 15,
      },
      {
        id: "Q011",
        title: "Insertion Sort",
        marks: 15,
      },
    ],
  },
];

// ================= DUMMY STUDENT RESULTS =================

const initialResults = [
  {
    id: "RES001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    assessmentId: "ASM001",

    publicationStatus: "Published",
    publishedAt: "25/11/2026 12:00 PM",
    publishedBy: "Ramesh Kumar",

    facultyRemarks:
      "Good overall performance. Improve Python conditional statement syntax.",

    questions: [
      {
        questionId: "Q001",
        submissionId: "SUB001",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 92,
      },
      {
        questionId: "Q002",
        submissionId: "SUB003",
        score: 0,
        evaluationStatus: "Evaluated",
        executionStatus: "Compilation Error",
        analysisStatus: "Approved",
        qualityScore: 40,
      },
      {
        questionId: "Q003",
        submissionId: "SUB005",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 90,
      },
      {
        questionId: "Q004",
        submissionId: "SUB006",
        score: 15,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 80,
      },
      {
        questionId: "Q005",
        submissionId: "SUB007",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 95,
      },
    ],
  },

  {
    id: "RES002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assessmentId: "ASM004",

    publicationStatus: "Not Published",
    publishedAt: null,
    publishedBy: null,

    facultyRemarks:
      "Practice searching algorithms and handling boundary conditions.",

    questions: [
      {
        questionId: "Q006",
        submissionId: "SUB002",
        score: 10,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Pending Review",
        qualityScore: 68,
      },
      {
        questionId: "Q007",
        submissionId: "SUB004",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Pending Analysis",
        qualityScore: null,
      },
      {
        questionId: "Q008",
        submissionId: "SUB008",
        score: 15,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 85,
      },
      {
        questionId: "Q009",
        submissionId: "SUB009",
        score: 10,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 72,
      },
      {
        questionId: "Q010",
        submissionId: "SUB010",
        score: 15,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 86,
      },
      {
        questionId: "Q011",
        submissionId: "SUB011",
        score: 10,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 70,
      },
    ],
  },

  {
    id: "RES003",
    studentName: "Kiran Reddy",
    rollNumber: "26CSE007",
    department: "CSE",
    year: "1",
    section: "A",
    assessmentId: "ASM001",

    publicationStatus: "Not Published",
    publishedAt: null,
    publishedBy: null,

    facultyRemarks:
      "Excellent performance in Python fundamentals.",

    questions: [
      {
        questionId: "Q001",
        submissionId: "SUB012",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 95,
      },
      {
        questionId: "Q002",
        submissionId: "SUB013",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 92,
      },
      {
        questionId: "Q003",
        submissionId: "SUB014",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 90,
      },
      {
        questionId: "Q004",
        submissionId: "SUB015",
        score: 15,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 80,
      },
      {
        questionId: "Q005",
        submissionId: "SUB016",
        score: 15,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 82,
      },
    ],
  },

  {
    id: "RES004",
    studentName: "Vijay Kumar",
    rollNumber: "26CSE009",
    department: "CSE",
    year: "1",
    section: "B",
    assessmentId: "ASM004",

    publicationStatus: "Not Published",
    publishedAt: null,
    publishedBy: null,

    facultyRemarks:
      "Improve searching and sorting concepts through regular practice.",

    questions: [
      {
        questionId: "Q006",
        submissionId: "SUB017",
        score: 5,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 45,
      },
      {
        questionId: "Q007",
        submissionId: "SUB018",
        score: 0,
        evaluationStatus: "Evaluated",
        executionStatus: "Compilation Error",
        analysisStatus: "Approved",
        qualityScore: 35,
      },
      {
        questionId: "Q008",
        submissionId: "SUB019",
        score: 10,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 60,
      },
      {
        questionId: "Q009",
        submissionId: "SUB020",
        score: 5,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 50,
      },
      {
        questionId: "Q010",
        submissionId: "SUB021",
        score: 5,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 48,
      },
      {
        questionId: "Q011",
        submissionId: "SUB022",
        score: 5,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 42,
      },
    ],
  },

  {
    id: "RES005",
    studentName: "Anjali Sharma",
    rollNumber: "26CSE008",
    department: "CSE",
    year: "1",
    section: "A",
    assessmentId: "ASM001",

    publicationStatus: "Not Published",
    publishedAt: null,
    publishedBy: null,

    facultyRemarks: "",

    questions: [
      {
        questionId: "Q001",
        submissionId: "SUB023",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 90,
      },
      {
        questionId: "Q002",
        submissionId: "SUB024",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 88,
      },
      {
        questionId: "Q003",
        submissionId: "SUB025",
        score: 15,
        evaluationStatus: "Evaluated",
        executionStatus: "Wrong Answer",
        analysisStatus: "Approved",
        qualityScore: 78,
      },
      {
        questionId: "Q004",
        submissionId: "SUB026",
        score: null,
        evaluationStatus: "Pending",
        executionStatus: "Pending",
        analysisStatus: "Pending Analysis",
        qualityScore: null,
      },
      {
        questionId: "Q005",
        submissionId: "SUB027",
        score: 20,
        evaluationStatus: "Evaluated",
        executionStatus: "Accepted",
        analysisStatus: "Approved",
        qualityScore: 91,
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

const getAssessment = (id) =>
  assessments.find((item) => item.id === id);

const getResultDetails = (result) => {

  const assessment = getAssessment(
    result.assessmentId
  );

  const questionDetails = assessment.questions.map(
    (question) => {

      const submission = result.questions.find(
        (item) =>
          item.questionId === question.id
      );

      return {
        ...question,
        ...submission,
        questionId: question.id,
        title: question.title,
        marks: question.marks,
        score: submission?.score ?? null,
        evaluationStatus:
          submission?.evaluationStatus || "Pending",
        executionStatus:
          submission?.executionStatus || "Pending",
        analysisStatus:
          submission?.analysisStatus || "Pending Analysis",
      };
    }
  );

  const evaluatedCount = questionDetails.filter(
    (item) =>
      item.evaluationStatus === "Evaluated" &&
      Number.isFinite(item.score) &&
      item.score >= 0 &&
      item.score <= item.marks
  ).length;

  const approvedCount = questionDetails.filter(
    (item) => item.analysisStatus === "Approved"
  ).length;

  const totalQuestions =
    questionDetails.length;

  const evaluationComplete =
    totalQuestions > 0 &&
    evaluatedCount === totalQuestions;

  const analysisComplete =
    totalQuestions > 0 &&
    approvedCount === totalQuestions;

  const obtainedMarks = questionDetails.reduce(
    (sum, item) =>
      sum +
      (
        item.evaluationStatus === "Evaluated" &&
        Number.isFinite(item.score)
          ? Math.max(0, Math.min(item.score, item.marks))
          : 0
      ),
    0
  );

  const percentage =
    assessment.totalMarks > 0
      ? (
          obtainedMarks /
          assessment.totalMarks
        ) * 100
      : 0;

  const outcome = !evaluationComplete
    ? "Pending"
    : percentage >= assessment.passingPercentage
      ? "Pass"
      : "Fail";

  const qualityScores = questionDetails
    .map((item) => item.qualityScore)
    .filter((value) => Number.isFinite(value));

  const averageQuality =
    qualityScores.length > 0
      ? Math.round(
          qualityScores.reduce(
            (sum, score) => sum + score,
            0
          ) / qualityScores.length
        )
      : null;

  const readyToPublish =
    assessment.status === "Completed" &&
    evaluationComplete &&
    analysisComplete &&
    result.publicationStatus !== "Published";

  let status = "Pending Evaluation";

  if (result.publicationStatus === "Published") {

    status = "Published";

  } else if (
    evaluationComplete &&
    !analysisComplete
  ) {

    status = "Pending AI Review";

  } else if (readyToPublish) {

    status = "Ready to Publish";
  }

  return {
    ...result,
    assessment,
    questionDetails,
    totalQuestions,
    evaluatedCount,
    approvedCount,
    evaluationComplete,
    analysisComplete,
    obtainedMarks,
    percentage,
    outcome,
    averageQuality,
    readyToPublish,
    status,
  };
};

// ================= STATUS STYLES =================

const getStatusStyle = (status) => {

  switch (status) {

    case "Published":
    case "Pass":
    case "Approved":
    case "Evaluated":
    case "Accepted":
      return "bg-green-50 text-green-700";

    case "Ready to Publish":
      return "bg-blue-50 text-blue-700";

    case "Pending AI Review":
    case "Pending Review":
      return "bg-purple-50 text-purple-700";

    case "Pending Evaluation":
    case "Pending Analysis":
    case "Pending":
    case "Not Published":
      return "bg-amber-50 text-amber-700";

    case "Fail":
    case "Wrong Answer":
    case "Compilation Error":
    case "Runtime Error":
      return "bg-red-50 text-red-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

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

// ================= MAIN COMPONENT =================

const PublishResults = () => {

  const navigate = useNavigate();

  const location = useLocation();

  // ================= STATES =================

  const [results, setResults] =
    useState(initialResults);

  const [search, setSearch] =
    useState("");

  const [assessmentFilter, setAssessmentFilter] =
    useState(
      assessments.some(
        (item) =>
          item.id === location.state?.assessmentId
      )
        ? location.state.assessmentId
        : "All"
    );

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [outcomeFilter, setOutcomeFilter] =
    useState("All");

  const [activeTab, setActiveTab] =
    useState("All");

  const [selectedResultId, setSelectedResultId] =
    useState(null);

  const [modalTab, setModalTab] =
    useState("Overview");

  const [publishRequest, setPublishRequest] =
    useState(null);

  const [confirmationChecked, setConfirmationChecked] =
    useState(false);

  const [remarks, setRemarks] =
    useState("");

  // ================= DERIVED DATA =================

  const resultRows = results.map(
    getResultDetails
  );

  const selectedResult = resultRows.find(
    (item) => item.id === selectedResultId
  );

  const readyResults = resultRows.filter(
    (item) => item.readyToPublish
  );

  const publishedResults = resultRows.filter(
    (item) => item.status === "Published"
  );

  const pendingEvaluationResults =
    resultRows.filter(
      (item) =>
        item.status === "Pending Evaluation"
    );

  const pendingAIResults = resultRows.filter(
    (item) =>
      item.status === "Pending AI Review"
  );

  const completedResults = resultRows.filter(
    (item) => item.evaluationComplete
  );

  const passedResults = completedResults.filter(
    (item) => item.outcome === "Pass"
  );

  const failedResults = completedResults.filter(
    (item) => item.outcome === "Fail"
  );

  const averagePercentage =
    completedResults.length > 0
      ? Math.round(
          completedResults.reduce(
            (sum, item) =>
              sum + item.percentage,
            0
          ) / completedResults.length
        )
      : 0;

  const passPercentage =
    completedResults.length > 0
      ? Math.round(
          (passedResults.length /
            completedResults.length) * 100
        )
      : 0;

  const publicationProgress =
    results.length > 0
      ? Math.round(
          (publishedResults.length /
            results.length) * 100
        )
      : 0;

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Total Student Results",
      value: results.length,
      icon: FiUsers,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Ready to Publish",
      value: readyResults.length,
      icon: FiSend,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Published Results",
      value: publishedResults.length,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Pending Evaluation",
      value: pendingEvaluationResults.length,
      icon: FiClock,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Pending AI Review",
      value: pendingAIResults.length,
      icon: FiCpu,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
  ];

  // ================= FILTER RESULTS =================

  const filteredResults = resultRows.filter(
    (item) => {

      const value =
        search.trim().toLowerCase();

      const matchesSearch =
        item.studentName.toLowerCase().includes(value) ||
        item.rollNumber.toLowerCase().includes(value) ||
        item.assessment.title.toLowerCase().includes(value) ||
        item.id.toLowerCase().includes(value);

      const matchesAssessment =
        assessmentFilter === "All" ||
        item.assessmentId === assessmentFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        item.department === departmentFilter;

      const matchesOutcome =
        outcomeFilter === "All" ||
        item.outcome === outcomeFilter;

      const matchesTab =
        activeTab === "All" ||
        item.status === activeTab;

      return (
        matchesSearch &&
        matchesAssessment &&
        matchesDepartment &&
        matchesOutcome &&
        matchesTab
      );
    }
  );

  const eligibleFilteredResults =
    filteredResults.filter(
      (item) => item.readyToPublish
    );

  const clearFilters = () => {

    setSearch("");

    setAssessmentFilter("All");

    setDepartmentFilter("All");

    setOutcomeFilter("All");

    setActiveTab("All");
  };

  // ================= VIEW RESULT =================

  const openResultDetails = (result) => {

    setSelectedResultId(result.id);

    setModalTab("Overview");
  };

  const closeResultDetails = () => {

    setSelectedResultId(null);

    setModalTab("Overview");
  };

  // ================= INDIVIDUAL PUBLICATION =================

  const requestPublish = (result) => {

    if (
      result.publicationStatus === "Published"
    ) {

      toast.info(
        "This result has already been published."
      );

      return;
    }

    if (!result.evaluationComplete) {

      toast.warning(
        "Complete all question evaluations before publishing."
      );

      return;
    }

    if (!result.analysisComplete) {

      toast.warning(
        "Complete AI feedback approval before publishing."
      );

      return;
    }

    if (!result.readyToPublish) {

      toast.warning(
        "This result is not eligible for publication."
      );

      return;
    }

    closeResultDetails();

    setPublishRequest({
      type: "Individual",
      ids: [result.id],
      title: result.studentName,
    });

    setConfirmationChecked(false);

    setRemarks(result.facultyRemarks || "");
  };

  // ================= BULK PUBLICATION =================

  const requestBulkPublish = () => {

    if (eligibleFilteredResults.length === 0) {

      toast.warning(
        "No eligible results available in the selected filters."
      );

      return;
    }

    setPublishRequest({
      type: "Bulk",
      ids: eligibleFilteredResults.map(
        (item) => item.id
      ),
      title:
        assessmentFilter === "All"
          ? "Eligible Student Results"
          : getAssessment(assessmentFilter).title,
    });

    setConfirmationChecked(false);

    setRemarks("");
  };

  // ================= ASSESSMENT-WISE PUBLICATION =================

  const publishAssessmentResults = (
    assessmentId
  ) => {

    const eligible = readyResults.filter(
      (item) =>
        item.assessmentId === assessmentId
    );

    if (eligible.length === 0) {

      toast.info(
        "No results are ready for publication in this assessment."
      );

      return;
    }

    setPublishRequest({
      type: "Bulk",
      ids: eligible.map((item) => item.id),
      title: getAssessment(assessmentId).title,
    });

    setConfirmationChecked(false);

    setRemarks("");
  };

  // ================= CLOSE CONFIRMATION =================

  const closePublishModal = () => {

    setPublishRequest(null);

    setConfirmationChecked(false);

    setRemarks("");
  };

  // ================= CONFIRM PUBLICATION =================

  const confirmPublish = () => {

    if (!publishRequest) return;

    if (!confirmationChecked) {

      toast.warning(
        "Confirm that the selected results have been verified."
      );

      return;
    }

    const eligible = resultRows.filter(
      (item) =>
        publishRequest.ids.includes(item.id) &&
        item.readyToPublish
    );

    if (eligible.length === 0) {

      toast.error(
        "No eligible results remain for publication."
      );

      closePublishModal();

      return;
    }

    const eligibleIds = new Set(
      eligible.map((item) => item.id)
    );

    const publishedAt =
      new Date().toLocaleString("en-IN");

    setResults((prev) =>
      prev.map((item) => {

        if (
          !eligibleIds.has(item.id) ||
          item.publicationStatus === "Published"
        ) {
          return item;
        }

        return {
          ...item,

          publicationStatus: "Published",

          publishedAt,

          publishedBy: "Ramesh Kumar",

          facultyRemarks:
            remarks.trim() ||
            item.facultyRemarks,
        };
      })
    );

    toast.success(
      `${eligible.length} student result(s) published successfully.`
    );

    closePublishModal();
  };

  // ================= NAVIGATE TO CODE EVALUATION =================

  const openCodeEvaluation = (
    result = null
  ) => {

    const pendingQuestion =
      result?.questionDetails.find(
        (item) =>
          item.evaluationStatus !== "Evaluated"
      );

    navigate("/faculty/code-evaluation", {
      state: {
        submissionId:
          pendingQuestion?.submissionId || null,
      },
    });
  };

  // ================= NAVIGATE TO AI ANALYSIS =================

  const openAIAnalysis = (
    result = null
  ) => {

    const pendingQuestion =
      result?.questionDetails.find(
        (item) =>
          item.evaluationStatus === "Evaluated" &&
          item.analysisStatus !== "Approved"
      );

    navigate("/faculty/ai-code-analysis", {
      state: {
        submissionId:
          pendingQuestion?.submissionId || null,
      },
    });
  };

  // ================= CSV EXPORT =================

  const exportResults = () => {

    if (filteredResults.length === 0) {

      toast.warning(
        "No results available for export."
      );

      return;
    }

    const escapeCSV = (value) => {

      let text = String(value ?? "");

      if (
        /^[\s]*[=+\-@]/.test(text) ||
        /^[\t\r\n]/.test(text)
      ) {

        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const headers = [
      "Result ID",
      "Student Name",
      "Roll Number",
      "Department",
      "Year",
      "Section",
      "Assessment",
      "Obtained Marks",
      "Total Marks",
      "Percentage",
      "Outcome",
      "Evaluation Completion",
      "AI Feedback Approval",
      "Publication Status",
      "Published At",
    ];

    const rows = filteredResults.map(
      (item) => [
        item.id,
        item.studentName,
        item.rollNumber,
        item.department,
        item.year,
        item.section,
        item.assessment.title,
        item.evaluationComplete
          ? item.obtainedMarks
          : "Incomplete",
        item.assessment.totalMarks,
        item.evaluationComplete
          ? item.percentage.toFixed(2)
          : "",
        item.outcome,
        `${item.evaluatedCount}/${item.totalQuestions}`,
        `${item.approvedCount}/${item.totalQuestions}`,
        item.publicationStatus,
        item.publishedAt || "",
      ]
    );

    const csv = [
      headers,
      ...rows,
    ]
      .map(
        (row) =>
          row.map(escapeCSV).join(",")
      )
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      "CODEDEX_Student_Results.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );

    toast.success(
      "Student results export initiated."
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
          Publish Results
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Publish Results
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Verify evaluated assessments and publish student results.
          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <button
            type="button"
            onClick={exportResults}
            className={secondaryButton}
          >

            <FiDownload size={17} />

            Export Results

          </button>

          <button
            type="button"
            onClick={requestBulkPublish}
            disabled={
              eligibleFilteredResults.length === 0
            }
            className={primaryButton}
          >

            <FiSend size={17} />

            Publish Eligible Results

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

      {/* ================= PUBLICATION GUIDELINES ================= */}

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

        <FiInfo
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#AD4719]">
            Result Publication Guidelines
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Results can be published only after the assessment
            is completed, all coding questions are evaluated
            and AI-generated feedback is approved by faculty.
            Published results cannot be modified through this module.
          </p>

          <p className="mt-2 text-xs font-semibold text-[#AD4719]">
            Demo Mode: Publication updates local sample records only.
          </p>

        </div>

      </div>

      {/* ================= RESULT ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ================= PUBLICATION PROGRESS ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Publication Progress
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Overall student result publication status.
          </p>

          <div className="my-6 flex justify-center">

            <div
              className="flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(
                  #AD4719 ${publicationProgress}%,
                  #F1DFD3 0
                )`,
              }}
            >

              <div className="flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full bg-white">

                <h3 className="text-3xl font-bold text-[#AD4719]">
                  {publicationProgress}%
                </h3>

                <p className="mt-1 text-[10px] text-gray-500">
                  Published
                </p>

              </div>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-3">

            <div className="rounded-lg border border-gray-200 p-3">

              <p className="text-xs text-gray-500">
                Published
              </p>

              <h3 className="mt-2 text-xl font-bold text-green-600">
                {publishedResults.length}
              </h3>

            </div>

            <div className="rounded-lg border border-gray-200 p-3">

              <p className="text-xs text-gray-500">
                Remaining
              </p>

              <h3 className="mt-2 text-xl font-bold text-amber-600">
                {results.length - publishedResults.length}
              </h3>

            </div>

          </div>

        </section>

        {/* ================= PASS AND FAIL ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Result Distribution
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Outcomes of completed evaluations.
          </p>

          <div className="mt-6 space-y-5">

            {[
              {
                label: "Passed",
                value: passedResults.length,
                color: "bg-green-500",
              },
              {
                label: "Failed",
                value: failedResults.length,
                color: "bg-red-500",
              },
              {
                label: "Pending Evaluation",
                value: pendingEvaluationResults.length,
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
                        results.length > 0
                          ? (
                              item.value /
                              results.length
                            ) * 100
                          : 0
                      }%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

          <div className="mt-6 rounded-lg border border-green-100 bg-green-50 p-4">

            <p className="text-xs text-green-700">
              Overall Pass Percentage
            </p>

            <h3 className="mt-2 text-2xl font-bold text-green-700">
              {passPercentage}%
            </h3>

          </div>

        </section>

        {/* ================= PERFORMANCE SUMMARY ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <h2 className="text-base font-semibold text-gray-800">
            Performance Summary
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Aggregate student assessment performance.
          </p>

          <div className="mt-5 space-y-4">

            <div className="flex items-center justify-between rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">

              <div>

                <p className="text-xs text-gray-500">
                  Average Percentage
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                  {averagePercentage}%
                </h3>

              </div>

              <FiTrendingUp
                size={25}
                className="text-[#AD4719]"
              />

            </div>

            <div className="rounded-lg border border-gray-200 p-4">

              <p className="text-xs text-gray-500">
                Highest Completed Score
              </p>

              <h3 className="mt-2 text-2xl font-bold text-gray-800">

                {completedResults.length > 0
                  ? Math.max(
                      ...completedResults.map(
                        (item) => item.percentage
                      )
                    ).toFixed(0)
                  : 0}%

              </h3>

            </div>

            <p className="flex items-center gap-2 text-xs text-gray-500">

              <FiAward
                size={16}
                className="text-[#AD4719]"
              />

              Passing threshold: 40% in both sample assessments.

            </p>

          </div>

        </section>

      </div>

      {/* ================= ASSESSMENT-WISE OVERVIEW ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <h2 className="text-lg font-semibold text-gray-800">
          Assessment-wise Publication
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Monitor publication readiness for individual assessments.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">

          {assessments.map((assessment) => {

            const assessmentResults =
              resultRows.filter(
                (item) =>
                  item.assessmentId === assessment.id
              );

            const publishedCount =
              assessmentResults.filter(
                (item) =>
                  item.status === "Published"
              ).length;

            const readyCount =
              assessmentResults.filter(
                (item) =>
                  item.readyToPublish
              ).length;

            const progress =
              assessmentResults.length > 0
                ? Math.round(
                    (publishedCount /
                      assessmentResults.length) * 100
                  )
                : 0;

            return (

              <div
                key={assessment.id}
                className="rounded-xl border border-gray-200 p-5 transition-all hover:border-[#EACDBB]"
              >

                <div className="flex items-start gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                    <FiClipboard size={22} />

                  </div>

                  <div className="flex-1">

                    <h3 className="text-sm font-semibold text-gray-800">
                      {assessment.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">

                      {assessment.id} · {assessment.language}

                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Conducted On: {assessment.date}
                    </p>

                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Completed
                  </span>

                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">

                  {[
                    {
                      label: "Total Results",
                      value: assessmentResults.length,
                    },
                    {
                      label: "Ready",
                      value: readyCount,
                    },
                    {
                      label: "Published",
                      value: publishedCount,
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="rounded-lg bg-gray-50 p-3"
                    >

                      <p className="text-[11px] text-gray-500">
                        {item.label}
                      </p>

                      <h3 className="mt-2 text-xl font-bold text-[#AD4719]">
                        {item.value}
                      </h3>

                    </div>

                  ))}

                </div>

                <div className="mt-5">

                  <div className="mb-2 flex justify-between text-xs">

                    <span className="text-gray-500">
                      Publication Progress
                    </span>

                    <span className="font-semibold text-[#AD4719]">
                      {progress}%
                    </span>

                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#F1DFD3]">

                    <div
                      className="h-full rounded-full bg-[#AD4719] transition-all duration-300"
                      style={{
                        width: `${progress}%`,
                      }}
                    />

                  </div>

                </div>

                <div className="mt-5 flex flex-wrap gap-3">

                  <button
                    type="button"
                    onClick={() => {

                      setAssessmentFilter(assessment.id);

                      setSearch("");

                      setDepartmentFilter("All");

                      setOutcomeFilter("All");

                      setActiveTab("All");

                    }}
                    className={secondaryButton}
                  >

                    <FiEye size={15} />

                    View Results

                  </button>

                  <button
                    type="button"
                    disabled={readyCount === 0}
                    onClick={() =>
                      publishAssessmentResults(
                        assessment.id
                      )
                    }
                    className={primaryButton}
                  >

                    <FiSend size={15} />

                    Publish Ready ({readyCount})

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      </section>

      {/* ================= STUDENT RESULTS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Student Assessment Results
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review marks and manage student result publication.
          </p>

          {/* ================= STATUS TABS ================= */}

          <div className="mt-5 flex gap-2 overflow-x-auto codedex-sidebar-scroll">

            {[
              {
                label: "All",
                count: results.length,
              },
              {
                label: "Ready to Publish",
                count: readyResults.length,
              },
              {
                label: "Published",
                count: publishedResults.length,
              },
              {
                label: "Pending Evaluation",
                count: pendingEvaluationResults.length,
              },
              {
                label: "Pending AI Review",
                count: pendingAIResults.length,
              },
            ].map((tab) => (

              <button
                key={tab.label}
                type="button"
                onClick={() =>
                  setActiveTab(tab.label)
                }
                className={`
                  flex shrink-0 cursor-pointer
                  items-center gap-2 rounded-lg border
                  px-4 py-2.5 text-xs font-semibold
                  transition-all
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
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search student, roll number or assessment..."
              aria-label="Search student results"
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

              {assessments.map((item) => (

                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.title}
                </option>

              ))}

            </select>

            <select
              value={departmentFilter}
              onChange={(e) =>
                setDepartmentFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by department"
            >

              <option value="All">
                All Departments
              </option>

              {[...new Set(
                results.map(
                  (item) => item.department
                )
              )].map((department) => (

                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>

              ))}

            </select>

            <select
              value={outcomeFilter}
              onChange={(e) =>
                setOutcomeFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by result outcome"
            >

              <option value="All">
                All Outcomes
              </option>

              <option value="Pass">
                Pass
              </option>

              <option value="Fail">
                Fail
              </option>

              <option value="Pending">
                Pending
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
                  "Assessment",
                  "Marks",
                  "Percentage",
                  "Outcome",
                  "Publication",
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

              {filteredResults.length > 0 ? (

                filteredResults.map((item, index) => (

                  <tr
                    key={item.id}
                    className="border-b border-gray-100 transition-colors hover:bg-[#FFFBF8]"
                  >

                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* ================= STUDENT ================= */}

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

                          <p className="mt-1 text-[10px] text-gray-400">

                            {item.department} · Year{" "}
                            {item.year} - {item.section}

                          </p>

                        </div>

                      </div>

                    </td>

                    {/* ================= ASSESSMENT ================= */}

                    <td className="px-5 py-4">

                      <p
                        title={item.assessment.title}
                        className="max-w-[210px] truncate font-medium text-gray-800"
                      >
                        {item.assessment.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">

                        {item.assessmentId} ·{" "}
                        {item.assessment.language}

                      </p>

                    </td>

                    {/* ================= MARKS ================= */}

                    <td className="px-5 py-4">

                      {item.evaluationComplete ? (

                        <span className="font-semibold text-gray-800">

                          {item.obtainedMarks}/
                          {item.assessment.totalMarks}

                        </span>

                      ) : (

                        <span className="text-xs text-amber-600">
                          Incomplete
                        </span>

                      )}

                    </td>

                    {/* ================= PERCENTAGE ================= */}

                    <td className="px-5 py-4">

                      {item.evaluationComplete ? (

                        <div>

                          <p className="font-semibold text-[#AD4719]">
                            {item.percentage.toFixed(0)}%
                          </p>

                          <div className="mt-2 h-1.5 w-20 overflow-hidden rounded-full bg-gray-100">

                            <div
                              className={`
                                h-full rounded-full
                                ${
                                  item.outcome === "Pass"
                                    ? "bg-green-500"
                                    : "bg-red-500"
                                }
                              `}
                              style={{
                                width: `${item.percentage}%`,
                              }}
                            />

                          </div>

                        </div>

                      ) : (

                        <span className="text-gray-400">
                          --
                        </span>

                      )}

                    </td>

                    {/* ================= OUTCOME ================= */}

                    <td className="px-5 py-4">

                      <StatusBadge
                        status={item.outcome}
                      />

                    </td>

                    {/* ================= PUBLICATION STATUS ================= */}

                    <td className="px-5 py-4">

                      <StatusBadge
                        status={item.status}
                      />

                    </td>

                    {/* ================= ACTIONS ================= */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            openResultDetails(item)
                          }
                          title="View Result"
                          aria-label={`View result ${item.id}`}
                          className={`
                            ${actionButton}
                            text-blue-600 hover:bg-blue-50
                            hover:border-blue-200
                          `}
                        >

                          <FiEye size={16} />

                        </button>

                        {item.status === "Published" ? (

                          <button
                            type="button"
                            disabled
                            title="Result Already Published"
                            aria-label="Published result locked"
                            className={`${actionButton} text-gray-500`}
                          >

                            <FiLock size={15} />

                          </button>

                        ) : item.readyToPublish ? (

                          <button
                            type="button"
                            onClick={() =>
                              requestPublish(item)
                            }
                            title="Publish Result"
                            aria-label={`Publish result ${item.id}`}
                            className={`
                              ${actionButton}
                              text-green-600
                              hover:bg-green-50
                              hover:border-green-200
                            `}
                          >

                            <FiSend size={16} />

                          </button>

                        ) : !item.evaluationComplete ? (

                          <button
                            type="button"
                            onClick={() =>
                              openCodeEvaluation(item)
                            }
                            title="Complete Evaluation"
                            aria-label={`Complete evaluation ${item.id}`}
                            className={`
                              ${actionButton}
                              text-amber-600
                              hover:bg-amber-50
                              hover:border-amber-200
                            `}
                          >

                            <FiTerminal size={16} />

                          </button>

                        ) : (

                          <button
                            type="button"
                            onClick={() =>
                              openAIAnalysis(item)
                            }
                            title="Complete AI Review"
                            aria-label={`Complete AI review ${item.id}`}
                            className={`
                              ${actionButton}
                              text-purple-600
                              hover:bg-purple-50
                              hover:border-purple-200
                            `}
                          >

                            <FiCpu size={16} />

                          </button>

                        )}

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan={8}
                    className="px-5 py-16 text-center"
                  >

                    <FiClipboard
                      size={35}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Results Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      No student results match the selected filters.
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

            Showing {filteredResults.length} of{" "}
            {results.length} student results

          </p>

        </div>

      </section>

      {/* ================= RESULT DETAILS MODAL ================= */}

      {selectedResult && (

        <Modal
          title="Student Result Details"
          subtitle={`${selectedResult.id} · ${selectedResult.studentName}`}
          onClose={closeResultDetails}
        >

          {/* ================= MODAL TABS ================= */}

          <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-6">

            {[
              {
                label: "Overview",
                icon: FiClipboard,
              },
              {
                label: "Question-wise Marks",
                icon: FiAward,
              },
              {
                label: "Publication Checklist",
                icon: FiCheckSquare,
              },
              {
                label: "Faculty Remarks",
                icon: FiInfo,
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

                  <Icon size={16} />

                  {tab.label}

                </button>

              );

            })}

          </div>

          <div className="space-y-6 p-6">

            {/* ================= OVERVIEW TAB ================= */}

            {modalTab === "Overview" && (

              <>

                <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#AD4719] text-2xl font-bold text-white">

                    {selectedResult.studentName.charAt(0)}

                  </div>

                  <div className="flex-1">

                    <h3 className="text-lg font-bold text-gray-800">
                      {selectedResult.studentName}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {selectedResult.rollNumber}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">

                      {selectedResult.department}
                      {" · Year "}
                      {selectedResult.year}
                      {" · Section "}
                      {selectedResult.section}

                    </p>

                  </div>

                  <StatusBadge
                    status={selectedResult.status}
                  />

                </div>

                {/* ================= ASSESSMENT INFORMATION ================= */}

                <section>

                  <h3 className="mb-4 text-sm font-semibold text-gray-800">
                    Assessment Information
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    {[
                      {
                        label: "Assessment",
                        value:
                          selectedResult.assessment.title,
                      },
                      {
                        label: "Programming Language",
                        value:
                          selectedResult.assessment.language,
                      },
                      {
                        label: "Assessment Date",
                        value:
                          selectedResult.assessment.date,
                      },
                      {
                        label: "Total Questions",
                        value:
                          selectedResult.totalQuestions,
                      },
                      {
                        label: "Total Marks",
                        value:
                          selectedResult.assessment.totalMarks,
                      },
                      {
                        label: "Passing Percentage",
                        value:
                          `${selectedResult.assessment.passingPercentage}%`,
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

                {/* ================= SCORE SUMMARY ================= */}

                <section>

                  <h3 className="mb-4 text-sm font-semibold text-gray-800">
                    Result Summary
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {[
                      {
                        label: "Obtained Marks",
                        value:
                          selectedResult.evaluationComplete
                            ? `${selectedResult.obtainedMarks}/${selectedResult.assessment.totalMarks}`
                            : "Pending",
                        color: "text-[#AD4719]",
                      },
                      {
                        label: "Percentage",
                        value:
                          selectedResult.evaluationComplete
                            ? `${selectedResult.percentage.toFixed(0)}%`
                            : "--",
                        color: "text-[#AD4719]",
                      },
                      {
                        label: "Average Code Quality",
                        value:
                          selectedResult.averageQuality !== null
                            ? `${selectedResult.averageQuality}%`
                            : "--",
                        color: "text-blue-600",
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

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-4">

                    <span className="text-sm font-medium text-gray-600">
                      Final Result Outcome
                    </span>

                    <StatusBadge
                      status={selectedResult.outcome}
                    />

                  </div>

                </section>

              </>

            )}

            {/* ================= QUESTION-WISE MARKS ================= */}

            {modalTab === "Question-wise Marks" && (

              <section>

                <h3 className="text-sm font-semibold text-gray-800">
                  Individual Question Evaluation
                </h3>

                <p className="mb-5 mt-1 text-xs text-gray-500">
                  Review marks, execution status and AI feedback approval.
                </p>

                <div className="space-y-4">

                  {selectedResult.questionDetails.map(
                    (question, index) => (

                      <div
                        key={question.questionId}
                        className="overflow-hidden rounded-xl border border-gray-200"
                      >

                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 p-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF3EB] text-xs font-bold text-[#AD4719]">

                              {index + 1}

                            </div>

                            <div>

                              <h3 className="text-sm font-semibold text-gray-800">
                                {question.title}
                              </h3>

                              <p className="mt-1 text-xs text-gray-400">

                                {question.submissionId ||
                                  "No Submission"}

                              </p>

                            </div>

                          </div>

                          <span className="font-semibold text-[#AD4719]">

                            {question.score ?? "--"}/
                            {question.marks} Marks

                          </span>

                        </div>

                        <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-3">

                          <div>

                            <p className="mb-2 text-xs text-gray-500">
                              Evaluation Status
                            </p>

                            <StatusBadge
                              status={question.evaluationStatus}
                            />

                          </div>

                          <div>

                            <p className="mb-2 text-xs text-gray-500">
                              Execution Status
                            </p>

                            <StatusBadge
                              status={question.executionStatus}
                            />

                          </div>

                          <div>

                            <p className="mb-2 text-xs text-gray-500">
                              AI Feedback Status
                            </p>

                            <StatusBadge
                              status={question.analysisStatus}
                            />

                          </div>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </section>

            )}

            {/* ================= PUBLICATION CHECKLIST ================= */}

            {modalTab === "Publication Checklist" && (

              <section>

                <h3 className="mb-2 text-sm font-semibold text-gray-800">
                  Publication Readiness Checklist
                </h3>

                <p className="mb-5 text-xs text-gray-500">
                  All mandatory requirements must be satisfied.
                </p>

                <div className="space-y-4">

                  {[
                    {
                      label: "Assessment Completed",
                      description:
                        "The scheduled assessment has ended.",
                      completed:
                        selectedResult.assessment.status === "Completed",
                    },
                    {
                      label: "Code Evaluation Completed",
                      description:
                        `${selectedResult.evaluatedCount} of ${selectedResult.totalQuestions} questions evaluated.`,
                      completed:
                        selectedResult.evaluationComplete,
                    },
                    {
                      label: "AI Feedback Approved",
                      description:
                        `${selectedResult.approvedCount} of ${selectedResult.totalQuestions} question feedback records approved.`,
                      completed:
                        selectedResult.analysisComplete,
                    },
                    {
                      label: "Final Marks Calculated",
                      description:
                        "All required question scores are available.",
                      completed:
                        selectedResult.evaluationComplete,
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className={`
                        flex items-start gap-4
                        rounded-xl border p-5
                        ${
                          item.completed
                            ? "border-green-100 bg-green-50"
                            : "border-amber-200 bg-amber-50"
                        }
                      `}
                    >

                      {item.completed ? (

                        <FiCheckCircle
                          size={23}
                          className="shrink-0 text-green-600"
                        />

                      ) : (

                        <FiAlertTriangle
                          size={23}
                          className="shrink-0 text-amber-600"
                        />

                      )}

                      <div className="flex-1">

                        <h3 className="text-sm font-semibold text-gray-800">
                          {item.label}
                        </h3>

                        <p className="mt-2 text-xs leading-5 text-gray-600">
                          {item.description}
                        </p>

                      </div>

                      <span className="text-xs font-semibold text-gray-600">

                        {item.completed
                          ? "Completed"
                          : "Pending"}

                      </span>

                    </div>

                  ))}

                </div>

                {/* ================= PUBLICATION INFORMATION ================= */}

                {selectedResult.publicationStatus === "Published" ? (

                  <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">

                    <h3 className="flex items-center gap-2 text-sm font-semibold text-green-700">

                      <FiCheckCircle size={19} />

                      Result Published

                    </h3>

                    <p className="mt-3 text-xs text-green-700">
                      Published By: {selectedResult.publishedBy}
                    </p>

                    <p className="mt-2 text-xs text-green-700">
                      Published At: {selectedResult.publishedAt}
                    </p>

                  </div>

                ) : selectedResult.readyToPublish ? (

                  <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">

                    <h3 className="flex items-center gap-2 text-sm font-semibold text-green-700">

                      <FiCheckCircle size={19} />

                      Ready for Publication

                    </h3>

                    <p className="mt-2 text-xs leading-6 text-green-700">
                      All mandatory publication requirements have been completed.
                    </p>

                  </div>

                ) : (

                  <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">

                    <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-700">

                      <FiAlertTriangle size={19} />

                      Publication Blocked

                    </h3>

                    <p className="mt-2 text-xs leading-6 text-amber-700">
                      Complete pending evaluation and feedback approval
                      before publishing this result.
                    </p>

                  </div>

                )}

              </section>

            )}

            {/* ================= FACULTY REMARKS ================= */}

            {modalTab === "Faculty Remarks" && (

              <section>

                <h3 className="mb-3 text-sm font-semibold text-gray-800">
                  Faculty Result Remarks
                </h3>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">

                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-gray-600">

                    {selectedResult.facultyRemarks ||
                      "No faculty remarks provided."}

                  </p>

                </div>

                {selectedResult.publicationStatus === "Published" && (

                  <div className="mt-5 flex items-center gap-3 rounded-lg border border-gray-200 p-4">

                    <FiLock
                      size={18}
                      className="shrink-0 text-gray-500"
                    />

                    <p className="text-xs text-gray-600">
                      Published results and remarks are locked.
                    </p>

                  </div>

                )}

              </section>

            )}

            {/* ================= MODAL FOOTER ================= */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                onClick={closeResultDetails}
                className={secondaryButton}
              >
                Close
              </button>

              {selectedResult.readyToPublish && (

                <button
                  type="button"
                  onClick={() =>
                    requestPublish(selectedResult)
                  }
                  className={primaryButton}
                >

                  <FiSend size={17} />

                  Publish Result

                </button>

              )}

              {selectedResult.publicationStatus !== "Published" &&
                !selectedResult.evaluationComplete && (

                  <button
                    type="button"
                    onClick={() =>
                      openCodeEvaluation(selectedResult)
                    }
                    className={primaryButton}
                  >

                    <FiTerminal size={17} />

                    Complete Evaluation

                  </button>

                )}

              {selectedResult.publicationStatus !== "Published" &&
                selectedResult.evaluationComplete &&
                !selectedResult.analysisComplete && (

                  <button
                    type="button"
                    onClick={() =>
                      openAIAnalysis(selectedResult)
                    }
                    className={primaryButton}
                  >

                    <FiCpu size={17} />

                    Complete AI Review

                  </button>

                )}

            </div>

          </div>

        </Modal>

      )}

      {/* ================= PUBLISH CONFIRMATION MODAL ================= */}

      {publishRequest && (

        <Modal
          title="Confirm Result Publication"
          subtitle="Review the selected results before publishing."
          onClose={closePublishModal}
          width="max-w-[650px]"
        >

          <div className="space-y-5 p-6">

            <div className="flex items-start gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                <FiSend size={27} />

              </div>

              <div>

                <h3 className="text-sm font-semibold text-gray-800">
                  {publishRequest.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-500">

                  Publish the selected student results?
                  Published results are locked from further modifications.

                </p>

              </div>

            </div>

            {/* ================= SELECTED RESULTS ================= */}

            <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

              <p className="text-xs text-gray-500">
                Selected Student Results
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                {publishRequest.ids.length}
              </h3>

            </div>

            <div className="max-h-[220px] space-y-3 overflow-y-auto hide-scrollbar">

              {resultRows
                .filter(
                  (item) =>
                    publishRequest.ids.includes(item.id)
                )
                .map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 p-4"
                  >

                    <div>

                      <p className="text-sm font-semibold text-gray-800">
                        {item.studentName}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.rollNumber}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.assessment.title}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="font-semibold text-[#AD4719]">

                        {item.obtainedMarks}/
                        {item.assessment.totalMarks}

                      </p>

                      <div className="mt-2">

                        <StatusBadge
                          status={item.outcome}
                        />

                      </div>

                    </div>

                  </div>

                ))}

            </div>

            {/* ================= FACULTY REMARKS ================= */}

            <div>

              <label
                htmlFor="publicationRemarks"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Faculty Remarks (Optional)
              </label>

              <textarea
                id="publicationRemarks"
                value={remarks}
                onChange={(e) =>
                  setRemarks(e.target.value)
                }
                placeholder="Enter additional remarks for the selected results..."
                rows={3}
                maxLength={1000}
                className={`${inputStyle} resize-none`}
              />

              <p className="mt-2 text-xs text-gray-400">

                {publishRequest.type === "Bulk"
                  ? "Entered remarks will apply to all selected results. Leave blank to retain existing remarks."
                  : "Leave blank to retain the existing remarks."}

              </p>

            </div>

            {/* ================= CONFIRMATION ================= */}

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">

              <input
                type="checkbox"
                checked={confirmationChecked}
                onChange={(e) =>
                  setConfirmationChecked(e.target.checked)
                }
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#AD4719]"
              />

              <span className="text-xs leading-6 text-amber-800">
                I confirm that the selected marks, evaluation
                results and AI feedback have been verified
                and are ready for publication.
              </span>

            </label>

            {/* ================= MODAL BUTTONS ================= */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                onClick={closePublishModal}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={!confirmationChecked}
                onClick={confirmPublish}
                className={primaryButton}
              >

                <FiSend size={17} />

                Confirm Publication

              </button>

            </div>

          </div>

        </Modal>

      )}

    </div>

  );
};

export default PublishResults;
