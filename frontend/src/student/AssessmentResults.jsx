
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiAward, FiClipboard, FiCheckCircle, FiClock,
  FiSearch, FiEye, FiX, FiChevronRight,
  FiDownload, FiTarget, FiMessageSquare,
  FiCode, FiInfo, FiArrowRight, FiTrendingUp,
} from "react-icons/fi";

// ================= DUMMY RESULTS =================

const results = [
  {
    id: "RES007",
    assessmentId: "ASM017",
    title: "Coding Practice Assessment",
    language: "Python",
    date: "2026-11-27",
    publishedAt: "2026-11-28",
    faculty: "Ramesh Kumar",
    score: 80,
    totalMarks: 100,
    quality: 78,
    feedback: "Good programming skills. Focus on boundary conditions and improve algorithm efficiency.",
    questions: [
      { id: "Q001", title: "Array Sum", score: 20, marks: 20, passed: 4, total: 4, status: "Accepted" },
      { id: "Q002", title: "Linear Search", score: 15, marks: 20, passed: 3, total: 4, status: "Wrong Answer" },
      { id: "Q003", title: "Binary Search", score: 10, marks: 20, passed: 2, total: 4, status: "Wrong Answer" },
      { id: "Q004", title: "Reverse a String", score: 20, marks: 20, passed: 4, total: 4, status: "Accepted" },
      { id: "Q005", title: "Maximum Element", score: 15, marks: 20, passed: 3, total: 4, status: "Wrong Answer" },
    ],
  },
  ...[
    ["RES006", "ASM015", "Searching Algorithms", "Python", "2026-11-20", 76, 72],
    ["RES005", "ASM014", "String Operations", "Python", "2026-11-15", 72, 70],
    ["RES004", "ASM013", "Java Fundamentals", "Java", "2026-11-12", 68, 65],
    ["RES003", "ASM012", "Array Programming", "C", "2026-11-08", 65, 64],
    ["RES002", "ASM011", "Loops and Conditions", "Python", "2026-11-05", 60, 62],
    ["RES001", "ASM010", "Programming Basics", "Python", "2026-11-02", 55, 58],
  ].map(([id, assessmentId, title, language, date, score, quality]) => ({
    id,
    assessmentId,
    title,
    language,
    date,
    publishedAt: null,
    faculty: "Ramesh Kumar",
    score,
    totalMarks: 100,
    quality,
    feedback: "Continue practicing programming fundamentals and test solutions with different input values.",
    questions: [],
  })),
];

// ================= STYLES =================

const panel = "rounded-xl border border-gray-200 bg-white p-5";

const inputStyle =
  "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#AD4719] focus:ring-2 focus:ring-[#AD4719]/10";

const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-5 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";

const secondaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

// ================= HELPERS =================

const percentage = (item) =>
  Math.round(item.score / item.totalMarks * 100);

const formatDate = (date) =>
  date ? new Date(`${date}T00:00:00`).toLocaleDateString("en-GB") : "--";

