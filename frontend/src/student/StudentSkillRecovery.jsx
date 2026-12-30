
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiTarget, FiRefreshCw, FiCheckCircle, FiClock,
  FiTrendingUp, FiChevronRight, FiCode, FiPlay,
  FiEye, FiX, FiSave, FiSend, FiAlertTriangle,
  FiBookOpen, FiCalendar, FiInfo, FiArrowRight,
} from "react-icons/fi";

// ================= DUMMY RECOVERY ASSESSMENTS =================

const recoveries = [
  {
    id: "REC001",
    title: "Searching Algorithms Recovery",
    topic: "Searching and Sorting",
    language: "Python",
    faculty: "Ramesh Kumar",
    previousScore: 48,
    targetScore: 60,
    recoveryScore: null,
    assignedDate: "2026-11-29",
    dueDate: "2026-12-05",
    duration: 45,
    status: "Assigned",
    instructions: "Practice linear and binary search before attempting.",
    questions: [
      {
        id: "RQ001",
        title: "Find the Target Element",
        difficulty: "Easy",
        marks: 20,
        description: "Find the first occurrence of a target element in an array. Print its index or -1 if it is not present.",
        inputFormat: "First line: space-separated integers.\nSecond line: target.",
        outputFormat: "Print the zero-based index or -1.",
        cases: [
          ["10 20 30 40 50\n30", "2"],
          ["10 20 30\n50", "-1"],
          ["10\n10", "0"],
        ],
      },
      {
        id: "RQ002",
        title: "Binary Search Implementation",
        difficulty: "Medium",
        marks: 20,
        description: "Find the target element in a sorted array of distinct integers using binary search.",
        inputFormat: "First line: sorted array.\nSecond line: target.",
        outputFormat: "Print the target index or -1.",
        cases: [
          ["1 3 5 7 9\n5", "2"],
          ["2 4 6 8\n10", "-1"],
          ["15\n15", "0"],
        ],
      },
      {
        id: "RQ003",
        title: "Sort Student Marks",
        difficulty: "Easy",
        marks: 20,
        description: "Sort the given student marks in ascending order using a sorting algorithm.",
        inputFormat: "Space-separated integer marks.",
        outputFormat: "Print the sorted marks separated by spaces.",
        cases: [
          ["85 45 90 65 75", "45 65 75 85 90"],
          ["50 20 30", "20 30 50"],
          ["90 90 80", "80 90 90"],
        ],
      },
    ],
  },
];

// ================= STYLES =================

const panel = "rounded-xl border border-gray-200 bg-white p-5";

const primary =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15] disabled:cursor-not-allowed disabled:opacity-50";

const secondary =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719] disabled:opacity-50";

const starterCode = "# Write your solution here\n";
const storageKey = "codedex_student_2_recovery_attempts";

// ================= HELPERS =================

const readAttempts = () => {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
};

const dueTime = item =>
  new Date(`${item.dueDate}T23:59:59.999+05:30`).getTime();

const formatDate = date =>
  new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

const formatTimer = milliseconds => {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));

  return [
    Math.floor(seconds / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ].map(value => String(value).padStart(2, "0")).join(":");
};

