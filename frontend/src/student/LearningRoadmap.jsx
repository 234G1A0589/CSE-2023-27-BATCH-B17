
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiBookOpen, FiTarget, FiCheckCircle, FiClock,
  FiChevronRight, FiArrowRight, FiCode, FiMap,
  FiRefreshCw, FiX, FiInfo, FiTrendingUp,
} from "react-icons/fi";

// ================= DUMMY LEARNING ROADMAP =================

const roadmap = [
  {
    id: "STAGE001",
    title: "Programming Fundamentals",
    language: "Python",
    topic: "Variables and Data Types",
    score: 90,
    target: 60,
    duration: "2 Hours",
    description: "Strengthen basic programming concepts.",
    tasks: [
      { id: "T01", title: "Variables and Data Types" },
      { id: "T02", title: "Operators and Expressions" },
      { id: "T03", title: "Input and Output Operations" },
    ],
  },
  {
    id: "STAGE002",
    title: "Control Flow and Loops",
    language: "Python",
    topic: "Loops and Conditions",
    score: 82,
    target: 60,
    duration: "3 Hours",
    description: "Master conditional statements and iteration.",
    tasks: [
      { id: "T04", title: "Conditional Statements" },
      { id: "T05", title: "For and While Loops" },
      { id: "T06", title: "Nested Loops" },
    ],
  },
  {
    id: "STAGE003",
    title: "Arrays and String Operations",
    language: "Python / C",
    topic: "Arrays and Strings",
    score: 68,
    target: 80,
    duration: "4 Hours",
    description: "Improve array manipulation and string operations.",
    tasks: [
      { id: "T07", title: "Array Traversal" },
      { id: "T08", title: "String Manipulation" },
      { id: "T09", title: "Array Problem Solving" },
    ],
  },
  {
    id: "STAGE004",
    title: "Searching and Sorting Algorithms",
    language: "Python",
    topic: "Searching and Sorting",
    score: 48,
    target: 60,
    duration: "3 Hours",
    description: "Improve searching techniques and algorithmic problem solving.",
    tasks: [
      { id: "T10", title: "Linear Search" },
      { id: "T11", title: "Binary Search" },
      { id: "T12", title: "Bubble Sort" },
      { id: "T13", title: "Boundary and Edge Cases" },
    ],
    recoveryId: "REC001",
  },
  {
    id: "STAGE005",
    title: "Object-Oriented Programming",
    language: "Java",
    topic: "Object-Oriented Programming",
    score: 64,
    target: 80,
    duration: "5 Hours",
    description: "Develop object-oriented programming skills.",
    tasks: [
      { id: "T14", title: "Classes and Objects" },
      { id: "T15", title: "Inheritance" },
      { id: "T16", title: "Encapsulation" },
      { id: "T17", title: "Polymorphism" },
    ],
  },
  {
    id: "STAGE006",
    title: "Pointers and Memory Management",
    language: "C",
    topic: "Pointers and Memory Management",
    score: 42,
    target: 60,
    duration: "4 Hours",
    description: "Understand pointers and safe dynamic memory allocation.",
    tasks: [
      { id: "T18", title: "Pointer Declaration" },
      { id: "T19", title: "Pointer Arithmetic" },
      { id: "T20", title: "Dynamic Memory Allocation" },
      { id: "T21", title: "Memory Deallocation" },
    ],
  },
];

const storageKey = "codedex_student_2_roadmap";

const defaultCompleted = [
  "T01", "T02", "T03", "T04", "T05", "T06", "T07",
];

const readProgress = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : defaultCompleted;
  } catch {
    return defaultCompleted;
  }
};

const panel = "rounded-xl border border-gray-200 bg-white p-5";
const primary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";
const secondary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

const ProgressBar = ({ value }) => (
  <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
    <div className="h-full rounded-full bg-[#AD4719] transition-all"
      style={{ width: `${value}%` }} />
  </div>
);

