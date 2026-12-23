import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiTrendingUp, FiAward, FiTarget, FiActivity,
  FiChevronRight, FiDownload, FiSearch, FiEye,
  FiCheckCircle, FiArrowRight, FiCode, FiInfo,
} from "react-icons/fi";

// ================= DUMMY PERFORMANCE HISTORY =================

const history = [
  ["ASM010", "Programming Basics", "Python", "2026-11-02", 55, 58],
  ["ASM011", "Loops and Conditions", "Python", "2026-11-05", 60, 62],
  ["ASM012", "Array Programming", "C", "2026-11-08", 65, 64],
  ["ASM013", "Java Fundamentals", "Java", "2026-11-12", 68, 65],
  ["ASM014", "String Operations", "Python", "2026-11-15", 72, 70],
  ["ASM015", "Searching Algorithms", "Python", "2026-11-20", 76, 72],
  ["ASM017", "Coding Practice Assessment", "Python", "2026-11-27", 80, 78],
].map(([id, title, language, date, score, quality]) => ({
  id, title, language, date, score, quality, totalMarks: 100,
}));

const panel = "rounded-xl border border-gray-200 bg-white p-5";
const primary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";
const secondary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";
const inputStyle = "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719]";

const average = (records, key) => records.length
  ? Math.round(records.reduce((sum, item) => sum + item[key], 0) / records.length)
  : 0;

const getLevel = score => score >= 80 ? "Excellent" :
  score >= 60 ? "Good" : score >= 40 ? "Average" : "Needs Improvement";

const formatDate = date =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB");

const Bar = ({ label, score, color = "bg-[#AD4719]" }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold">{score}%</span>
    </div>
    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
    </div>
  </div>
);

// ================= PERFORMANCE LINE CHART =================

