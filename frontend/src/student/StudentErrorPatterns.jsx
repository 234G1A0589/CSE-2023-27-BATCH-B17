
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiAlertTriangle, FiCode, FiTarget, FiActivity,
  FiChevronRight, FiSearch, FiEye, FiX, FiCopy,
  FiArrowRight, FiBookOpen, FiInfo, FiCheckCircle,
} from "react-icons/fi";

// ================= DUMMY ERROR RECORDS =================

const errors = [
  {
    id: "ERR002",
    type: "Logical Error",
    language: "Python",
    topic: "Searching and Sorting",
    occurrences: 5,
    severity: "High",
    lastDetected: "28/11/2026",
    description: "Incorrect return values and searching conditions.",
    incorrectCode: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return 0`,
    correctedCode: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
    explanation: "Returning zero when the target is missing incorrectly indicates that the target exists at index zero.",
    recommendations: [
      "Understand return statements.",
      "Perform dry runs before executing code.",
      "Practice missing-target search problems.",
      "Verify algorithm conditions carefully.",
    ],
  },
  {
    id: "ERR003",
    type: "Edge Case Error",
    language: "Python",
    topic: "Searching and Sorting",
    occurrences: 3,
    severity: "High",
    lastDetected: "28/11/2026",
    description: "Failure to handle empty arrays and boundary conditions.",
    incorrectCode: `def first_element(arr):
    return arr[0]

print(first_element([]))`,
    correctedCode: `def first_element(arr):
    if not arr:
        return None

    return arr[0]

print(first_element([]))`,
    explanation: "Accessing index zero in an empty array raises an IndexError. Check whether the array is empty before accessing its elements.",
    recommendations: [
      "Test empty and single-element arrays.",
      "Validate array indices before accessing elements.",
      "Practice boundary condition problems.",
      "Consider negative values and missing targets.",
    ],
  },
];

// ================= COMMON STYLES =================

const panel = "rounded-xl border border-gray-200 bg-white p-5";
const primary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";
const secondary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";
const inputStyle = "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719]";

// ================= MAIN COMPONENT =================

export default function StudentErrorPatterns() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [severity, setSeverity] = useState("All");
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("Overview");

  const total = errors.reduce((sum, item) => sum + item.occurrences, 0);
  const frequent = [...errors].sort((a, b) => b.occurrences - a.occurrences)[0];
  const highPriority = errors.filter(item => item.severity === "High").length;

  const filtered = errors.filter(item =>
    `${item.type} ${item.topic}`.toLowerCase().includes(search.trim().toLowerCase()) &&
    (language === "All" || item.language === language) &&
    (severity === "All" || item.severity === severity)
  );

  const stats = [
    ["Total Error Occurrences", total, FiAlertTriangle],
    ["Error Types", new Set(errors.map(e => e.type)).size, FiCode],
    ["High Priority Patterns", highPriority, FiTarget],
    ["Affected Topics", new Set(errors.map(e => e.topic)).size, FiBookOpen],
    ["Most Frequent Error", frequent.type, FiActivity],
  ];

  const practice = topic =>
    navigate("/student/practice-questions", { state: { topic } });

  const copyCode = async code => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied successfully.");
    } catch {
      toast.error("Unable to copy code.");
    }
  };

  const openDetails = item => {
    setSelected(item);
    setActiveTab("Overview");
  };

  const closeDetails = () => setSelected(null);

  return (
    <div className="min-h-full bg-white text-gray-800">
      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      {/* HEADER */}
      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Error Patterns</span>
      </div>

      <h1 className="text-3xl font-bold">My Error Patterns</h1>
      <p className="mb-7 mt-2 text-sm text-gray-500">
        Understand recurring coding mistakes and improve your problem-solving skills.
      </p>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-5">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className={panel}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-gray-500">{label}</p>
                <h2 className="mt-3 text-xl font-bold">{value}</h2>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* INFORMATION */}
      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <FiInfo size={22} className="shrink-0 text-[#AD4719]" />
        <div>
          <h2 className="font-semibold text-[#AD4719]">Personalized Error Analysis</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Review frequently occurring errors, understand their causes
            and practice recommended programming questions.
          </p>
          <p className="mt-2 text-xs text-[#AD4719]">Demo Mode: Sample error analysis records.</p>
        </div>
      </div>

      {/* ERROR ANALYTICS */}
      <div className="mb-7 grid gap-5 xl:grid-cols-2">
        <section className={panel}>
          <h2 className="font-semibold">Error Frequency Analysis</h2>
          <p className="mt-1 text-xs text-gray-500">
            Distribution of recurring programming mistakes.
          </p>
          <div className="mt-7 space-y-6">
            {errors.map(item => (
              <div key={item.id}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{item.type}</span>
                  <span className="font-bold text-[#AD4719]">{item.occurrences}</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-[#AD4719]"
                    style={{ width: `${item.occurrences / total * 100}%` }} />
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  {(item.occurrences / total * 100).toFixed(1)}% of total occurrences
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={panel}>
          <h2 className="font-semibold">Error Severity Distribution</h2>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {["Critical", "High", "Moderate"].map((level, i) => (
              <button key={level} onClick={() => setSeverity(level)}
                className={`cursor-pointer rounded-xl p-5 text-center ${
                  ["bg-red-50 text-red-600", "bg-orange-50 text-orange-700", "bg-amber-50 text-amber-700"][i]
                }`}>
                <p className="text-xs font-semibold">{level}</p>
                <h3 className="mt-3 text-3xl font-bold">
                  {errors.filter(item => item.severity === level).length}
                </h3>
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-lg bg-gray-50 p-4">
            <p className="text-xs text-gray-500">Recommended Focus</p>
            <h3 className="mt-2 font-semibold">{frequent.topic}</h3>
            <button onClick={() => practice(frequent.topic)}
              className={`${primary} mt-4`}>
              <FiCode /> Practice Topic
            </button>
          </div>
        </section>
      </div>

      {/* FILTERS */}
      <section className={`${panel} mb-6`}>
        <h2 className="font-semibold">Identified Error Patterns</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <div className="relative min-w-[200px] flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search error or topic..."
              className={`${inputStyle} w-full pl-10`} />
          </div>

          <select value={language} onChange={e => setLanguage(e.target.value)}
            className={inputStyle}>
            <option value="All">All Languages</option>
            <option>Python</option><option>Java</option><option>C</option>
          </select>

          <select value={severity} onChange={e => setSeverity(e.target.value)}
            className={inputStyle}>
            <option value="All">All Severities</option>
            <option>Critical</option><option>High</option><option>Moderate</option>
          </select>

          <button onClick={() => {
            setSearch(""); setLanguage("All"); setSeverity("All");
          }} className={secondary}>Clear Filters</button>
        </div>
      </section>

      {/* ERROR CARDS */}
      <div className="grid gap-5 xl:grid-cols-2">
        {filtered.map(item => (
          <section key={item.id} className={`${panel} hover:border-[#EACDBB]`}>
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <FiAlertTriangle size={23} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{item.type}</h3>
                <p className="mt-1 text-xs text-gray-500">{item.language} · {item.topic}</p>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs text-orange-700">
                {item.severity}
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-gray-600">{item.description}</p>

            <div className="my-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs text-gray-500">Occurrences</p>
                <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">{item.occurrences}</h3>
              </div>
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs text-gray-500">Last Detected</p>
                <h3 className="mt-2 text-sm font-semibold">{item.lastDetected}</h3>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
              <button onClick={() => openDetails(item)} className={primary}>
                <FiEye size={16} /> View Error Details
              </button>
              <button onClick={() => practice(item.topic)} className={secondary}>
                <FiCode size={16} /> Practice Topic
              </button>
            </div>
          </section>
        ))}
      </div>

      {!filtered.length && (
        <div className={`${panel} py-14 text-center`}>
          <FiCheckCircle size={38} className="mx-auto mb-4 text-[#AD4719]" />
          <h3 className="font-semibold">No Error Patterns Found</h3>
          <p className="mt-2 text-sm text-gray-500">No records match your selected filters.</p>
        </div>
      )}

      <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <div>
          <h2 className="font-semibold">Improve Your Weak Topics</h2>
          <p className="mt-2 text-xs text-gray-500">
            Follow your personalized skill improvement plan.
          </p>
        </div>
        <button onClick={() => navigate("/student/skill-gaps")} className={primary}>
          View Skill Gaps <FiArrowRight />
        </button>
      </section>

      {/* ERROR DETAILS MODAL */}
      {selected && (
        <div onClick={closeDetails}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">

          <div role="dialog" aria-modal="true" aria-label="Error pattern details"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[950px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold">{selected.type}</h2>
                <p className="mt-1 text-xs text-gray-500">{selected.topic}</p>
              </div>
              <button onClick={closeDetails} aria-label="Close popup"
                className="cursor-pointer p-2 text-gray-400 hover:text-gray-800">
                <FiX size={23} />
              </button>
            </div>

            {/* MODAL TABS */}
            <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-5">
              {["Overview", "Code Comparison", "Recommendations"].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`shrink-0 cursor-pointer border-b-2 px-4 py-4 text-xs font-semibold ${
                    activeTab === tab
                      ? "border-[#AD4719] text-[#AD4719]"
                      : "border-transparent text-gray-500"
                  }`}>{tab}</button>
              ))}
            </div>

            <div className="space-y-5 p-6">
              {activeTab === "Overview" && (
                <>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      ["Error Type", selected.type],
                      ["Language", selected.language],
                      ["Occurrences", selected.occurrences],
                      ["Severity", selected.severity],
                      ["Last Detected", selected.lastDetected],
                      ["Affected Topic", selected.topic],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-lg border border-gray-200 p-4">
                        <p className="text-xs text-gray-500">{label}</p>
                        <p className="mt-2 text-sm font-semibold">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-red-50 p-5">
                    <h3 className="font-semibold text-red-600">Error Description</h3>
                    <p className="mt-3 text-sm leading-6 text-gray-700">{selected.description}</p>
                  </div>

                  <div className="rounded-xl bg-green-50 p-5">
                    <h3 className="font-semibold text-green-700">How to Fix This Error</h3>
                    <p className="mt-3 text-sm leading-6 text-gray-700">{selected.explanation}</p>
                  </div>
                </>
              )}

              {activeTab === "Code Comparison" && (
                <div className="grid gap-5 lg:grid-cols-2">
                  {[
                    ["Incorrect Code Example", selected.incorrectCode, "bg-red-50 text-red-600"],
                    ["Corrected Code Example", selected.correctedCode, "bg-green-50 text-green-700"],
                  ].map(([label, code, color]) => (
                    <section key={label} className="min-w-0 overflow-hidden rounded-xl border border-gray-200">
                      <div className={`flex items-center justify-between p-4 ${color}`}>
                        <h3 className="text-sm font-semibold">{label}</h3>
                        <button onClick={() => copyCode(code)}
                          aria-label={`Copy ${label}`} className="cursor-pointer">
                          <FiCopy size={18} />
                        </button>
                      </div>
                      <pre className="overflow-auto bg-gray-50 p-4 font-mono text-xs leading-7">
                        {code}
                      </pre>
                    </section>
                  ))}
                </div>
              )}

              {activeTab === "Recommendations" && (
                <section className="space-y-3">
                  <h3 className="mb-4 font-semibold">Recommended Improvement Steps</h3>
                  {selected.recommendations.map((item, index) => (
                    <div key={item} className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] font-bold text-[#AD4719]">
                        {index + 1}
                      </span>
                      <p className="text-sm text-gray-600">{item}</p>
                    </div>
                  ))}
                </section>
              )}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                <button onClick={closeDetails} className={secondary}>Close</button>
                <button onClick={() => practice(selected.topic)} className={primary}>
                  <FiCode size={16} /> Practice Recommended Questions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
