
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiClipboard,
  FiClock,
  FiCheckCircle,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiPlay,
  FiCode,
  FiAward,
  FiInfo,
  FiArrowRight,
} from "react-icons/fi";

// ================= DUMMY ASSESSMENTS =================
const initialAssessments = [
  {
    id: "ASM024",
    title: "Logical Programming Assessment",
    topic: "Loops and Conditions",
    difficulty: "Easy",
    faculty: "Ramesh Kumar",
    questions: 3,
    marks: 60,
    duration: 60,
    submitted: false,
    published: false,
    description:
      "Evaluate logical programming and problem-solving skills.",
  },
  {
    id: "ASM007",
    title: "Searching and Sorting Assessment",
    topic: "Searching and Sorting",
    difficulty: "Medium",
    faculty: "Ramesh Kumar",
    questions: 2,
    marks: 40,
    duration: 45,
    submitted: false,
    published: false,
    description:
      "Evaluate searching and sorting algorithm implementation.",
  },
  {
    id: "ASM023",
    title: "Programming Fundamentals",
    topic: "Programming Fundamentals",
    difficulty: "Easy",
    faculty: "Ramesh Kumar",
    questions: 5,
    marks: 100,
    duration: 60,
    submitted: false,
    published: false,
    description:
      "Evaluate fundamental programming concepts.",
  },
  {
    id: "ASM025",
    title: "Arrays and Strings Assessment",
    topic: "Arrays and Strings",
    difficulty: "Medium",
    faculty: "Ramesh Kumar",
    questions: 3,
    marks: 60,
    duration: 45,
    submitted: false,
    published: false,
    description:
      "Evaluate array manipulation and string processing skills.",
  },
];

// ================= COMMON INSTRUCTIONS =================

const instructions = [
  "Read every question carefully before writing your solution.",
  "Choose your programming language inside the coding workspace before writing each solution.",
  "Fullscreen mode is mandatory.",
  "Switching browser tabs or windows is prohibited.",
  "Copying, cutting and pasting are not allowed.",
  "Right-click actions are disabled.",
  "Leaving fullscreen will lock the coding workspace.",
  "Your assessment timer begins when you click Start Coding.",
  "Submit your solutions within the given duration.",
  "The assessment will be submitted automatically when the duration ends.",
  "Results will be available after faculty publication.",
];

// ================= COMMON STYLES =================

const panel =
  "rounded-xl border border-gray-200 bg-white p-5";

const inputStyle = `
  rounded-lg border border-gray-200 bg-white
  px-4 py-3 text-sm text-gray-700 outline-none
  focus:border-[#AD4719] focus:ring-2
  focus:ring-[#AD4719]/10
`;

const primaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-[#AD4719] px-5 py-3
  text-sm font-semibold text-white hover:bg-[#913A15]
  disabled:cursor-not-allowed disabled:opacity-50
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg border border-gray-200 bg-white
  px-4 py-2.5 text-sm font-medium text-gray-600
  hover:bg-[#FFF3EB] hover:text-[#AD4719]
`;

// ================= HELPER FUNCTIONS =================

const getStatus = (assessment) => {
  if (assessment.submitted) return "Completed";

  try {
    const submitted = localStorage.getItem(
      `codedex_student_2_submitted_${assessment.id}`
    );

    if (submitted) {
      return "Completed";
    }

    const attempt = JSON.parse(
      localStorage.getItem(
        `codedex_student_2_attempt_${assessment.id}`
      ) || "{}"
    );

    if (
      Number.isFinite(attempt?.startedAt) &&
      attempt.startedAt > 0
    ) {
      return "In Progress";
    }
  } catch {
    // Browser storage unavailable.
  }

  return "Available";
};

// ================= BADGE STYLES =================

const badgeStyles = {
  Available: "bg-green-50 text-green-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-gray-100 text-gray-700",
  Easy: "bg-green-50 text-green-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-red-50 text-red-600",
};

const Badge = ({ value }) => (
  <span
    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
      badgeStyles[value] || "bg-gray-100 text-gray-600"
    }`}
  >
    {value}
  </span>
);

// ================= MAIN COMPONENT =================

export default function AssignedAssessments() {
  const navigate = useNavigate();
  const location = useLocation();

  // ================= STATES =================

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [activeTab, setActiveTab] = useState("All");

  const [selectedAssessment, setSelectedAssessment] =
    useState(() =>
      initialAssessments.find(
        (item) => item.id === location.state?.assessmentId
      ) || null
    );

  const [agreed, setAgreed] = useState(false);
  const [starting, setStarting] = useState(false);

  // ================= DERIVED DATA =================

  const assessments = initialAssessments.map((item) => ({
    ...item,
    status: getStatus(item),
  }));

  const countStatus = (status) =>
    assessments.filter(
      (item) => item.status === status
    ).length;

  const stats = [
    [
      "Total Assessments",
      assessments.length,
      FiClipboard,
    ],
    [
      "Available",
      countStatus("Available"),
      FiCheckCircle,
    ],
    [
      "In Progress",
      countStatus("In Progress"),
      FiClock,
    ],
    [
      "Completed",
      countStatus("Completed"),
      FiAward,
    ],
  ];

  // ================= FILTER ASSESSMENTS =================

  const filtered = assessments.filter((item) => {
    const value = search.trim().toLowerCase();

    return (
      (
        item.title.toLowerCase().includes(value) ||
        item.id.toLowerCase().includes(value) ||
        item.topic.toLowerCase().includes(value)
      ) &&
      (
        difficulty === "All" ||
        item.difficulty === difficulty
      ) &&
      (
        activeTab === "All" ||
        item.status === activeTab
      )
    );
  });

  const clearFilters = () => {
    setSearch("");
    setDifficulty("All");
    setActiveTab("All");
  };

  // ================= MODAL HANDLERS =================

  const openDetails = (assessment) => {
    setSelectedAssessment(assessment);
    setAgreed(false);
  };

  const closeDetails = () => {
    if (starting) return;

    setSelectedAssessment(null);
    setAgreed(false);
  };

  // ================= ATTEND ASSESSMENT =================

  const attendAssessment = async () => {
    if (!selectedAssessment || starting) return;

    if (getStatus(selectedAssessment) === "Completed") {
      toast.warning("Assessment already completed.");
      return;
    }

    if (!agreed) {
      toast.warning(
        "Please accept the assessment instructions."
      );
      return;
    }

    setStarting(true);

    try {
      // Enter fullscreen mode.

      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }

      // Prevent reopening a completed assessment.

      if (getStatus(selectedAssessment) === "Completed") {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }

        toast.warning("Assessment already completed.");
        return;
      }

      // Retrieve the previously saved attempt.

      const storageKey =
        `codedex_student_2_attempt_${selectedAssessment.id}`;

      const savedAttempt = JSON.parse(
        localStorage.getItem(storageKey) || "{}"
      ) || {};

      // Preserve the original attempt start timestamp.
      // This is used internally for the duration countdown.

      const startedAt =
        Number.isFinite(savedAttempt.startedAt) &&
        savedAttempt.startedAt > 0
          ? savedAttempt.startedAt
          : Date.now();

      // Store attempt information.

      localStorage.setItem(
        storageKey,
        JSON.stringify({
          ...savedAttempt,
          startedAt,
        })
      );

      // Navigate to the coding assessment workspace.

      navigate("/student/attend-assessment", {
        state: {
          assessmentId: selectedAssessment.id,

          assessment: {
            ...selectedAssessment,
            startedAt,
          },
        },
      });

    } catch (error) {
      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => {});
      }

      toast.error(
        "Unable to start coding. Check fullscreen and browser storage permissions."
      );
    } finally {
      setStarting(false);
    }
  };

  const selectedStatus = selectedAssessment
    ? getStatus(selectedAssessment)
    : null;

  // ================= PAGE UI =================

  return (
    <div className="min-h-full w-full bg-white text-gray-800">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Assigned Assessments
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <div className="mb-7">
        <h1 className="text-3xl font-bold tracking-tight">
          Assigned Assessments
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View your assigned coding assessments and start
          solving when ready.
        </p>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-4">

        {stats.map(([label, value, Icon]) => (
          <button
            key={label}
            type="button"
            onClick={() =>
              setActiveTab(
                label === "Total Assessments"
                  ? "All"
                  : label
              )
            }
            className={`${panel} cursor-pointer text-left hover:border-[#EACDBB]`}
          >

            <div className="flex items-center justify-between gap-3">

              <div>
                <p className="text-xs text-gray-500">
                  {label}
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                  {value}
                </h2>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <Icon size={22} />
              </div>

            </div>

          </button>
        ))}

      </div>

      {/* ================= INFORMATION ================= */}

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

        <FiInfo
          size={21}
          className="shrink-0 text-[#AD4719]"
        />

        <div>
          <h3 className="text-sm font-semibold text-[#AD4719]">
            Assessment Guidelines
          </h3>

          <p className="mt-2 text-xs leading-6 text-gray-600">
            Start any available assessment at your convenience.
            Read all instructions before starting and complete
            your solutions within the specified duration.
          </p>

          <p className="mt-2 text-xs font-medium text-[#AD4719]">
            Demo Mode: Assessment records use sample data.
          </p>
        </div>

      </div>

      {/* ================= FILTER SECTION ================= */}

      <section className={`${panel} mb-7`}>

        <h2 className="text-lg font-semibold">
          My Assessments
        </h2>

        {/* STATUS TABS */}

        <div className="mt-5 flex gap-2 overflow-x-auto codedex-sidebar-scroll">

          {[
            "All",
            "Available",
            "In Progress",
            "Completed",
          ].map((tab) => (

            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-semibold ${
                activeTab === tab
                  ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                  : "border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {tab} (
                {tab === "All"
                  ? assessments.length
                  : countStatus(tab)}
              )
            </button>

          ))}

        </div>

        {/* SEARCH AND DIFFICULTY FILTER */}

        <div className="mt-5 flex flex-wrap gap-3">

          <div className="relative min-w-[220px] flex-1">

            <FiSearch
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assessment or topic..."
              aria-label="Search assessments"
              className={`${inputStyle} w-full pl-10`}
            />

          </div>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            aria-label="Filter difficulty"
            className={inputStyle}
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <button
            type="button"
            onClick={clearFilters}
            className={secondaryButton}
          >
            Clear Filters
          </button>

        </div>

      </section>

      {/* ================= ASSESSMENT CARDS ================= */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {filtered.map((item) => (

          <section
            key={item.id}
            className={`${panel} transition-all hover:border-[#EACDBB]`}
          >

            {/* ASSESSMENT TITLE */}

            <div className="flex items-start gap-3">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <FiClipboard size={24} />
              </div>

              <div className="min-w-0 flex-1">

                <h3 className="font-semibold text-gray-800">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {item.id} · {item.faculty}
                </p>

              </div>

              <Badge value={item.status} />

            </div>

            {/* DESCRIPTION */}

            <p className="mt-4 text-sm leading-6 text-gray-500">
              {item.description}
            </p>

            {/* DIFFICULTY */}

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge value={item.difficulty} />
            </div>

            {/* ASSESSMENT INFORMATION */}

            <div className="mt-5 grid grid-cols-3 gap-3">

              {[
                ["Questions", item.questions],
                ["Total Marks", item.marks],
                ["Duration", `${item.duration} Min`],
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="rounded-lg bg-gray-50 p-3"
                >

                  <p className="text-xs text-gray-500">
                    {label}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-[#AD4719]">
                    {value}
                  </h3>

                </div>

              ))}

            </div>

            {/* ACTION BUTTONS */}

            <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                onClick={() => openDetails(item)}
                className={secondaryButton}
              >
                <FiEye size={16} />
                View Details
              </button>

              {/* SOLVE OR RESUME ASSESSMENT */}

              {["Available", "In Progress"].includes(
                item.status
              ) && (

                <button
                  type="button"
                  onClick={() => openDetails(item)}
                  className={primaryButton}
                >
                  <FiCode size={16} />

                  {item.status === "In Progress"
                    ? "Resume Assessment"
                    : "Solve Assessment"}

                </button>

              )}

              {/* VIEW PUBLISHED RESULT */}

              {item.status === "Completed" &&
                item.published && (

                  <button
                    type="button"
                    onClick={() =>
                      navigate("/student/results", {
                        state: {
                          assessmentId: item.id,
                        },
                      })
                    }
                    className={primaryButton}
                  >
                    <FiAward size={16} />
                    View Result
                  </button>

                )}

              {/* RESULT PUBLICATION STATUS */}

              {item.status === "Completed" &&
                !item.published && (

                  <span className="self-center text-xs text-amber-600">
                    Awaiting result publication
                  </span>

                )}

            </div>

          </section>

        ))}

      </div>

      {/* ================= EMPTY STATE ================= */}

      {!filtered.length && (

        <div className={`${panel} py-16 text-center`}>

          <FiClipboard
            size={40}
            className="mx-auto mb-4 text-[#AD4719]"
          />

          <h3 className="font-semibold">
            No Assessments Found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            No assessments match your selected filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719] hover:underline"
          >
            Clear Filters
          </button>

        </div>

      )}

      <p className="mt-6 text-xs text-gray-500">
        Showing {filtered.length} of {assessments.length} assessments
      </p>

      {/* ================= ASSESSMENT DETAILS MODAL ================= */}

      {selectedAssessment && (

        <div
          onClick={closeDetails}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4"
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Assessment Details"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[850px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl"
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">

              <div>

                <h2 className="text-xl font-bold">
                  Assessment Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedAssessment.id}
                </p>

              </div>

              <button
                type="button"
                disabled={starting}
                onClick={closeDetails}
                aria-label="Close popup"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-800 disabled:opacity-50"
              >
                <FiX size={23} />
              </button>

            </div>

            <div className="space-y-6 p-6">

              {/* ASSESSMENT OVERVIEW */}

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <h3 className="text-lg font-bold">
                    {selectedAssessment.title}
                  </h3>

                  <Badge value={selectedStatus} />

                </div>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {selectedAssessment.description}
                </p>

              </div>

              {/* ================= ASSESSMENT INFORMATION ================= */}

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                {[
                  [
                    "Faculty",
                    selectedAssessment.faculty,
                  ],
                  [
                    "Topic",
                    selectedAssessment.topic,
                  ],
                  [
                    "Difficulty",
                    selectedAssessment.difficulty,
                  ],
                  [
                    "Questions",
                    selectedAssessment.questions,
                  ],
                  [
                    "Total Marks",
                    selectedAssessment.marks,
                  ],
                  [
                    "Duration",
                    `${selectedAssessment.duration} Minutes`,
                  ],
                ].map(([label, value]) => (

                  <div
                    key={label}
                    className="rounded-lg border border-gray-200 p-4"
                  >

                    <p className="text-xs text-gray-500">
                      {label}
                    </p>

                    <p className="mt-2 text-sm font-semibold">
                      {value}
                    </p>

                  </div>

                ))}

              </div>

              {/* ================= INSTRUCTIONS ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 font-semibold">
                  <FiClipboard className="text-[#AD4719]" />
                  Assessment Instructions
                </h3>

                <div className="space-y-3">

                  {instructions.map((instruction, index) => (

                    <div
                      key={instruction}
                      className="flex items-start gap-3 rounded-lg border border-gray-100 p-3"
                    >

                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-xs font-bold text-[#AD4719]">
                        {index + 1}
                      </div>

                      <p className="text-sm leading-6 text-gray-600">
                        {instruction}
                      </p>

                    </div>

                  ))}

                </div>

              </section>

              {/* ================= ACCEPT INSTRUCTIONS ================= */}

              {["Available", "In Progress"].includes(
                selectedStatus
              ) && (

                <>

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

                    <p className="flex items-center gap-2 text-sm font-semibold text-[#AD4719]">
                      <FiClock size={18} />
                      Assessment Duration
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-[#AD4719]">
                      {selectedAssessment.duration} Minutes
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-500">

                      {selectedStatus === "In Progress"
                        ? "Resume your existing attempt. Your timer will not reset."
                        : "Your duration countdown starts when you click Start Coding."}

                    </p>

                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">

                    <input
                      type="checkbox"
                      checked={agreed}
                      disabled={starting}
                      onChange={(e) =>
                        setAgreed(e.target.checked)
                      }
                      className="mt-1 h-4 w-4 accent-[#AD4719]"
                    />

                    <span className="text-sm leading-6 text-gray-700">
                      I have read and understood the assessment
                      instructions and agree to follow the
                      assessment rules.
                    </span>

                  </label>

                </>

              )}

              {/* ================= MODAL FOOTER ================= */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  disabled={starting}
                  onClick={closeDetails}
                  className={`${secondaryButton} disabled:opacity-50`}
                >
                  Close
                </button>

                {/* START OR RESUME CODING */}

                {["Available", "In Progress"].includes(
                  selectedStatus
                ) && (

                  <button
                    type="button"
                    disabled={!agreed || starting}
                    onClick={attendAssessment}
                    className={primaryButton}
                  >

                    <FiPlay size={17} />

                    {starting
                      ? "Opening Workspace..."
                      : selectedStatus === "In Progress"
                        ? "Resume Coding"
                        : "Start Coding"}

                    <FiArrowRight size={16} />

                  </button>

                )}

                {/* PUBLISHED RESULTS */}

                {selectedStatus === "Completed" &&
                  selectedAssessment.published && (

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/student/results", {
                          state: {
                            assessmentId:
                              selectedAssessment.id,
                          },
                        })
                      }
                      className={primaryButton}
                    >
                      <FiAward size={17} />
                      View Result
                    </button>

                  )}

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