function PerformanceChart({ records }) {
  if (!records.length) return (
    <div className="py-16 text-center text-sm text-gray-500">No performance data available.</div>
  );

  const width = 760, height = 280;
  const left = 45, right = 35, top = 25, bottom = 45;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;

  const points = records.map((item, index) => ({
    ...item,
    x: left + (records.length === 1 ? plotWidth / 2 : index / (records.length - 1) * plotWidth),
    y: top + (1 - item.score / 100) * plotHeight,
    qualityY: top + (1 - item.quality / 100) * plotHeight,
  }));

  return (
    <div className="overflow-x-auto hide-scrollbar">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[500px]"
        role="img" aria-label="Assessment score and code quality trends">
        {[0, 25, 50, 75, 100].map(value => {
          const y = top + (1 - value / 100) * plotHeight;
          return (
            <g key={value}>
              <line x1={left} x2={width - right} y1={y} y2={y}
                stroke="#E5E7EB" strokeDasharray="4 4" />
              <text x={left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#6B7280">
                {value}%
              </text>
            </g>
          );
        })}
        <polyline points={points.map(p => `${p.x},${p.y}`).join(" ")}
          fill="none" stroke="#AD4719" strokeWidth="3" strokeLinejoin="round" />
        <polyline points={points.map(p => `${p.x},${p.qualityY}`).join(" ")}
          fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeDasharray="5 4" />
        {points.map(p => (
          <g key={p.id}>
            <circle cx={p.x} cy={p.y} r="5" fill="white" stroke="#AD4719" strokeWidth="2">
              <title>{p.title}: {p.score}%</title>
            </circle>
            <circle cx={p.x} cy={p.qualityY} r="4" fill="white" stroke="#3B82F6" strokeWidth="2">
              <title>Code Quality: {p.quality}%</title>
            </circle>
            <text x={p.x} y={p.y - 12} textAnchor="middle" fontSize="11" fill="#AD4719" fontWeight="600">
              {p.score}%
            </text>
            <text x={p.x} y={height - 17} textAnchor="middle" fontSize="10" fill="#6B7280">
              {new Date(`${p.date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ================= MAIN COMPONENT =================

export default function PerformanceHistory() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [result, setResult] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sort, setSort] = useState("Latest");

  const filtered = history.filter(item =>
    `${item.title} ${item.id}`.toLowerCase().includes(search.trim().toLowerCase()) &&
    (language === "All" || item.language === language) &&
    (!fromDate || item.date >= fromDate) &&
    (!toDate || item.date <= toDate) &&
    (result === "All" ||
      (result === "Pass" && item.score >= 40) ||
      (result === "Fail" && item.score < 40))
  );

  // ================= PIE CHART ANIMATION =================

const [animatedScore, setAnimatedScore] = useState(0);

const targetScore = average(filtered, "score");

useEffect(() => {
  setAnimatedScore(0);

  let frameId;
  const duration = 1200;
  const startTime = performance.now();

  const animate = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const easing = 1 - Math.pow(1 - progress, 3);

    setAnimatedScore(Math.round(targetScore * easing));

    if (progress < 1) {
      frameId = requestAnimationFrame(animate);
    }
  };

  frameId = requestAnimationFrame(animate);

  return () => cancelAnimationFrame(frameId);
}, [targetScore]);
  const chronological = [...filtered].sort((a, b) => a.date.localeCompare(b.date));
  const passed = filtered.filter(item => item.score >= 40).length;
  const improvement = chronological.length >= 2
    ? chronological.at(-1).score - chronological[0].score : null;

  const stats = [
    ["Completed Assessments", filtered.length, FiCheckCircle],
    ["Average Score", filtered.length ? `${average(filtered, "score")}%` : "--", FiTarget],
    ["Highest Score", filtered.length ? `${Math.max(...filtered.map(item => item.score))}%` : "--", FiAward],
    ["Pass Rate", filtered.length ? `${Math.round(passed / filtered.length * 100)}%` : "--", FiActivity],
    ["Score Improvement", improvement === null ? "--" : `${improvement > 0 ? "+" : ""}${improvement} pts`, FiTrendingUp],
  ];

  const sorted = [...filtered].sort((a, b) =>
    sort === "Highest Score" ? b.score - a.score :
    sort === "Lowest Score" ? a.score - b.score :
    b.date.localeCompare(a.date)
  );

  const clearFilters = () => {
    setSearch(""); setLanguage("All"); setResult("All");
    setFromDate(""); setToDate(""); setSort("Latest");
  };

  const downloadReport = () => {
    if (!sorted.length) return toast.warning("No records available for download.");

    const escapeCSV = value => {
      let text = String(value ?? "");
      if (/^\s*[=+\-@]/.test(text)) text = "'" + text;
      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = [
      ["Assessment ID", "Assessment", "Language", "Date", "Score", "Total Marks", "Code Quality", "Result"],
      ...sorted.map(item => [
        item.id, item.title, item.language, item.date,
        item.score, item.totalMarks, item.quality,
        item.score >= 40 ? "Pass" : "Fail",
      ]),
    ];

    const csv = rows.map(row => row.map(escapeCSV).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "CODEDEX_Performance_History.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Performance report download initiated.");
  };

  return (
    <div className="min-h-full bg-white text-gray-800">
      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Performance History</span>
      </div>

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Performance History</h1>
          <p className="mt-2 text-sm text-gray-500">
            Track your assessment scores, coding quality and learning improvement.
          </p>
        </div>
        <button onClick={downloadReport} className={primary}>
          <FiDownload size={17} /> Download Report
        </button>
      </div>

      {/* FILTERS */}
      <section className={`${panel} mb-7`}>
        <h2 className="mb-4 font-semibold">Performance Filters</h2>
        <div className="flex flex-wrap items-end gap-3">
          <div className="relative min-w-[200px] flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search assessment..." className={`${inputStyle} w-full pl-10`} />
          </div>
          <select value={language} onChange={e => setLanguage(e.target.value)} className={inputStyle}>
            <option value="All">All Languages</option>
            <option>Python</option><option>Java</option><option>C</option>
          </select>
          <select value={result} onChange={e => setResult(e.target.value)} className={inputStyle}>
            <option value="All">All Results</option><option>Pass</option><option>Fail</option>
          </select>
          <label className="text-xs text-gray-500">
            From Date
            <input type="date" value={fromDate} max={toDate || undefined}
              onChange={e => setFromDate(e.target.value)} className={`${inputStyle} mt-2 block`} />
          </label>
          <label className="text-xs text-gray-500">
            To Date
            <input type="date" value={toDate} min={fromDate || undefined}
              onChange={e => setToDate(e.target.value)} className={`${inputStyle} mt-2 block`} />
          </label>
          <button onClick={clearFilters} className={secondary}>Clear Filters</button>
        </div>
      </section>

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

      {/* ANALYTICS */}
      <div className="mb-7 grid gap-5 xl:grid-cols-3">
        <section className={`${panel} xl:col-span-2`}>
          <h2 className="font-semibold">Performance Trend</h2>
          <p className="mt-1 text-xs text-gray-500">Assessment scores and code quality over time.</p>
          <div className="my-5 flex flex-wrap gap-5 text-xs text-gray-500">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-[#AD4719]" /> Assessment Score
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-blue-500" /> Code Quality
            </span>
          </div>
          <PerformanceChart records={chronological} />
        </section>

        <section className={panel}>
          <h2 className="font-semibold">Overall Performance Summary</h2>
         <div className="my-6 flex justify-center">
            <div
                className="relative flex h-40 w-40 items-center justify-center rounded-full"
                style={{
                background: `conic-gradient(
                    #AD4719 ${animatedScore}%,
                    #F1DFD3 ${animatedScore}%
                )`,
                }}
            >
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <h3 className="text-3xl font-bold text-[#AD4719]">
                    {filtered.length ? `${animatedScore}%` : "--"}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                    Average Score
                </p>
                </div>
            </div>
            </div>
          <div className="space-y-4">
            {[
              ["Average Code Quality", filtered.length ? `${average(filtered, "quality")}%` : "--"],
              ["Performance Level", filtered.length ? getLevel(average(filtered, "score")) : "--"],
              ["Passed Assessments", passed],
              ["Failed Assessments", filtered.length - passed],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3 border-b border-gray-100 pb-3 text-xs">
                <span className="text-gray-500">{label}</span>
                <span className="font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* LANGUAGE PERFORMANCE */}
      <section className={`${panel} mb-7`}>
        <h2 className="font-semibold">Language-wise Performance</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {["Python", "Java", "C"].map(lang => {
            const records = filtered.filter(item => item.language === lang);
            return (
              <div key={lang} className="space-y-4 rounded-xl border border-gray-200 p-5">
                <h3 className="flex items-center gap-2 font-semibold">
                  <FiCode className="text-[#AD4719]" /> {lang}
                </h3>
                <p className="text-xs text-gray-500">{records.length} completed assessments</p>
                {records.length ? (
                  <>
                    <Bar label="Average Score" score={average(records, "score")} />
                    <Bar label="Code Quality" score={average(records, "quality")} color="bg-blue-500" />
                  </>
                ) : <p className="text-sm text-gray-400">No assessment records.</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* HISTORY TABLE */}
      <section className="mb-7 overflow-hidden rounded-xl border border-gray-200">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-semibold">Assessment Performance History</h2>
            <p className="mt-1 text-xs text-gray-500">Showing {sorted.length} published assessment records.</p>
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} className={inputStyle}>
            <option>Latest</option><option>Highest Score</option><option>Lowest Score</option>
          </select>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                {["S.No", "Assessment", "Language", "Date", "Score", "Code Quality", "Result", "Action"].map(label => (
                  <th key={label} className="px-5 py-4 font-semibold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-[#FFFBF8]">
                  <td className="px-5 py-4">{index + 1}</td>
                  <td className="px-5 py-4">
                    <p className="font-semibold">{item.title}</p>
                    <p className="mt-1 text-xs text-gray-400">{item.id}</p>
                  </td>
                  <td className="px-5 py-4">{item.language}</td>
                  <td className="px-5 py-4">{formatDate(item.date)}</td>
                  <td className="px-5 py-4 font-bold text-[#AD4719]">{item.score}%</td>
                  <td className="px-5 py-4">{item.quality}%</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      item.score >= 40 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
                    }`}>{item.score >= 40 ? "Pass" : "Fail"}</span>
                  </td>
                  <td className="px-5 py-4">
                    <button onClick={() => navigate("/student/results", {
                      state: { assessmentId: item.id },
                    })} className={secondary}>
                      <FiEye size={16} /> View Result
                    </button>
                  </td>
                </tr>
              ))}
              {!sorted.length && (
                <tr><td colSpan={8} className="py-14 text-center text-gray-500">
                  No matching performance records.
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* IMPROVEMENT RECOMMENDATIONS */}
      <section className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <div>
          <h2 className="font-semibold">Continue Improving Your Performance</h2>
          <p className="mt-2 text-xs text-gray-500">
            Follow recommended learning activities and practice weak programming topics.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => navigate("/student/skill-gaps")} className={secondary}>
            View Skill Gaps
          </button>
          <button onClick={() => navigate("/student/learning-roadmap")} className={primary}>
            Learning Roadmap <FiArrowRight size={16} />
          </button>
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
        <FiInfo size={18} className="shrink-0 text-[#AD4719]" />
        <p className="text-xs leading-6 text-gray-500">
          Demo Mode: Performance statistics are calculated from sample published
          assessment records. Improvement represents the difference between the
          earliest and latest scores within the selected filters.
        </p>
      </div>
    </div>
  );
}
