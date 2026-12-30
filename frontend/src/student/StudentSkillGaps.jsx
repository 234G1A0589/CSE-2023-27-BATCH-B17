
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiTarget, FiAlertTriangle, FiTrendingUp,
  FiBookOpen, FiCode, FiChevronRight,
  FiArrowRight, FiSearch, FiEye, FiX,
  FiCheckCircle, FiRefreshCw, FiInfo,
  FiClock, FiDownload,
} from "react-icons/fi";

// ================= DUMMY SKILL GAPS =================

const skillGaps = [
  {
    id: "SG001",
    topic: "Searching and Sorting",
    language: "Python",
    currentScore: 48,
    targetScore: 60,
    previousScore: 35,
    priority: "High",
    description:
      "Difficulty implementing searching algorithms and handling boundary conditions.",
    weakConcepts: [
      "Linear Search",
      "Binary Search",
      "Bubble Sort",
      "Boundary Conditions",
    ],
    errorPatterns: [
      "Incorrect search boundary updates.",
      "Incorrect return value when target is absent.",
      "Failure to handle empty arrays.",
    ],
    recommendations: [
      "Understand linear and binary search fundamentals.",
      "Perform dry runs using sample arrays.",
      "Practice missing-target and boundary test cases.",
      "Complete the assigned skill recovery assessment.",
    ],
    recoveryId: "REC001",
    recoveryStatus: "Assigned",
    estimatedPractice: "3 Hours",
    lastAnalyzed: "28/11/2026",
  },
  {
    id: "SG002",
    topic: "Pointers and Memory Management",
    language: "C",
    currentScore: 42,
    targetScore: 60,
    previousScore: 35,
    priority: "High",
    description:
      "Difficulty understanding pointer operations, memory allocation and safe memory access.",
    weakConcepts: [
      "Pointer Declaration",
      "Pointer Arithmetic",
      "Dynamic Memory Allocation",
      "Memory Deallocation",
    ],
    errorPatterns: [
      "Incorrect pointer initialization.",
      "Invalid memory access.",
      "Incorrect use of dynamic memory allocation.",
    ],
    recommendations: [
      "Understand memory addresses and pointer variables.",
      "Practice pointer declaration and dereferencing.",
      "Learn malloc, calloc and free operations.",
      "Solve pointer-based array programming questions.",
    ],
    recoveryId: null,
    recoveryStatus: "Not Assigned",
    estimatedPractice: "4 Hours",
    lastAnalyzed: "28/11/2026",
  },
];

// ================= COMMON STYLES =================

const panel =
  "rounded-xl border border-gray-200 bg-white p-5";

const inputStyle =
  "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719] focus:ring-2 focus:ring-[#AD4719]/10";

const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-5 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";

const secondaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

// ================= HELPER COMPONENTS =================

const Badge = ({ value }) => (
  <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${
    value === "Critical"
      ? "bg-red-50 text-red-600"
      : value === "High"
        ? "bg-orange-50 text-orange-700"
        : value === "Moderate"
          ? "bg-amber-50 text-amber-700"
          : value === "Assigned"
            ? "bg-blue-50 text-blue-700"
            : "bg-gray-100 text-gray-600"
  }`}>
    {value}
  </span>
);

const ProgressBar = ({
  label,
  score,
  color = "bg-[#AD4719]",
}) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="font-medium text-gray-600">{label}</span>
      <span className="font-semibold text-gray-800">{score}%</span>
    </div>

    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full transition-all ${color}`}
        style={{
          width: `${Math.max(0, Math.min(100, score))}%`,
        }}
      />
    </div>
  </div>
);

// ================= MAIN COMPONENT =================

