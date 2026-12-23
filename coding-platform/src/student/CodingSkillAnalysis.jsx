
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCode, FiTarget, FiTrendingUp, FiAward,
  FiAlertTriangle, FiChevronRight, FiArrowRight,
  FiBookOpen, FiSearch, FiEye, FiX,
  FiCheckCircle, FiActivity, FiDownload, FiInfo,
} from "react-icons/fi";

// ================= DUMMY LANGUAGE SKILLS =================

const languageSkills = [
  { language: "Python", score: 72 },
  { language: "Java", score: 64 },
  { language: "C", score: 58 },
];

// ================= DUMMY TOPIC SKILLS =================

const topicSkills = [
  {
    id: 1,
    topic: "Variables and Data Types",
    language: "Python",
    score: 90,
    description: "Understanding variables, data types and operators.",
    concepts: ["Variables", "Data Types", "Type Conversion", "Operators"],
    recommendation: "Continue practicing advanced data manipulation.",
  },
  {
    id: 2,
    topic: "Loops and Conditions",
    language: "Python",
    score: 82,
    description: "Understanding conditional statements and iteration.",
    concepts: ["If Else", "For Loop", "While Loop", "Nested Loops"],
    recommendation: "Practice nested loops and complex conditions.",
  },
  {
    id: 3,
    topic: "Arrays and Strings",
    language: "C",
    score: 68,
    description: "Understanding array traversal and string manipulation.",
    concepts: ["Array Traversal", "Indexing", "String Operations"],
    recommendation: "Practice multidimensional arrays and string algorithms.",
  },
  {
    id: 4,
    topic: "Searching and Sorting",
    language: "Python",
    score: 48,
    description: "Understanding searching and sorting algorithms.",
    concepts: ["Linear Search", "Binary Search", "Bubble Sort", "Boundary Conditions"],
    recommendation: "Practice searching algorithms using dry runs and edge cases.",
  },
  {
    id: 5,
    topic: "Object-Oriented Programming",
    language: "Java",
    score: 64,
    description: "Understanding object-oriented programming concepts.",
    concepts: ["Classes", "Objects", "Inheritance", "Encapsulation", "Polymorphism"],
    recommendation: "Practice inheritance and polymorphism using real-world examples.",
  },
  {
    id: 6,
    topic: "Pointers and Memory Management",
    language: "C",
    score: 42,
    description: "Understanding pointers and dynamic memory allocation.",
    concepts: ["Pointer Declaration", "Pointer Arithmetic", "Memory Allocation", "Memory Deallocation"],
    recommendation: "Focus on pointer initialization and safe memory access.",
  },
];

// ================= COMMON STYLES =================

const panel = "rounded-xl border border-gray-200 bg-white p-5";

const inputStyle =
  "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719] focus:ring-2 focus:ring-[#AD4719]/10";

const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-5 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";

const secondaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

// ================= HELPERS =================

const getLevel = score =>
  score >= 80 ? "Advanced" :
  score >= 60 ? "Intermediate" : "Beginner";

const getColor = score =>
  score >= 80 ? "text-green-600" :
  score >= 60 ? "text-blue-600" : "text-orange-600";

const getPriority = score =>
  score < 40 ? "Critical" :
  score < 50 ? "High" :
  score < 60 ? "Moderate" : "Not Required";

const Badge = ({ value }) => (
  <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${
    ["Advanced", "Not Required"].includes(value)
      ? "bg-green-50 text-green-700"
      : value === "Intermediate"
        ? "bg-blue-50 text-blue-700"
        : ["Critical", "High"].includes(value)
          ? "bg-red-50 text-red-600"
          : "bg-amber-50 text-amber-700"
  }`}>
    {value}
  </span>
);

const ProgressBar = ({ label, score }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="font-medium text-gray-600">{label}</span>
      <span className={`font-semibold ${getColor(score)}`}>{score}%</span>
    </div>

    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full transition-all ${
          score >= 80 ? "bg-green-500" :
          score >= 60 ? "bg-[#AD4719]" : "bg-orange-500"
        }`}
        style={{ width: `${score}%` }}
      />
    </div>
  </div>
);