export default function LearningRoadmap() {
  const navigate = useNavigate();
  const [completed, setCompleted] = useState(readProgress);
  const [filter, setFilter] = useState("All");
  const [resetModal, setResetModal] = useState(false);

  const allTasks = roadmap.flatMap(stage => stage.tasks);
  const completedCount = allTasks.filter(task => completed.includes(task.id)).length;
  const progress = Math.round(completedCount / allTasks.length * 100);

  const stageProgress = stage => Math.round(
    stage.tasks.filter(task => completed.includes(task.id)).length /
    stage.tasks.length * 100
  );

  const getStatus = stage => {
    const value = stageProgress(stage);
    return value === 100 ? "Completed" : value > 0 ? "In Progress" : "Not Started";
  };

  const completedStages = roadmap.filter(stage => getStatus(stage) === "Completed").length;
  const weakTopics = roadmap.filter(stage => stage.score < 60);

  const stats = [
    ["Learning Stages", roadmap.length, FiMap],
    ["Completed Stages", completedStages, FiCheckCircle],
    ["Completed Tasks", `${completedCount}/${allTasks.length}`, FiBookOpen],
    ["Priority Topics", weakTopics.length, FiTarget],
    ["Overall Progress", `${progress}%`, FiTrendingUp],
  ];

  const filtered = roadmap.filter(stage =>
    filter === "All" ||
    (filter === "High Priority" && stage.score < 60) ||
    getStatus(stage) === filter
  );

  const saveProgress = next => {
    setCompleted(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      return true;
    } catch {
      toast.warning("Progress updated for this session only.");
      return false;
    }
  };

  const toggleTask = id => {
    const exists = completed.includes(id);
    const next = exists
      ? completed.filter(item => item !== id)
      : [...completed, id];

    if (saveProgress(next)) {
      toast.success(exists ? "Task marked incomplete." : "Learning task completed.");
    }
  };

  const practiceTopic = topic => navigate("/student/practice-questions", {
    state: { topic },
  });

  return (
    <div className="min-h-full bg-white text-gray-800">
      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Learning Roadmap</span>
      </div>

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Learning Roadmap</h1>
          <p className="mt-2 text-sm text-gray-500">
            Follow a personalized learning plan to improve your programming skills.
          </p>
        </div>
        <button onClick={() => setResetModal(true)} className={secondary}>
          <FiRefreshCw /> Reset Progress
        </button>
      </div>

      {/* STATISTICS */}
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

      {/* OVERALL PROGRESS */}
      <section className={`${panel} mb-7`}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">Your Learning Progress</h2>
            <p className="mt-2 text-xs text-gray-500">
              {completedCount} of {allTasks.length} learning tasks completed
            </p>
          </div>
          <span className="text-3xl font-bold text-[#AD4719]">{progress}%</span>
        </div>
        <ProgressBar value={progress} />
      </section>

      {/* PRIORITY TOPICS */}
      <section className="mb-7 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <h2 className="flex items-center gap-2 font-semibold text-[#AD4719]">
          <FiTarget size={20} /> Recommended Learning Priority
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Focus on topics with skill scores below 60%.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {weakTopics.map(stage => (
            <div key={stage.id} className="rounded-xl border border-[#EACDBB] bg-white p-4">
              <h3 className="text-sm font-semibold">{stage.topic}</h3>
              <p className="mt-2 text-xs text-gray-500">
                Current: {stage.score}% · Target: {stage.target}%
              </p>
              <button onClick={() => practiceTopic(stage.topic)}
                className={`${secondary} mt-4`}>
                <FiCode /> Practice Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FILTERS */}
      <div className="mb-6 flex flex-wrap gap-2">
        {["All", "High Priority", "Completed", "In Progress", "Not Started"].map(item => (
          <button key={item} onClick={() => setFilter(item)}
            className={`cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-semibold ${
              filter === item
                ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                : "border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}>
            {item}
          </button>
        ))}
      </div>

      {/* LEARNING ROADMAP */}
      <h2 className="mb-5 text-lg font-semibold">Your Personalized Learning Path</h2>

      <div className="space-y-6">
        {filtered.map(stage => {
          const status = getStatus(stage);
          const stageNumber = roadmap.findIndex(item => item.id === stage.id) + 1;

          return (
            <div key={stage.id} className="relative flex gap-4">
              <div className="hidden shrink-0 flex-col items-center sm:flex">
                <div className={`flex h-11 w-11 items-center justify-center rounded-full border-2 font-bold ${
                  status === "Completed"
                    ? "border-green-500 bg-green-50 text-green-600"
                    : "border-[#AD4719] bg-[#FFF3EB] text-[#AD4719]"
                }`}>
                  {status === "Completed" ? <FiCheckCircle size={23} /> : stageNumber}
                </div>
                <div className="mt-2 w-0.5 flex-1 bg-[#EACDBB]" />
              </div>

              <section className={`${panel} min-w-0 flex-1`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#AD4719]">
                      STAGE {stageNumber} · {stage.language}
                    </p>
                    <h3 className="text-lg font-bold">{stage.title}</h3>
                    <p className="mt-2 text-sm text-gray-500">{stage.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      status === "Completed" ? "bg-green-50 text-green-700" :
                      status === "In Progress" ? "bg-amber-50 text-amber-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>{status}</span>

                    {stage.score < 60 && (
                      <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs text-orange-700">
                        High Priority
                      </span>
                    )}
                  </div>
                </div>

                <div className="my-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ["Current Skill", `${stage.score}%`],
                    ["Target Skill", `${stage.target}%`],
                    ["Estimated Time", stage.duration],
                    ["Task Progress", `${stageProgress(stage)}%`],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg bg-gray-50 p-4">
                      <p className="text-xs text-gray-500">{label}</p>
                      <h4 className="mt-2 font-bold text-[#AD4719]">{value}</h4>
                    </div>
                  ))}
                </div>

                <ProgressBar value={stageProgress(stage)} />

                <h4 className="mb-3 mt-6 text-sm font-semibold">Learning Tasks</h4>

                <div className="grid gap-3 md:grid-cols-2">
                  {stage.tasks.map(task => (
                    <label key={task.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 ${
                        completed.includes(task.id)
                          ? "border-green-100 bg-green-50"
                          : "border-gray-200 bg-white"
                      }`}>
                      <input type="checkbox"
                        checked={completed.includes(task.id)}
                        onChange={() => toggleTask(task.id)}
                        className="h-4 w-4 accent-[#AD4719]" />
                      <span className={`text-sm ${
                        completed.includes(task.id) ? "text-green-700" : "text-gray-600"
                      }`}>{task.title}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                  <button onClick={() => practiceTopic(stage.topic)} className={primary}>
                    <FiCode size={16} /> Practice Questions
                  </button>

                  <button onClick={() => navigate("/student/ai-chatbot", {
                    state: { topic: stage.topic },
                  })} className={secondary}>
                    <FiBookOpen /> Learn with AI
                  </button>

                  {stage.recoveryId && (
                    <button onClick={() => navigate("/student/skill-recovery", {
                      state: { recoveryId: stage.recoveryId },
                    })} className={secondary}>
                      <FiRefreshCw /> Recovery Assessment
                    </button>
                  )}
                </div>
              </section>
            </div>
          );
        })}

        {!filtered.length && (
          <div className={`${panel} py-12 text-center text-sm text-gray-500`}>
            No learning stages match your selected filter.
          </div>
        )}
      </div>

      <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <div className="flex items-start gap-3">
          <FiInfo size={22} className="shrink-0 text-[#AD4719]" />
          <div>
            <h3 className="font-semibold">Keep Improving Your Skills</h3>
            <p className="mt-2 text-xs text-gray-500">
              Review your coding proficiency and continue working on weak topics.
            </p>
          </div>
        </div>
        <button onClick={() => navigate("/student/skill-analysis")} className={primary}>
          View Skill Analysis <FiArrowRight />
        </button>
      </section>

      {/* RESET CONFIRMATION MODAL */}
      {resetModal && (
        <div onClick={() => setResetModal(false)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">
          <div role="dialog" aria-modal="true" aria-label="Reset learning progress"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[450px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Reset Learning Progress</h2>
              <button onClick={() => setResetModal(false)} aria-label="Close popup"
                className="cursor-pointer text-gray-400">
                <FiX size={23} />
              </button>
            </div>
            <p className="my-5 text-sm leading-6 text-gray-600">
              Are you sure you want to clear all completed learning tasks?
              Assessment results and skill scores will remain unchanged.
            </p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setResetModal(false)} className={secondary}>Cancel</button>
              <button onClick={() => {
                const saved = saveProgress([]);
                setResetModal(false);
                if (saved) toast.success("Learning progress reset successfully.");
              }} className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white">
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