const Badge = ({ value }) => (
  <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${
    ["Pass", "Accepted", "Published"].includes(value)
      ? "bg-green-50 text-green-700"
      : ["Fail", "Compilation Error", "Runtime Error"].includes(value)
        ? "bg-red-50 text-red-600"
        : "bg-amber-50 text-amber-700"
  }`}>
    {value}
  </span>
);

const ProgressBar = ({ label, value }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-sm">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-[#AD4719]">{value}%</span>
    </div>
    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div className="h-full rounded-full bg-[#AD4719]"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  </div>
);

// ================= LOCAL SUBMISSIONS =================

const getPendingSubmissions = () => {
  const records = [];

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (key?.startsWith("codedex_student_2_submitted_")) {
        try {
          const item = JSON.parse(localStorage.getItem(key));

          if (
            item?.assessmentId &&
            item.studentId === 2 &&
            !results.some(r => r.assessmentId === item.assessmentId)
          ) {
            records.push(item);
          }
        } catch {
          // Ignore invalid local records.
        }
      }
    }
  } catch {
    return [];
  }

  return records;
};

// ================= MAIN COMPONENT =================

export default function AssessmentResults() {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [resultFilter, setResultFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Latest");
  const [modalTab, setModalTab] = useState("Overview");

  const [pendingSubmissions] = useState(getPendingSubmissions);

  const [selectedResult, setSelectedResult] = useState(() =>
    results.find(item =>
      item.assessmentId === location.state?.assessmentId
    ) || null
  );

  // ================= STATISTICS =================

  const passed = results.filter(item => percentage(item) >= 40).length;
  const average = Math.round(
    results.reduce((sum, item) => sum + percentage(item), 0) / results.length
  );
  const highest = Math.max(...results.map(percentage));
  const passRate = Math.round(passed / results.length * 100);

  const stats = [
    ["Published Results", results.length, FiClipboard],
    ["Passed Assessments", passed, FiCheckCircle],
    ["Average Score", `${average}%`, FiTarget],
    ["Highest Score", `${highest}%`, FiAward],
    ["Pass Rate", `${passRate}%`, FiTrendingUp],
  ];

  const filtered = results.filter(item =>
    (
      item.title.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.assessmentId.toLowerCase().includes(search.trim().toLowerCase())
    ) &&
    (language === "All" || item.language === language) &&
    (
      resultFilter === "All" ||
      (resultFilter === "Pass" && percentage(item) >= 40) ||
      (resultFilter === "Fail" && percentage(item) < 40)
    )
  ).sort((a, b) => {
    if (sortBy === "Highest Score") return percentage(b) - percentage(a);
    if (sortBy === "Lowest Score") return percentage(a) - percentage(b);
    return b.date.localeCompare(a.date);
  });

  const clearFilters = () => {
    setSearch("");
    setLanguage("All");
    setResultFilter("All");
    setSortBy("Latest");
  };

  const openDetails = (item) => {
    setSelectedResult(item);
    setModalTab("Overview");
  };

  const closeDetails = () => {
    setSelectedResult(null);
    setModalTab("Overview");
  };

  // ================= CSV DOWNLOAD =================

  const downloadReport = (records = filtered) => {
    if (!records.length) {
      toast.warning("No results available for download.");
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
        "Assessment ID", "Assessment", "Language", "Date",
        "Obtained Marks", "Total Marks", "Percentage",
        "Result", "Code Quality", "Faculty Feedback"
      ],
      ...records.map(item => [
        item.assessmentId, item.title, item.language, item.date,
        item.score, item.totalMarks, `${percentage(item)}%`,
        percentage(item) >= 40 ? "Pass" : "Fail",
        `${item.quality}%`, item.feedback,
      ]),
    ];

    const csv = rows.map(row => row.map(escapeCSV).join(",")).join("\r\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "CODEDEX_Assessment_Results.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success("Assessment report download initiated.");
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

      {/* BREADCRUMB */}
      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Assessment Results</span>
      </div>

      {/* HEADER */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assessment Results</h1>
          <p className="mt-2 text-sm text-gray-500">
            Review your published assessment results, marks and faculty feedback.
          </p>
        </div>

        <button onClick={() => downloadReport()} className={primaryButton}>
          <FiDownload size={17} /> Download Results
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-5">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className={panel}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-gray-500">{label}</p>
                <h2 className="mt-3 text-3xl font-bold">{value}</h2>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* INFORMATION */}
      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
        <FiInfo size={21} className="shrink-0 text-[#AD4719]" />
        <div>
          <h3 className="text-sm font-semibold text-[#AD4719]">Result Publication</h3>
          <p className="mt-2 text-xs leading-6 text-gray-600">
            Only faculty-published results are displayed. Assessments submitted
            recently will remain pending until evaluation and publication.
          </p>
          <p className="mt-1 text-xs text-[#AD4719]">Demo Mode: Sample published results.</p>
        </div>
      </div>

      {/* PERFORMANCE OVERVIEW */}
      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        <section className={panel}>
          <h2 className="font-semibold">Assessment Performance</h2>
          <p className="mt-1 text-xs text-gray-500">Scores across published assessments.</p>

          <div className="mt-6 space-y-5">
            {results.map(item => (
              <ProgressBar key={item.id} label={item.title} value={percentage(item)} />
            ))}
          </div>
        </section>

        <section className={panel}>
          <h2 className="font-semibold">Language-wise Performance</h2>
          <p className="mt-1 text-xs text-gray-500">Average assessment score by language.</p>

          <div className="mt-6 space-y-5">
            {["Python", "Java", "C"].map(lang => {
              const items = results.filter(item => item.language === lang);
              const score = items.length
                ? Math.round(items.reduce((sum, item) => sum + percentage(item), 0) / items.length)
                : 0;

              return (
                <div key={lang} className="rounded-xl border border-gray-200 p-4">
                  <ProgressBar label={lang} value={score} />
                  <p className="mt-3 text-xs text-gray-500">{items.length} published assessment(s)</p>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => navigate("/student/performance-history")}
            className={`${secondaryButton} mt-5 w-full`}
          >
            View Performance History <FiArrowRight size={15} />
          </button>
        </section>
      </div>

      {/* PENDING SUBMISSIONS */}
      {pendingSubmissions.length > 0 && (
        <section className={`${panel} mb-7`}>
          <h2 className="flex items-center gap-2 font-semibold">
            <FiClock className="text-[#AD4719]" />
            Awaiting Evaluation and Publication
          </h2>

          <div className="mt-5 space-y-3">
            {pendingSubmissions.map(item => (
              <div key={item.assessmentId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 p-4">
                <div>
                  <h3 className="text-sm font-semibold">{item.assessmentTitle}</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.assessmentId} · Submitted locally
                  </p>
                </div>
                <Badge value="Pending Evaluation" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RESULTS TABLE */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold">Published Assessment Results</h2>

          <div className="mt-5 flex flex-wrap gap-3">
            <div className="relative min-w-[220px] flex-1">
              <FiSearch size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search assessment..."
                className={`${inputStyle} w-full pl-10`}
              />
            </div>

            <select value={language} onChange={e => setLanguage(e.target.value)}
              className={inputStyle} aria-label="Filter language">
              <option value="All">All Languages</option>
              <option>Python</option>
              <option>Java</option>
              <option>C</option>
            </select>

            <select value={resultFilter} onChange={e => setResultFilter(e.target.value)}
              className={inputStyle} aria-label="Filter result">
              <option value="All">All Results</option>
              <option>Pass</option>
              <option>Fail</option>
            </select>

            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className={inputStyle} aria-label="Sort results">
              <option>Latest</option>
              <option>Highest Score</option>
              <option>Lowest Score</option>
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
                {["S.No", "Assessment", "Language", "Date", "Marks", "Percentage", "Result", "Actions"].map(label => (
                  <th key={label} className="px-5 py-4 font-semibold">{label}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filtered.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-[#FFFBF8]">
                  <td className="px-5 py-4 text-gray-500">{index + 1}</td>
                  <td className="px-5 py-4">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-xs text-gray-400">{item.assessmentId}</p>
                  </td>
                  <td className="px-5 py-4">{item.language}</td>
                  <td className="px-5 py-4 text-xs">{formatDate(item.date)}</td>
                  <td className="px-5 py-4 font-semibold">{item.score}/{item.totalMarks}</td>
                  <td className="px-5 py-4 font-bold text-[#AD4719]">{percentage(item)}%</td>
                  <td className="px-5 py-4">
                    <Badge value={percentage(item) >= 40 ? "Pass" : "Fail"} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => openDetails(item)}
                        title="View Result"
                        aria-label={`View ${item.title}`}
                        className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-blue-600 hover:bg-blue-50">
                        <FiEye size={16} />
                      </button>

                      <button onClick={() => downloadReport([item])}
                        title="Download Result"
                        aria-label={`Download ${item.title}`}
                        className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-[#AD4719] hover:bg-[#FFF3EB]">
                        <FiDownload size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!filtered.length && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <FiAward size={40} className="mx-auto mb-4 text-[#AD4719]" />
                    <h3 className="font-semibold">No Results Found</h3>
                    <p className="mt-2 text-sm text-gray-500">Change your selected filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-5 text-xs text-gray-500">
          Showing {filtered.length} of {results.length} published results
        </div>
      </section>

      {/* ================= RESULT DETAILS MODAL ================= */}

      {selectedResult && (
        <div onClick={closeDetails}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">

          <div role="dialog" aria-modal="true" aria-label="Assessment result details"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[950px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl">

            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold">Assessment Result Details</h2>
                <p className="mt-1 text-xs text-gray-500">{selectedResult.title}</p>
              </div>
              <button onClick={closeDetails} aria-label="Close popup"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50">
                <FiX size={23} />
              </button>
            </div>

            {/* MODAL TABS */}
            <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-6">
              {["Overview", "Question-wise Marks", "Test Cases", "Faculty Feedback"].map(tab => (
                <button key={tab} onClick={() => setModalTab(tab)}
                  className={`shrink-0 cursor-pointer border-b-2 px-3 py-4 text-xs font-semibold ${
                    modalTab === tab
                      ? "border-[#AD4719] text-[#AD4719]"
                      : "border-transparent text-gray-500"
                  }`}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="space-y-6 p-6">

              {/* OVERVIEW */}
              {modalTab === "Overview" && (
                <>
                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6 text-center">
                    <FiAward size={40} className="mx-auto mb-3 text-[#AD4719]" />
                    <h3 className="text-lg font-bold">{selectedResult.title}</h3>
                    <h2 className="my-5 text-5xl font-bold text-[#AD4719]">
                      {percentage(selectedResult)}%
                    </h2>
                    <Badge value={percentage(selectedResult) >= 40 ? "Pass" : "Fail"} />
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {[
                      ["Obtained Marks", selectedResult.score],
                      ["Total Marks", selectedResult.totalMarks],
                      ["Code Quality", `${selectedResult.quality}%`],
                      ["Language", selectedResult.language],
                      ["Assessment Date", formatDate(selectedResult.date)],
                      ["Published Date", formatDate(selectedResult.publishedAt)],
                      ["Faculty", selectedResult.faculty],
                      ["Passing Percentage", "40%"],
                      ["Publication Status", "Published"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-lg border border-gray-200 p-4">
                        <p className="text-xs text-gray-500">{label}</p>
                        <p className="mt-2 text-sm font-semibold">{value}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* QUESTION-WISE MARKS */}
              {modalTab === "Question-wise Marks" && (
                <section>
                  <h3 className="mb-5 font-semibold">Question-wise Evaluation</h3>

                  {selectedResult.questions.length ? (
                    <div className="space-y-4">
                      {selectedResult.questions.map((question, index) => (
                        <div key={question.id} className="rounded-xl border border-gray-200 p-5">
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <h3 className="text-sm font-semibold">{index + 1}. {question.title}</h3>
                            <Badge value={question.status} />
                          </div>

                          <ProgressBar label={`Marks: ${question.score}/${question.marks}`}
                            value={Math.round(question.score / question.marks * 100)} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg bg-gray-50 p-6 text-sm text-gray-500">
                      Detailed question-wise records are not available for this sample result.
                    </p>
                  )}
                </section>
              )}

              {/* TEST CASES */}
              {modalTab === "Test Cases" && (
                <section>
                  <h3 className="mb-5 flex items-center gap-2 font-semibold">
                    <FiCode className="text-[#AD4719]" /> Test Case Summary
                  </h3>

                  {selectedResult.questions.length ? (
                    <div className="space-y-4">
                      {selectedResult.questions.map(question => (
                        <div key={question.id} className="rounded-xl border border-gray-200 p-5">
                          <h3 className="mb-4 text-sm font-semibold">{question.title}</h3>

                          <div className="grid grid-cols-3 gap-3">
                            {[
                              ["Total", question.total, "bg-gray-50 text-gray-700"],
                              ["Passed", question.passed, "bg-green-50 text-green-700"],
                              ["Failed", question.total - question.passed, "bg-red-50 text-red-600"],
                            ].map(([label, value, color]) => (
                              <div key={label} className={`rounded-lg p-4 ${color}`}>
                                <p className="text-xs">{label}</p>
                                <h3 className="mt-2 text-xl font-bold">{value}</h3>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4">
                            <ProgressBar label="Test Case Success Rate"
                              value={Math.round(question.passed / question.total * 100)} />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg bg-gray-50 p-6 text-sm text-gray-500">
                      Test case details are unavailable for this sample result.
                    </p>
                  )}
                </section>
              )}

              {/* FACULTY FEEDBACK */}
              {modalTab === "Faculty Feedback" && (
                <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-[#AD4719]">
                    <FiMessageSquare size={19} /> Faculty Feedback
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {selectedResult.feedback}
                  </p>
                  <p className="mt-5 text-xs font-semibold text-gray-700">
                    Reviewed by: {selectedResult.faculty}
                  </p>
                </section>
              )}

              {/* MODAL FOOTER */}
              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                <button onClick={closeDetails} className={secondaryButton}>Close</button>

                <button onClick={() => downloadReport([selectedResult])} className={secondaryButton}>
                  <FiDownload size={16} /> Download
                </button>

                <button onClick={() => navigate("/student/ai-feedback", {
                  state: { assessmentId: selectedResult.assessmentId },
                })} className={primaryButton}>
                  <FiMessageSquare size={16} /> View AI Feedback
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