// ================= MAIN COMPONENT =================

export default function CodingSkillAnalysis() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [level, setLevel] = useState("All");
  const [selectedTopic, setSelectedTopic] = useState(null);

  // ================= CALCULATE STATISTICS =================

  const overallScore = Math.round(
    topicSkills.reduce((sum, item) => sum + item.score, 0) /
    topicSkills.length
  );

  const strongTopics = topicSkills.filter(item => item.score >= 80);
  const weakTopics = topicSkills.filter(item => item.score < 60);

  const intermediateTopics = topicSkills.filter(
    item => item.score >= 60 && item.score < 80
  );

  const bestLanguage = [...languageSkills].sort(
    (a, b) => b.score - a.score
  )[0];

  const stats = [
    ["Overall Skill Score", `${overallScore}%`, FiTarget],
    ["Topics Analyzed", topicSkills.length, FiBookOpen],
    ["Strong Topics", strongTopics.length, FiAward],
    ["Skill Gaps", weakTopics.length, FiAlertTriangle],
    ["Best Language", bestLanguage.language, FiCode],
  ];

  // ================= FILTERS =================

  const filteredTopics = topicSkills.filter(item =>
    item.topic.toLowerCase().includes(search.trim().toLowerCase()) &&
    (language === "All" || item.language === language) &&
    (level === "All" || getLevel(item.score) === level)
  );

  const clearFilters = () => {
    setSearch("");
    setLanguage("All");
    setLevel("All");
  };

  const practiceTopic = topic => {
    navigate("/student/practice-questions", {
      state: { topic },
    });
  };

  // ================= CSV EXPORT =================

  const downloadReport = () => {
    if (!filteredTopics.length) {
      toast.warning("No skill records available for download.");
      return;
    }

    const escapeCSV = value => {
      let text = String(value ?? "");

      if (/^\s*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = [
      ["Topic", "Language", "Skill Score", "Proficiency", "Priority", "Recommendation"],
      ...filteredTopics.map(item => [
        item.topic,
        item.language,
        `${item.score}%`,
        getLevel(item.score),
        getPriority(item.score),
        item.recommendation,
      ]),
    ];

    const csv = rows.map(row => row.map(escapeCSV).join(",")).join("\r\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "CODEDEX_Coding_Skill_Analysis.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Skill analysis report download initiated.");
  };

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

      {/* ================= HEADER ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">
          Coding Skill Analysis
        </span>
      </div>

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Coding Skill Analysis</h1>
          <p className="mt-2 text-sm text-gray-500">
            Understand your programming proficiency, strengths and areas for improvement.
          </p>
        </div>

        <button onClick={downloadReport} className={primaryButton}>
          <FiDownload size={17} /> Download Report
        </button>
      </div>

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

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
        <FiInfo size={21} className="shrink-0 text-[#AD4719]" />

        <div>
          <h3 className="text-sm font-semibold text-[#AD4719]">
            Personalized Skill Analysis
          </h3>

          <p className="mt-2 text-xs leading-6 text-gray-600">
            Review your programming skill scores and focus on topics
            with proficiency below 60%.
          </p>

          <p className="mt-1 text-xs text-[#AD4719]">
            Demo Mode: Skill analysis uses sample student records.
          </p>
        </div>
      </div>

      {/* ================= SKILL ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* OVERALL PROFICIENCY */}

        <section className={panel}>
          <h2 className="font-semibold">Overall Coding Proficiency</h2>
          <p className="mt-1 text-xs text-gray-500">
            Average score across programming topics.
          </p>

          <div className="my-7 flex justify-center">
            <div
              className="flex h-44 w-44 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#AD4719 ${overallScore}%, #F1DFD3 0)`,
              }}
            >
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                <h3 className="text-4xl font-bold text-[#AD4719]">
                  {overallScore}%
                </h3>
                <p className="mt-2 text-xs text-gray-500">Skill Score</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Badge value={getLevel(overallScore)} />
          </div>
        </section>

        {/* LANGUAGE SKILLS */}

        <section className={panel}>
          <h2 className="font-semibold">Language-wise Skills</h2>
          <p className="mt-1 text-xs text-gray-500">
            Current programming language proficiency.
          </p>

          <div className="mt-7 space-y-5">
            {languageSkills.map(item => (
              <div key={item.language} className="rounded-lg border border-gray-100 p-4">
                <ProgressBar label={item.language} score={item.score} />
                <div className="mt-3 flex justify-between gap-3">
                  <Badge value={getLevel(item.score)} />
                  <button
                    onClick={() => {
                      clearFilters();
                      setLanguage(item.language);
                    }}
                    className="cursor-pointer text-xs font-semibold text-[#AD4719]"
                  >
                    View Topics
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROFICIENCY DISTRIBUTION */}

        <section className={panel}>
          <h2 className="font-semibold">Skill Distribution</h2>
          <p className="mt-1 text-xs text-gray-500">
            Topic classification by proficiency level.
          </p>

          <div className="mt-6 space-y-4">
            {[
              ["Advanced", strongTopics.length, "bg-green-50 text-green-700"],
              ["Intermediate", intermediateTopics.length, "bg-blue-50 text-blue-700"],
              ["Beginner", weakTopics.length, "bg-orange-50 text-orange-700"],
            ].map(([label, count, color]) => (
              <button
                key={label}
                onClick={() => {
                  clearFilters();
                  setLevel(label);
                }}
                className={`w-full cursor-pointer rounded-xl p-5 text-left ${color}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{label}</span>
                  <span className="text-2xl font-bold">{count}</span>
                </div>
                <p className="mt-2 text-xs">
                  {Math.round(count / topicSkills.length * 100)}% of analyzed topics
                </p>
              </button>
            ))}
          </div>
        </section>

      </div>

      {/* ================= STRONG AND WEAK TOPICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        <section className={panel}>
          <h2 className="flex items-center gap-2 font-semibold">
            <FiAward className="text-green-600" /> Strong Topics
          </h2>

          <div className="mt-5 space-y-4">
            {strongTopics.map(item => (
              <div key={item.id} className="rounded-xl border border-green-100 bg-green-50 p-4">
                <ProgressBar label={item.topic} score={item.score} />
                <p className="mt-3 text-xs leading-5 text-green-700">
                  {item.recommendation}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={panel}>
          <h2 className="flex items-center gap-2 font-semibold">
            <FiAlertTriangle className="text-orange-600" /> Topics Requiring Improvement
          </h2>

          <div className="mt-5 space-y-4">
            {weakTopics.map(item => (
              <div key={item.id} className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

                <ProgressBar label={item.topic} score={item.score} />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-red-500">
                    {60 - item.score} pts improvement needed
                  </span>
                  <Badge value={getPriority(item.score)} />
                </div>

                <button
                  onClick={() => practiceTopic(item.topic)}
                  className="mt-4 flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#AD4719]"
                >
                  Practice Topic <FiArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/student/skill-gaps")}
            className={`${secondaryButton} mt-5 w-full`}
          >
            View Detailed Skill Gaps <FiArrowRight size={15} />
          </button>
        </section>

      </div>

      {/* ================= TOPIC ANALYSIS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold">Topic-wise Skill Analysis</h2>
          <p className="mt-1 text-xs text-gray-500">
            Review individual programming topic scores.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">

            <div className="relative min-w-[200px] flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search programming topic..."
                className={`${inputStyle} w-full pl-10`}
              />
            </div>

            <select value={language}
              onChange={e => setLanguage(e.target.value)}
              className={inputStyle}>
              <option value="All">All Languages</option>
              <option>Python</option>
              <option>Java</option>
              <option>C</option>
            </select>

            <select value={level}
              onChange={e => setLevel(e.target.value)}
              className={inputStyle}>
              <option value="All">All Proficiency Levels</option>
              <option>Advanced</option>
              <option>Intermediate</option>
              <option>Beginner</option>
            </select>

            <button onClick={clearFilters} className={secondaryButton}>
              Clear Filters
            </button>
          </div>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                {["S.No", "Programming Topic", "Language", "Skill Score",
                  "Proficiency", "Recovery Priority", "Actions"].map(label => (
                  <th key={label} className="px-5 py-4 font-semibold">{label}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredTopics.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-[#FFFBF8]">
                  <td className="px-5 py-4 text-gray-500">{index + 1}</td>

                  <td className="px-5 py-4 font-semibold">{item.topic}</td>

                  <td className="px-5 py-4">{item.language}</td>

                  <td className="px-5 py-4">
                    <div className="w-28">
                      <ProgressBar label="Score" score={item.score} />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <Badge value={getLevel(item.score)} />
                  </td>

                  <td className="px-5 py-4">
                    <Badge value={getPriority(item.score)} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedTopic(item)}
                        title="View Topic Details"
                        aria-label={`View ${item.topic}`}
                        className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-blue-600 hover:bg-blue-50"
                      >
                        <FiEye size={16} />
                      </button>

                      <button
                        onClick={() => practiceTopic(item.topic)}
                        title="Practice Topic"
                        aria-label={`Practice ${item.topic}`}
                        className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-[#AD4719] hover:bg-[#FFF3EB]"
                      >
                        <FiCode size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!filteredTopics.length && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <FiActivity size={40} className="mx-auto mb-4 text-[#AD4719]" />
                    <h3 className="font-semibold">No Topics Found</h3>
                    <p className="mt-2 text-sm text-gray-500">
                      Change your selected filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-5 text-xs text-gray-500">
          Showing {filteredTopics.length} of {topicSkills.length} topics
        </div>

      </section>

      {/* ================= TOPIC DETAILS MODAL ================= */}

      {selectedTopic && (
        <div
          onClick={() => setSelectedTopic(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Topic skill details"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[750px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl"
          >

            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold">Topic Skill Details</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedTopic.topic}
                </p>
              </div>

              <button
                onClick={() => setSelectedTopic(null)}
                aria-label="Close popup"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50"
              >
                <FiX size={23} />
              </button>
            </div>

            <div className="space-y-6 p-6">

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Current Skill Score</p>
                    <h3 className="mt-2 text-4xl font-bold text-[#AD4719]">
                      {selectedTopic.score}%
                    </h3>
                  </div>
                  <Badge value={getLevel(selectedTopic.score)} />
                </div>

                <p className="mt-4 text-sm leading-6 text-gray-600">
                  {selectedTopic.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  ["Language", selectedTopic.language],
                  ["Minimum Target", "60%"],
                  ["Improvement Needed", `${Math.max(0, 60 - selectedTopic.score)} pts`],
                  ["Proficiency", getLevel(selectedTopic.score)],
                  ["Recovery Priority", getPriority(selectedTopic.score)],
                  ["Last Analyzed", "28/11/2026"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="mt-2 text-sm font-semibold">{value}</p>
                  </div>
                ))}
              </div>

              <section className={panel}>
                <h3 className="mb-4 font-semibold">Related Programming Concepts</h3>

                <div className="space-y-3">
                  {selectedTopic.concepts.map(concept => (
                    <div key={concept}
                      className="flex items-center gap-3 rounded-lg border border-gray-100 p-3">
                      <FiBookOpen className="text-[#AD4719]" />
                      <span className="text-sm text-gray-600">{concept}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
                <h3 className="flex items-center gap-2 font-semibold text-[#AD4719]">
                  <FiTarget /> Personalized Recommendation
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {selectedTopic.recommendation}
                </p>
              </section>

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  onClick={() => setSelectedTopic(null)}
                  className={secondaryButton}
                >
                  Close
                </button>

                <button
                  onClick={() => practiceTopic(selectedTopic.topic)}
                  className={primaryButton}
                >
                  <FiCode size={16} /> Practice Topic
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