const Badge = ({ value }) => (
  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
    value === "Completed" || value === "Recovered"
      ? "bg-green-50 text-green-700"
      : value === "Assigned"
        ? "bg-blue-50 text-blue-700"
        : value === "Overdue"
          ? "bg-red-50 text-red-600"
          : "bg-amber-50 text-amber-700"
  }`}>
    {value}
  </span>
);

const ProgressBar = ({ label, score, color = "bg-[#AD4719]" }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold">{score}%</span>
    </div>
    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div className={`h-full rounded-full ${color}`}
        style={{ width: `${Math.max(0, Math.min(100, score))}%` }} />
    </div>
  </div>
);

const Modal = ({ title, onClose, children, width = "max-w-[850px]" }) => (
  <div onClick={onClose}
    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">
    <div role="dialog" aria-modal="true" aria-label={title}
      onClick={e => e.stopPropagation()}
      className={`w-full ${width} max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl`}>
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
        <h2 className="text-xl font-bold">{title}</h2>
        <button onClick={onClose} aria-label="Close popup"
          className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50">
          <FiX size={23} />
        </button>
      </div>
      {children}
    </div>
  </div>
);

// ================= MAIN COMPONENT =================

export default function StudentSkillRecovery() {
  const navigate = useNavigate();
  const location = useLocation();

  const [attempts, setAttempts] = useState(readAttempts);
  const [now, setNow] = useState(Date.now());
  const [filter, setFilter] = useState("All");

  const [selected, setSelected] = useState(() =>
    recoveries.find(item => item.id === location.state?.recoveryId) || null
  );

  const [activeRecovery, setActiveRecovery] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [caseIndex, setCaseIndex] = useState(0);
  const [output, setOutput] = useState("");
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);

  // ================= TIMER =================

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const saveAttempts = next => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setAttempts(next);
      return true;
    } catch {
      toast.error("Unable to save recovery progress.");
      return false;
    }
  };

  // ================= RECOVERY STATUS =================

  const getStatus = item => {
    if (item.status === "Completed") return "Completed";

    const attempt = attempts[item.id];

    if (attempt?.submittedAt) return "Pending Evaluation";
    if (attempt) return "In Progress";
    if (now > dueTime(item)) return "Overdue";

    return "Assigned";
  };

  const getDeadline = item => Math.min(
    attempts[item.id]?.startedAt + item.duration * 60000,
    dueTime(item)
  );

  const currentAttempt = activeRecovery
    ? attempts[activeRecovery.id]
    : null;

  const remainingTime = activeRecovery && currentAttempt
    ? Math.max(0, getDeadline(activeRecovery) - now)
    : 0;

  const currentQuestion = activeRecovery?.questions[questionIndex];

  const currentCode = currentQuestion
    ? currentAttempt?.codes?.[currentQuestion.id] ?? starterCode
    : "";

  const locked = !currentAttempt ||
    Boolean(currentAttempt.submittedAt) ||
    remainingTime <= 0;

  const isAnswered = (question, attempt) => {
    const code = attempt?.codes?.[question.id]?.trim();
    return Boolean(code && code !== starterCode.trim());
  };

  const answeredCount = activeRecovery
    ? activeRecovery.questions.filter(q => isAnswered(q, currentAttempt)).length
    : 0;

  // ================= SUBMISSION =================

  const submitRecovery = (item, automatic = false) => {
    const attempt = attempts[item.id];

    if (!attempt || attempt.submittedAt) return false;

    const next = {
      ...attempts,
      [item.id]: {
        ...attempt,
        submittedAt: new Date().toISOString(),
        submissionType: automatic ? "Automatic" : "Manual",
        evaluationStatus: "Pending",
        recoveryScore: null,
        answers: item.questions.map(q => ({
          questionId: q.id,
          sourceCode: attempt.codes?.[q.id] || "",
          totalMarks: q.marks,
        })),
      },
    };

    if (!saveAttempts(next)) return false;

    setActiveRecovery(null);
    setConfirmSubmit(false);
    setConfirmExit(false);

    toast.success(automatic
      ? "Time ended. Recovery assessment submitted locally."
      : "Recovery assessment submitted locally.");

    return true;
  };

  // Automatically submit expired attempts while this page is open.

  useEffect(() => {
    const expired = recoveries.find(item =>
      attempts[item.id] &&
      !attempts[item.id].submittedAt &&
      now >= getDeadline(item)
    );

    if (expired) {
      submitRecovery(expired, true);
    }
  }, [now, attempts]);

  // ================= START RECOVERY =================

  const openDetails = item => {
    setSelected(item);
    setAgreed(false);
  };

  const startRecovery = item => {
    if (!agreed) {
      toast.warning("Please accept the recovery instructions.");
      return;
    }

    if (attempts[item.id]?.submittedAt || item.status === "Completed") {
      toast.warning("This recovery assessment is already submitted.");
      return;
    }

    if (Date.now() >= dueTime(item)) {
      toast.error("The recovery assessment deadline has ended.");
      return;
    }

    if (attempts[item.id]) {
      if (Date.now() >= getDeadline(item)) {
        submitRecovery(item, true);
        setSelected(null);
        return;
      }
    } else {
      const next = {
        ...attempts,
        [item.id]: {
          startedAt: Date.now(),
          codes: {},
          submittedAt: null,
        },
      };

      if (!saveAttempts(next)) return;
    }

    setNow(Date.now());
    setActiveRecovery(item);
    setSelected(null);
    setQuestionIndex(0);
    setCaseIndex(0);
    setOutput("");
    setConfirmSubmit(false);
    setConfirmExit(false);
  };

  // ================= CODE EDITOR =================

  const updateCode = value => {
    if (locked || Date.now() >= getDeadline(activeRecovery)) return;

    saveAttempts({
      ...attempts,
      [activeRecovery.id]: {
        ...currentAttempt,
        codes: {
          ...currentAttempt.codes,
          [currentQuestion.id]: value,
        },
      },
    });

    setOutput("");
  };

  const changeQuestion = index => {
    setQuestionIndex(index);
    setCaseIndex(0);
    setOutput("");
  };

  const runCode = () => {
    if (locked) return;

    if (!isAnswered(currentQuestion, currentAttempt)) {
      toast.warning("Write your solution first.");
      return;
    }

    setOutput(
      `Input:\n${currentQuestion.cases[caseIndex][0]}\n\n` +
      "Execution Status: Not Evaluated\n\n" +
      "Actual code execution requires backend integration."
    );

    toast.info("Demo test input prepared.");
  };

  // ================= STATISTICS =================

  const completed = recoveries.filter(
    item => getStatus(item) === "Completed"
  );

  const scored = completed.filter(
    item => Number.isFinite(item.recoveryScore)
  );

  const recovered = scored.filter(
    item => item.recoveryScore >= item.targetScore
  );

  const averageImprovement = scored.length
    ? Math.round(scored.reduce(
        (sum, item) => sum + item.recoveryScore - item.previousScore,
        0
      ) / scored.length)
    : null;

  const stats = [
    ["Assigned Recoveries", recoveries.length, FiBookOpen],
    ["In Progress", recoveries.filter(item => getStatus(item) === "In Progress").length, FiClock],
    ["Pending Evaluation", recoveries.filter(item => getStatus(item) === "Pending Evaluation").length, FiTarget],
    ["Recovered Topics", recovered.length, FiCheckCircle],
    ["Average Improvement", averageImprovement === null ? "--" : `${averageImprovement} pts`, FiTrendingUp],
  ];

  const filtered = recoveries.filter(
    item => filter === "All" || getStatus(item) === filter
  );

  return (
    <div className="min-h-full bg-white text-gray-800">

      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Skill Recovery</span>
      </div>

      {/* ================= HEADER ================= */}

      <h1 className="text-3xl font-bold">Skill Recovery Assessment</h1>

      <p className="mb-7 mt-2 text-sm text-gray-500">
        Complete targeted assessments to overcome your programming skill gaps.
      </p>

      {/* ================= STATISTICS ================= */}

      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-5">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className={panel}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-gray-500">{label}</p>
                <h2 className="mt-3 text-2xl font-bold">{value}</h2>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= INFORMATION ================= */}

      <section className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <FiInfo size={22} className="shrink-0 text-[#AD4719]" />
        <div>
          <h2 className="font-semibold text-[#AD4719]">
            Personalized Skill Recovery
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Your faculty assigns recovery assessments based on identified
            weak topics. Reach the required target score through focused practice.
          </p>
          <button onClick={() => navigate("/student/skill-gaps")}
            className={`${secondary} mt-4`}>
            View My Skill Gaps <FiArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* ================= RECOVERY PROCESS ================= */}

      <section className={`${panel} mb-7`}>
        <h2 className="mb-5 font-semibold">Skill Recovery Process</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Identify Skill Gap", "Review weak programming topics.", FiTarget],
            ["Practice Questions", "Improve related programming concepts.", FiCode],
            ["Attend Recovery", "Complete the assigned coding assessment.", FiRefreshCw],
            ["Track Improvement", "Review evaluated recovery scores.", FiTrendingUp],
          ].map(([title, description, Icon], index) => (
            <div key={title} className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="rounded-lg bg-[#FFF3EB] p-3 text-[#AD4719]">
                  <Icon size={22} />
                </div>
                <span className="text-xs font-semibold text-gray-400">
                  STEP {index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-gray-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FILTERS ================= */}

      <div className="mb-6 flex flex-wrap gap-2">
        {["All", "Assigned", "In Progress", "Pending Evaluation", "Completed", "Overdue"].map(item => (
          <button key={item} onClick={() => setFilter(item)}
            className={`cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-semibold ${
              filter === item
                ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                : "border-gray-200 text-gray-500"
            }`}>
            {item}
          </button>
        ))}
      </div>

      {/* ================= RECOVERY CARDS ================= */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {filtered.map(item => {
          const status = getStatus(item);

          return (
            <section key={item.id} className={`${panel} hover:border-[#EACDBB]`}>
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#FFF3EB] p-3 text-[#AD4719]">
                  <FiRefreshCw size={23} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.id} · {item.language} · {item.faculty}
                  </p>
                </div>

                <Badge value={status} />
              </div>

              <p className="mt-4 text-sm text-gray-600">{item.topic}</p>

              <div className="my-5 grid grid-cols-3 gap-3">
                {[
                  ["Previous Score", `${item.previousScore}%`],
                  ["Target Score", `${item.targetScore}%`],
                  ["Recovery Score", item.recoveryScore === null ? "--" : `${item.recoveryScore}%`],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">{label}</p>
                    <h3 className="mt-2 text-xl font-bold text-[#AD4719]">{value}</h3>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <ProgressBar label="Previous Skill Score"
                  score={item.previousScore} color="bg-orange-500" />
                <ProgressBar label="Required Target"
                  score={item.targetScore} color="bg-green-500" />
              </div>

              <div className="mt-5 space-y-3 rounded-lg bg-gray-50 p-4 text-xs text-gray-600">
                <p className="flex items-center gap-2">
                  <FiCalendar className="text-[#AD4719]" />
                  Assigned: {formatDate(item.assignedDate)}
                </p>
                <p className="flex items-center gap-2">
                  <FiCalendar className="text-[#AD4719]" />
                  Due: {formatDate(item.dueDate)}
                </p>
                <p className="flex items-center gap-2">
                  <FiClock className="text-[#AD4719]" />
                  Duration: {item.duration} Minutes
                </p>
                <p className="flex items-center gap-2">
                  <FiBookOpen className="text-[#AD4719]" />
                  {item.questions.length} Questions ·{" "}
                  {item.questions.reduce((sum, q) => sum + q.marks, 0)} Marks
                </p>
              </div>

              {status === "Pending Evaluation" && (
                <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                  Submitted locally. Awaiting backend evaluation and faculty review.
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                <button onClick={() => openDetails(item)} className={secondary}>
                  <FiEye size={16} /> View Details
                </button>

                {["Assigned", "In Progress"].includes(status) && (
                  <button onClick={() => openDetails(item)} className={primary}>
                    <FiPlay size={16} />
                    {status === "In Progress" ? "Resume Recovery" : "Start Recovery"}
                  </button>
                )}

                <button onClick={() => navigate("/student/practice-questions", {
                  state: { topic: item.topic },
                })} className={secondary}>
                  <FiCode size={16} /> Practice Topic
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {!filtered.length && (
        <div className={`${panel} py-14 text-center`}>
          <FiTarget size={38} className="mx-auto mb-4 text-[#AD4719]" />
          <h3 className="font-semibold">No Recovery Assessments Found</h3>
          <p className="mt-2 text-sm text-gray-500">
            No records match your selected status.
          </p>
        </div>
      )}

      {/* ================= RECOVERY HISTORY ================= */}

      <section className="mt-7 overflow-hidden rounded-xl border border-gray-200">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold">Recovery Improvement History</h2>
          <p className="mt-1 text-xs text-gray-500">
            Compare original scores with evaluated recovery scores.
          </p>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                {["Topic", "Previous", "Target", "Recovery Score", "Improvement", "Outcome"].map(label => (
                  <th key={label} className="px-5 py-4">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scored.map(item => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="px-5 py-4">{item.topic}</td>
                  <td className="px-5 py-4">{item.previousScore}%</td>
                  <td className="px-5 py-4">{item.targetScore}%</td>
                  <td className="px-5 py-4">{item.recoveryScore}%</td>
                  <td className="px-5 py-4">{item.recoveryScore - item.previousScore} pts</td>
                  <td className="px-5 py-4">
                    <Badge value={item.recoveryScore >= item.targetScore
                      ? "Recovered" : "Needs Practice"} />
                  </td>
                </tr>
              ))}

              {!scored.length && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">
                    No evaluated recovery results available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= DETAILS MODAL ================= */}

      {selected && (
        <Modal title="Recovery Assessment Details"
          onClose={() => setSelected(null)}>

          <div className="space-y-5 p-6">

            <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold">{selected.title}</h3>
                <Badge value={getStatus(selected)} />
              </div>
              <p className="mt-3 text-sm text-gray-600">
                {selected.topic} · {selected.language}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ["Previous Score", `${selected.previousScore}%`],
                ["Target Score", `${selected.targetScore}%`],
                ["Required Improvement", `${selected.targetScore - selected.previousScore} pts`],
                ["Duration", `${selected.duration} Minutes`],
                ["Questions", selected.questions.length],
                ["Due Date", formatDate(selected.dueDate)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-gray-200 p-4">
                  <p className="text-xs text-gray-500">{label}</p>
                  <h3 className="mt-2 text-sm font-semibold">{value}</h3>
                </div>
              ))}
            </div>

            <section className={panel}>
              <h3 className="mb-4 font-semibold">Assessment Instructions</h3>

              <div className="space-y-3">
                {[
                  selected.instructions,
                  "Complete the questions using the assigned language.",
                  "Use the provided public test cases.",
                  "Your code is saved locally while typing.",
                  "The timer continues even if you leave the page.",
                  "Submit before your attempt timer or due date expires.",
                  "Actual scores require backend evaluation.",
                ].map((text, index) => (
                  <p key={index} className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                    {index + 1}. {text}
                  </p>
                ))}
              </div>
            </section>

            {["Assigned", "In Progress"].includes(getStatus(selected)) && (
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">
                <input type="checkbox" checked={agreed}
                  onChange={e => setAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#AD4719]" />
                <span className="text-sm text-gray-600">
                  I have read and understood the recovery assessment instructions.
                </span>
              </label>
            )}

            <div className="flex justify-end gap-3">
              <button onClick={() => setSelected(null)} className={secondary}>
                Close
              </button>

              {["Assigned", "In Progress"].includes(getStatus(selected)) && (
                <button disabled={!agreed} onClick={() => startRecovery(selected)}
                  className={primary}>
                  <FiPlay size={16} /> Start / Resume Recovery
                </button>
              )}
            </div>

          </div>
        </Modal>
      )}

      {/* ================= CODING WORKSPACE ================= */}

      {activeRecovery && currentQuestion && (
        <Modal title={activeRecovery.title}
          width="max-w-[1250px]"
          onClose={() => setConfirmExit(true)}>

          <div className="space-y-5 p-5">

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
              <div>
                <p className="text-xs text-gray-500">Time Remaining</p>
                <h3 className={`mt-1 font-mono text-2xl font-bold ${
                  remainingTime < 300000 ? "text-red-600" : "text-[#AD4719]"
                }`}>
                  {formatTimer(remainingTime)}
                </h3>
              </div>
              <p className="text-sm font-semibold">
                Answered: {answeredCount}/{activeRecovery.questions.length}
              </p>
              <button disabled={locked} onClick={() => setConfirmSubmit(true)}
                className={primary}>
                <FiSend size={16} /> Submit Recovery
              </button>
            </div>

            {/* QUESTION NAVIGATION */}

            <div className="flex flex-wrap gap-3">
              {activeRecovery.questions.map((q, index) => (
                <button key={q.id} onClick={() => changeQuestion(index)}
                  className={`h-11 w-11 cursor-pointer rounded-lg border text-sm font-semibold ${
                    questionIndex === index
                      ? "border-[#AD4719] bg-[#AD4719] text-white"
                      : isAnswered(q, currentAttempt)
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-gray-200 bg-gray-50"
                  }`}>
                  {index + 1}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

              {/* PROBLEM STATEMENT */}

              <section className={panel}>
                <h2 className="text-lg font-bold">{currentQuestion.title}</h2>

                <p className="mt-2 text-xs text-[#AD4719]">
                  {currentQuestion.difficulty} · {currentQuestion.marks} Marks
                </p>

                {[
                  ["Description", currentQuestion.description],
                  ["Input Format", currentQuestion.inputFormat],
                  ["Output Format", currentQuestion.outputFormat],
                ].map(([label, value]) => (
                  <div key={label} className="mt-5">
                    <h3 className="mb-2 text-sm font-semibold">{label}</h3>
                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                      {value}
                    </p>
                  </div>
                ))}

                <h3 className="mb-3 mt-5 font-semibold">Sample Test Cases</h3>

                {currentQuestion.cases.map(([input, expected], index) => (
                  <div key={index} className="mb-3 rounded-lg bg-gray-50 p-4">
                    <p className="text-xs font-semibold text-[#AD4719]">
                      Example {index + 1}
                    </p>
                    <p className="mt-3 text-xs text-gray-500">Input</p>
                    <pre className="my-2 whitespace-pre-wrap text-sm">{input}</pre>
                    <p className="text-xs text-gray-500">Expected Output</p>
                    <pre className="mt-2 text-sm">{expected}</pre>
                  </div>
                ))}
              </section>

              {/* CODE EDITOR */}

              <div className="min-w-0 space-y-5">
                <section className="overflow-hidden rounded-xl border border-gray-200">
                  <div className="flex justify-between border-b border-gray-100 p-4">
                    <h3 className="flex items-center gap-2 font-semibold">
                      <FiCode className="text-[#AD4719]" /> Code Editor
                    </h3>
                    <span className="text-xs font-semibold text-[#AD4719]">
                      Python
                    </span>
                  </div>

                  <textarea value={currentCode}
                    readOnly={locked}
                    spellCheck={false}
                    onChange={e => updateCode(e.target.value)}
                    aria-label="Recovery code editor"
                    onKeyDown={e => {
                      if (e.key === "Tab" && !locked) {
                        e.preventDefault();
                        const el = e.currentTarget;
                        const start = el.selectionStart;
                        const end = el.selectionEnd;
                        updateCode(
                          currentCode.slice(0, start) +
                          "    " + currentCode.slice(end)
                        );
                        requestAnimationFrame(() => {
                          el.selectionStart = el.selectionEnd = start + 4;
                        });
                      }
                    }}
                    className="min-h-[340px] w-full resize-y bg-gray-50 p-4 font-mono text-sm leading-7 outline-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 p-4">
                    <span className="flex items-center gap-2 text-xs text-gray-500">
                      <FiSave className="text-[#AD4719]" /> Local Autosave
                    </span>
                    <button disabled={locked} onClick={runCode} className={primary}>
                      <FiPlay size={16} /> Run Code
                    </button>
                  </div>
                </section>

                {/* TEST CASE CONSOLE */}

                <section className={panel}>
                  <h3 className="mb-4 font-semibold">Test Case Console</h3>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {currentQuestion.cases.map((_, index) => (
                      <button key={index}
                        onClick={() => {
                          setCaseIndex(index);
                          setOutput("");
                        }}
                        className={`cursor-pointer rounded-lg border px-4 py-2 text-xs ${
                          caseIndex === index
                            ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                            : "border-gray-200"
                        }`}>
                        Case {index + 1}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">Input</p>
                    <pre className="my-2 whitespace-pre-wrap text-sm">
                      {currentQuestion.cases[caseIndex][0]}
                    </pre>
                    <p className="text-xs text-gray-500">Expected Output</p>
                    <pre className="mt-2 text-sm">
                      {currentQuestion.cases[caseIndex][1]}
                    </pre>
                  </div>

                  <h3 className="mb-2 mt-5 text-sm font-semibold">Output</h3>

                  <pre className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-xs leading-6">
                    {output || "Run code to prepare execution output."}
                  </pre>
                </section>
              </div>

            </div>

            <div className="flex flex-wrap justify-between gap-3">
              <button onClick={() => setConfirmExit(true)} className={secondary}>
                Exit Assessment
              </button>
              <div className="flex gap-3">
                <button disabled={questionIndex === 0}
                  onClick={() => changeQuestion(questionIndex - 1)}
                  className={secondary}>
                  Previous
                </button>
                <button
                  disabled={questionIndex === activeRecovery.questions.length - 1}
                  onClick={() => changeQuestion(questionIndex + 1)}
                  className={primary}>
                  Next Question <FiArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* CONFIRMATION PANEL */}

            {(confirmSubmit || confirmExit) && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="flex items-center gap-2 font-semibold text-amber-800">
                  <FiAlertTriangle />
                  {confirmSubmit ? "Confirm Submission" : "Confirm Exit"}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {confirmSubmit
                    ? `You have answered ${answeredCount} of ${activeRecovery.questions.length} questions. You cannot edit your answers after submission.`
                    : "Your solutions are saved locally. The timer continues even after leaving this workspace."}
                </p>

                <div className="mt-4 flex justify-end gap-3">
                  <button onClick={() => {
                    setConfirmSubmit(false);
                    setConfirmExit(false);
                  }} className={secondary}>
                    Cancel
                  </button>

                  <button onClick={() => {
                    if (confirmSubmit) {
                      submitRecovery(
                        activeRecovery,
                        Date.now() >= getDeadline(activeRecovery)
                      );
                    } else {
                      setActiveRecovery(null);
                      setConfirmExit(false);
                    }
                  }} className={primary}>
                    {confirmSubmit ? "Confirm Submission" : "Exit"}
                  </button>
                </div>
              </div>
            )}

          </div>
        </Modal>
      )}

      <p className="mt-6 text-center text-xs text-gray-400">
        CODEDEX · Skill Recovery · Demo Mode
      </p>

    </div>
  );
}