export default function StudentSkillGaps() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [priority, setPriority] = useState("All");
  const [selectedGap, setSelectedGap] = useState(null);
  const [modalTab, setModalTab] = useState("Overview");

  // ================= STATISTICS =================

  const averageWeakScore = Math.round(
    skillGaps.reduce((sum, item) => sum + item.currentScore, 0) /
    skillGaps.length
  );

  const averageImprovement = Math.round(
    skillGaps.reduce(
      (sum, item) => sum + item.currentScore - item.previousScore,
      0
    ) / skillGaps.length
  );

  const assignedRecoveries = skillGaps.filter(
    item => item.recoveryStatus === "Assigned"
  ).length;

  const highPriority = skillGaps.filter(
    item => ["High", "Critical"].includes(item.priority)
  ).length;

  const stats = [
    ["Identified Skill Gaps", skillGaps.length, FiTarget],
    ["High Priority Topics", highPriority, FiAlertTriangle],
    ["Average Weak Topic Score", `${averageWeakScore}%`, FiCode],
    ["Assigned Recoveries", assignedRecoveries, FiRefreshCw],
    ["Average Improvement", `+${averageImprovement} pts`, FiTrendingUp],
  ];

  // ================= FILTERS =================

  const filtered = skillGaps.filter(item =>
    item.topic.toLowerCase().includes(search.trim().toLowerCase()) &&
    (language === "All" || item.language === language) &&
    (priority === "All" || item.priority === priority)
  );

  const clearFilters = () => {
    setSearch("");
    setLanguage("All");
    setPriority("All");
  };

  // ================= NAVIGATION =================

  const practiceTopic = topic => {
    navigate("/student/practice-questions", {
      state: { topic },
    });
  };

  const openRecovery = item => {
    if (!item.recoveryId) {
      toast.info("No faculty recovery assessment has been assigned for this topic.");
      return;
    }

    navigate("/student/skill-recovery", {
      state: { recoveryId: item.recoveryId },
    });
  };

  const openDetails = item => {
    setSelectedGap(item);
    setModalTab("Overview");
  };

  const closeDetails = () => {
    setSelectedGap(null);
    setModalTab("Overview");
  };

  // ================= DOWNLOAD REPORT =================

  const downloadReport = () => {
    if (!filtered.length) {
      toast.warning("No skill gap records available.");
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
      [
        "Topic", "Language", "Current Score", "Target Score",
        "Required Improvement", "Priority", "Recovery Status",
        "Weak Concepts", "Recommendations",
      ],
      ...filtered.map(item => [
        item.topic,
        item.language,
        `${item.currentScore}%`,
        `${item.targetScore}%`,
        item.targetScore - item.currentScore,
        item.priority,
        item.recoveryStatus,
        item.weakConcepts.join("; "),
        item.recommendations.join("; "),
      ]),
    ];

    const csv = rows
      .map(row => row.map(escapeCSV).join(","))
      .join("\r\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], {
        type: "text/csv;charset=utf-8;",
      })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "CODEDEX_Student_Skill_Gaps.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success("Skill gap report download initiated.");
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
          Skill Gaps
        </span>
      </div>

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Skill Gaps</h1>
          <p className="mt-2 text-sm text-gray-500">
            Identify weak programming topics and follow personalized improvement plans.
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
            Personalized Skill Improvement
          </h3>

          <p className="mt-2 text-xs leading-6 text-gray-600">
            Topics with skill scores below 60% are identified as skill
            gaps. Complete recommended practice questions and faculty-assigned
            recovery assessments to improve your programming proficiency.
          </p>

          <p className="mt-1 text-xs text-[#AD4719]">
            Demo Mode: Skill gap analysis uses sample records.
          </p>
        </div>
      </div>

      {/* ================= ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        <section className={panel}>
          <h2 className="font-semibold">Current vs Target Scores</h2>

          <p className="mt-1 text-xs text-gray-500">
            Required improvements across weak programming topics.
          </p>

          <div className="mt-6 space-y-5">
            {skillGaps.map(item => (
              <div key={item.id} className="rounded-xl border border-gray-200 p-4">
                <h3 className="mb-4 text-sm font-semibold">{item.topic}</h3>

                <div className="space-y-4">
                  <ProgressBar
                    label="Current Score"
                    score={item.currentScore}
                    color="bg-orange-500"
                  />

                  <ProgressBar
                    label="Target Score"
                    score={item.targetScore}
                  />
                </div>

                <p className="mt-3 text-xs font-semibold text-red-500">
                  {item.targetScore - item.currentScore} percentage points improvement needed
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={panel}>
          <h2 className="font-semibold">Skill Improvement History</h2>

          <p className="mt-1 text-xs text-gray-500">
            Compare previous and current topic proficiency.
          </p>

          <div className="mt-6 space-y-5">
            {skillGaps.map(item => (
              <div key={item.id} className="rounded-xl border border-gray-200 p-4">
                <h3 className="mb-4 text-sm font-semibold">{item.topic}</h3>

                <div className="space-y-4">
                  <ProgressBar
                    label="Previous Score"
                    score={item.previousScore}
                    color="bg-gray-400"
                  />

                  <ProgressBar
                    label="Current Score"
                    score={item.currentScore}
                    color="bg-green-500"
                  />
                </div>

                <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-green-600">
                  <FiTrendingUp size={16} />
                  +{item.currentScore - item.previousScore} pts improvement
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* ================= SEARCH AND FILTERS ================= */}

      <section className={`${panel} mb-6`}>
        <h2 className="text-lg font-semibold">Identified Weak Topics</h2>

        <div className="mt-5 flex flex-wrap gap-3">

          <div className="relative min-w-[200px] flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search weak topic..."
              className={`${inputStyle} w-full pl-10`}
            />
          </div>

          <select
            value={language}
            onChange={e => setLanguage(e.target.value)}
            className={inputStyle}
          >
            <option value="All">All Languages</option>
            <option>Python</option>
            <option>Java</option>
            <option>C</option>
          </select>

          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className={inputStyle}
          >
            <option value="All">All Priorities</option>
            <option>Critical</option>
            <option>High</option>
            <option>Moderate</option>
          </select>

          <button onClick={clearFilters} className={secondaryButton}>
            Clear Filters
          </button>

        </div>
      </section>

      {/* ================= SKILL GAP CARDS ================= */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {filtered.map(item => (
          <section key={item.id} className={`${panel} hover:border-[#EACDBB]`}>

            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <FiTarget size={24} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold">{item.topic}</h3>

                <p className="mt-1 text-xs text-gray-500">
                  {item.language} · {item.id}
                </p>
              </div>

              <Badge value={item.priority} />
            </div>

            <p className="mt-4 text-sm leading-6 text-gray-500">
              {item.description}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                ["Current Score", `${item.currentScore}%`, "text-red-500"],
                ["Target Score", `${item.targetScore}%`, "text-green-600"],
                ["Skill Gap", `${item.targetScore - item.currentScore} pts`, "text-[#AD4719]"],
              ].map(([label, value, color]) => (
                <div key={label} className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">{label}</p>
                  <h3 className={`mt-2 text-xl font-bold ${color}`}>{value}</h3>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <ProgressBar
                label="Current Proficiency"
                score={item.currentScore}
                color="bg-orange-500"
              />
            </div>

            {/* WEAK CONCEPTS */}

            <div className="mt-5">
              <h3 className="mb-3 text-sm font-semibold">Weak Concepts</h3>

              <div className="flex flex-wrap gap-2">
                {item.weakConcepts.map(concept => (
                  <span key={concept}
                    className="rounded-lg border border-[#EACDBB] bg-[#FFF3EB] px-3 py-2 text-xs text-[#AD4719]">
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 p-4">
              <span className="flex items-center gap-2 text-xs text-gray-500">
                <FiClock className="text-[#AD4719]" />
                Suggested Practice: {item.estimatedPractice}
              </span>

              <Badge value={item.recoveryStatus} />
            </div>

            <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">

              <button
                onClick={() => openDetails(item)}
                className={secondaryButton}
              >
                <FiEye size={16} /> View Details
              </button>

              <button
                onClick={() => practiceTopic(item.topic)}
                className={primaryButton}
              >
                <FiCode size={16} /> Practice Now
              </button>

              {item.recoveryId && (
                <button
                  onClick={() => openRecovery(item)}
                  className={secondaryButton}
                >
                  <FiRefreshCw size={16} /> Recovery Assessment
                </button>
              )}

            </div>
          </section>
        ))}

      </div>

      {!filtered.length && (
        <div className={`${panel} py-16 text-center`}>
          <FiTarget size={40} className="mx-auto mb-4 text-[#AD4719]" />
          <h3 className="font-semibold">No Skill Gaps Found</h3>
          <p className="mt-2 text-sm text-gray-500">
            No records match your selected filters.
          </p>

          <button
            onClick={clearFilters}
            className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719]"
          >
            Clear Filters
          </button>
        </div>
      )}

      <p className="mt-5 text-xs text-gray-500">
        Showing {filtered.length} of {skillGaps.length} skill gaps
      </p>

      {/* ================= LEARNING ROADMAP ================= */}

      <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6">

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#AD4719] text-white">
            <FiBookOpen size={26} />
          </div>

          <div>
            <h2 className="font-semibold">Personalized Learning Roadmap</h2>
            <p className="mt-2 text-xs leading-6 text-gray-500">
              Follow a structured learning plan based on your identified skill gaps.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/student/learning-roadmap")}
          className={primaryButton}
        >
          View Learning Roadmap <FiArrowRight size={16} />
        </button>

      </section>

      {/* ================= DETAILS MODAL ================= */}

      {selectedGap && (
        <div
          onClick={closeDetails}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Skill gap details"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[850px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl"
          >

            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold">Skill Gap Details</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedGap.topic}
                </p>
              </div>

              <button
                onClick={closeDetails}
                aria-label="Close popup"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50"
              >
                <FiX size={23} />
              </button>
            </div>

            {/* MODAL TABS */}

            <div className="flex gap-2 overflow-x-auto hide-scrollbar border-b border-gray-100 px-5">
              {[
                "Overview",
                "Weak Concepts",
                "Error Patterns",
                "Recommendations",
              ].map(tab => (
                <button
                  key={tab}
                  onClick={() => setModalTab(tab)}
                  className={`shrink-0 cursor-pointer border-b-2 px-4 py-4 text-xs font-semibold ${
                    modalTab === tab
                      ? "border-[#AD4719] text-[#AD4719]"
                      : "border-transparent text-gray-500"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="space-y-6 p-6">

              {/* OVERVIEW */}

              {modalTab === "Overview" && (
                <>
                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-bold">{selectedGap.topic}</h3>
                      <Badge value={selectedGap.priority} />
                    </div>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {selectedGap.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {[
                      ["Current Score", `${selectedGap.currentScore}%`],
                      ["Target Score", `${selectedGap.targetScore}%`],
                      ["Required Improvement", `${selectedGap.targetScore - selectedGap.currentScore} pts`],
                      ["Language", selectedGap.language],
                      ["Suggested Practice", selectedGap.estimatedPractice],
                      ["Recovery Status", selectedGap.recoveryStatus],
                      ["Last Analyzed", selectedGap.lastAnalyzed],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-lg border border-gray-200 p-4">
                        <p className="text-xs text-gray-500">{label}</p>
                        <p className="mt-2 text-sm font-semibold">{value}</p>
                      </div>
                    ))}
                  </div>

                  <section className={panel}>
                    <h3 className="mb-5 font-semibold">Skill Score Comparison</h3>

                    <div className="space-y-5">
                      <ProgressBar
                        label="Previous Score"
                        score={selectedGap.previousScore}
                        color="bg-gray-400"
                      />

                      <ProgressBar
                        label="Current Score"
                        score={selectedGap.currentScore}
                        color="bg-orange-500"
                      />

                      <ProgressBar
                        label="Target Score"
                        score={selectedGap.targetScore}
                        color="bg-green-500"
                      />
                    </div>
                  </section>
                </>
              )}

              {/* WEAK CONCEPTS */}

              {modalTab === "Weak Concepts" && (
                <section>
                  <h3 className="mb-4 font-semibold">Concepts Requiring Practice</h3>

                  <div className="space-y-3">
                    {selectedGap.weakConcepts.map((concept, index) => (
                      <div key={concept}
                        className="flex items-center gap-3 rounded-xl border border-gray-200 p-4">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] font-bold text-[#AD4719]">
                          {index + 1}
                        </div>

                        <div className="flex-1">
                          <h3 className="text-sm font-semibold">{concept}</h3>
                          <p className="mt-1 text-xs text-gray-500">
                            Requires additional practice
                          </p>
                        </div>

                        <FiBookOpen className="text-[#AD4719]" />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* ERROR PATTERNS */}

              {modalTab === "Error Patterns" && (
                <section>
                  <h3 className="mb-4 font-semibold">Common Programming Mistakes</h3>

                  <div className="space-y-4">
                    {selectedGap.errorPatterns.map(error => (
                      <div key={error}
                        className="flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-4">

                        <FiAlertTriangle
                          size={19}
                          className="mt-1 shrink-0 text-red-500"
                        />

                        <p className="text-sm leading-6 text-gray-700">{error}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate("/student/error-patterns")}
                    className={`${secondaryButton} mt-5`}
                  >
                    View Error Patterns <FiArrowRight size={15} />
                  </button>
                </section>
              )}

              {/* RECOMMENDATIONS */}

              {modalTab === "Recommendations" && (
                <section>
                  <h3 className="mb-4 font-semibold">Recommended Improvement Plan</h3>

                  <div className="space-y-3">
                    {selectedGap.recommendations.map((item, index) => (
                      <div key={item}
                        className="flex items-start gap-3 rounded-xl border border-gray-200 p-4">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] font-bold text-[#AD4719]">
                          {index + 1}
                        </div>

                        <p className="pt-1 text-sm leading-6 text-gray-600">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-start gap-3 rounded-xl bg-green-50 p-4">
                    <FiCheckCircle
                      size={20}
                      className="mt-1 shrink-0 text-green-600"
                    />

                    <p className="text-sm leading-6 text-green-700">
                      Aim to reach at least {selectedGap.targetScore}% proficiency
                      through consistent practice and assessment completion.
                    </p>
                  </div>
                </section>
              )}

              {/* MODAL FOOTER */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button onClick={closeDetails} className={secondaryButton}>
                  Close
                </button>

                {selectedGap.recoveryId && (
                  <button
                    onClick={() => openRecovery(selectedGap)}
                    className={secondaryButton}
                  >
                    <FiRefreshCw size={16} /> View Recovery
                  </button>
                )}

                <button
                  onClick={() => practiceTopic(selectedGap.topic)}
                  className={primaryButton}
                >
                  <FiCode size={16} /> Start Practice
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
