
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiBriefcase, FiTarget, FiCheckCircle, FiAlertTriangle,
  FiChevronRight, FiTrendingUp, FiArrowRight,
  FiCode, FiBookOpen, FiSave, FiInfo, FiAward,
} from "react-icons/fi";

// ================= DUMMY STUDENT SKILLS =================

const studentSkills = {
  Python: 72,
  Java: 64,
  C: 58,
  "Problem Solving": 66,
  DSA: 48,
  "Code Quality": 68,
};

// ================= ROLE BENCHMARKS =================

const benchmarks = [
  {
    id: "BM001",
    role: "Python Developer",
    skills: {
      Python: 85, Java: 40, C: 40,
      "Problem Solving": 80, DSA: 75, "Code Quality": 80,
    },
  },
  {
    id: "BM002",
    role: "Java Developer",
    skills: {
      Python: 40, Java: 85, C: 40,
      "Problem Solving": 80, DSA: 80, "Code Quality": 80,
    },
  },
  {
    id: "BM003",
    role: "Software Developer",
    skills: {
      Python: 70, Java: 70, C: 65,
      "Problem Solving": 80, DSA: 80, "Code Quality": 75,
    },
  },
  {
    id: "BM004",
    role: "Embedded Systems Developer",
    skills: {
      Python: 50, Java: 40, C: 90,
      "Problem Solving": 80, DSA: 70, "Code Quality": 80,
    },
  },
];

const recommendations = {
  Python: "Practice Python programming, functions and data structures.",
  Java: "Improve Java fundamentals, OOP and collections.",
  C: "Practice arrays, pointers and memory management.",
  "Problem Solving": "Solve logical programming and algorithmic problems.",
  DSA: "Focus on searching, sorting and data structures.",
  "Code Quality": "Improve readability, error handling and code optimization.",
};

const practiceTopics = {
  Python: "Variables and Data Types",
  Java: "Object-Oriented Programming",
  C: "Pointers and Memory Management",
  "Problem Solving": "Loops and Conditions",
  DSA: "Searching and Sorting",
};

const storageKey = "codedex_student_2_preferred_role";

// ================= HELPERS =================

const readPreferredRole = () => {
  try {
    const saved = localStorage.getItem(storageKey);
    return benchmarks.some(item => item.id === saved) ? saved : "BM002";
  } catch {
    return "BM002";
  }
};

const calculateReadiness = benchmark => {
  const requirements = Object.entries(benchmark.skills)
    .filter(([, required]) => required > 0);

  const comparisons = requirements.map(([skill, required]) => ({
    skill,
    current: studentSkills[skill] || 0,
    required,
    gap: Math.max(0, required - (studentSkills[skill] || 0)),
  }));

  const score = requirements.length
    ? Math.round(
        comparisons.reduce(
          (sum, item) => sum + Math.min(item.current / item.required, 1), 0
        ) / requirements.length * 100
      )
    : 0;

  const gaps = comparisons.filter(item => item.gap > 0);

  return {
    score,
    comparisons,
    gaps,
    met: comparisons.length - gaps.length,
    status: !gaps.length && comparisons.length
      ? "Ready"
      : score >= 65 ? "Nearly Ready" : "Needs Improvement",
  };
};

// ================= STYLES =================

const panel = "rounded-xl border border-gray-200 bg-white p-5";

const primary =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";

const secondary =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

const Badge = ({ value }) => (
  <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${
    ["Ready", "Achieved"].includes(value)
      ? "bg-green-50 text-green-700"
      : value === "Nearly Ready"
        ? "bg-amber-50 text-amber-700"
        : "bg-red-50 text-red-600"
  }`}>{value}</span>
);

const ProgressBar = ({ label, value, color = "bg-[#AD4719]" }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold">{value}%</span>
    </div>
    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div className={`h-full rounded-full ${color}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  </div>
);

// ================= MAIN COMPONENT =================

export default function StudentPlacementReadiness() {
  const navigate = useNavigate();
  const [preferredRole, setPreferredRole] = useState(readPreferredRole);
  const [selectedRole, setSelectedRole] = useState(preferredRole);
  const [filter, setFilter] = useState("All");

  const benchmark = benchmarks.find(item => item.id === selectedRole);
  const readiness = calculateReadiness(benchmark);

  const savePreferredRole = () => {
    setPreferredRole(selectedRole);

    try {
      localStorage.setItem(storageKey, selectedRole);
      toast.success("Preferred job role saved successfully.");
    } catch {
      toast.warning("Preferred role updated for this session only.");
    }
  };

  const stats = [
    ["Readiness Score", `${readiness.score}%`, FiTarget],
    ["Required Skills", readiness.comparisons.length, FiBookOpen],
    ["Benchmarks Achieved", readiness.met, FiCheckCircle],
    ["Skill Gaps", readiness.gaps.length, FiAlertTriangle],
    ["Placement Status", readiness.status, FiBriefcase],
  ];

  const filtered = readiness.comparisons.filter(item =>
    filter === "All" ||
    (filter === "Achieved" && item.gap === 0) ||
    (filter === "Skill Gaps" && item.gap > 0)
  );

  const practice = skill => {
    if (skill === "Code Quality") {
      navigate("/student/ai-feedback");
      return;
    }

    navigate("/student/practice-questions", {
      state: { topic: practiceTopics[skill] },
    });
  };

  return (
    <div className="min-h-full bg-white text-gray-800">

      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      {/* HEADER */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Placement Readiness</span>
      </div>

      <h1 className="text-3xl font-bold">Placement Readiness</h1>
      <p className="mb-7 mt-2 text-sm text-gray-500">
        Evaluate your programming skills against role-based placement benchmarks.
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

      {/* PREFERRED ROLE */}

      <section className={`${panel} mb-7`}>
        <h2 className="flex items-center gap-2 font-semibold">
          <FiBriefcase className="text-[#AD4719]" /> Preferred Job Role
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Select your career goal to view the corresponding skill requirements.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <select value={selectedRole}
            onChange={e => { setSelectedRole(e.target.value); setFilter("All"); }}
            aria-label="Select preferred job role"
            className="min-w-[240px] flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719]">
            {benchmarks.map(item => (
              <option key={item.id} value={item.id}>{item.role}</option>
            ))}
          </select>

          <button onClick={savePreferredRole} className={primary}>
            <FiSave size={16} /> Save Preferred Role
          </button>
        </div>

        <p className="mt-3 text-xs text-gray-500">
          Saved preference: {benchmarks.find(item => item.id === preferredRole)?.role}
        </p>
      </section>

      {/* READINESS ANALYTICS */}

      <div className="mb-7 grid gap-5 xl:grid-cols-3">

        <section className={panel}>
          <h2 className="font-semibold">Overall Placement Readiness</h2>
          <p className="mt-2 text-xs text-gray-500">{benchmark.role}</p>

          <div className="my-7 flex justify-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#AD4719 ${readiness.score}%, #F1DFD3 0)`,
              }}>
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                <h3 className="text-4xl font-bold text-[#AD4719]">{readiness.score}%</h3>
                <p className="mt-2 text-xs text-gray-500">Readiness Score</p>
              </div>
            </div>
          </div>

          <div className="text-center"><Badge value={readiness.status} /></div>

          <p className="mt-5 text-center text-xs leading-6 text-gray-500">
            {readiness.met} of {readiness.comparisons.length} skill benchmarks achieved.
          </p>
        </section>

        <section className={`${panel} xl:col-span-2`}>
          <h2 className="font-semibold">Current Skills vs Required Skills</h2>

          <div className="my-4 flex gap-5 text-xs text-gray-500">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-[#AD4719]" /> Current Skill
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-gray-400" /> Required Skill
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {readiness.comparisons.map(item => (
              <div key={item.skill} className="space-y-3 rounded-lg border border-gray-100 p-4">
                <h3 className="text-sm font-semibold">{item.skill}</h3>
                <ProgressBar label="Current" value={item.current} />
                <ProgressBar label="Required" value={item.required} color="bg-gray-400" />

                <p className={`text-xs font-semibold ${item.gap ? "text-red-500" : "text-green-600"}`}>
                  {item.gap ? `${item.gap} pts improvement needed` : "Benchmark achieved"}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ROLE COMPARISON */}

      <section className={`${panel} mb-7`}>
        <h2 className="font-semibold">Career Role Comparison</h2>
        <p className="mt-1 text-xs text-gray-500">
          Compare your readiness across available career roles.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {benchmarks.map(item => {
            const result = calculateReadiness(item);

            return (
              <button key={item.id}
                onClick={() => { setSelectedRole(item.id); setFilter("All"); }}
                className={`cursor-pointer rounded-xl border p-4 text-left ${
                  selectedRole === item.id
                    ? "border-[#AD4719] bg-[#FFF8F3]"
                    : "border-gray-200 hover:border-[#EACDBB]"
                }`}>
                <FiBriefcase size={22} className="mb-4 text-[#AD4719]" />
                <h3 className="text-sm font-semibold">{item.role}</h3>
                <h2 className="my-4 text-3xl font-bold text-[#AD4719]">{result.score}%</h2>
                <ProgressBar label="Readiness" value={result.score} />
                <div className="mt-4"><Badge value={result.status} /></div>
                <p className="mt-3 text-xs text-gray-500">{result.gaps.length} skill gaps</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* SKILL BENCHMARK TABLE */}

      <section className="mb-7 overflow-hidden rounded-xl border border-gray-200">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold">Detailed Skill Benchmark Analysis</h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {["All", "Achieved", "Skill Gaps"].map(item => (
              <button key={item} onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-semibold ${
                  filter === item
                    ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                    : "border-gray-200 text-gray-500"
                }`}>{item}</button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                {["Skill", "Current Score", "Required Score", "Skill Gap", "Status", "Action"].map(item => (
                  <th key={item} className="px-5 py-4 font-semibold">{item}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filtered.map(item => (
                <tr key={item.skill} className="border-b border-gray-100 hover:bg-[#FFFBF8]">
                  <td className="px-5 py-4 font-semibold">{item.skill}</td>
                  <td className="px-5 py-4">{item.current}%</td>
                  <td className="px-5 py-4">{item.required}%</td>
                  <td className={`px-5 py-4 font-semibold ${item.gap ? "text-red-500" : "text-green-600"}`}>
                    {item.gap} pts
                  </td>
                  <td className="px-5 py-4">
                    <Badge value={item.gap ? "Needs Improvement" : "Achieved"} />
                  </td>
                  <td className="px-5 py-4">
                    <button onClick={() => practice(item.skill)} className={secondary}>
                      <FiCode size={16} /> Improve Skill
                    </button>
                  </td>
                </tr>
              ))}

              {!filtered.length && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500">
                    No matching skill records.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* IMPROVEMENT RECOMMENDATIONS */}

      <section className={`${panel} mb-7`}>
        <h2 className="flex items-center gap-2 font-semibold">
          <FiTrendingUp className="text-[#AD4719]" /> Personalized Improvement Recommendations
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[...readiness.gaps].sort((a, b) => b.gap - a.gap).map(item => (
            <div key={item.skill} className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold">{item.skill}</h3>
                <span className="text-xs font-semibold text-red-500">
                  {item.gap} pts gap
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {recommendations[item.skill]}
              </p>

              <button onClick={() => practice(item.skill)}
                className={`${secondary} mt-4`}>
                Start Learning <FiArrowRight size={15} />
              </button>
            </div>
          ))}

          {!readiness.gaps.length && (
            <div className="rounded-xl bg-green-50 p-5 text-green-700">
              <FiAward size={30} className="mb-3" />
              All configured skill benchmarks have been achieved.
            </div>
          )}
        </div>
      </section>

      {/* LEARNING ROADMAP */}

      <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <div>
          <h2 className="font-semibold">Improve Your Career Readiness</h2>
          <p className="mt-2 text-xs text-gray-500">
            Follow your personalized learning roadmap to strengthen your skills.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={() => navigate("/student/role-benchmark")} className={secondary}>
            View Role Benchmarks
          </button>

          <button onClick={() => navigate("/student/learning-roadmap")} className={primary}>
            Learning Roadmap <FiArrowRight size={16} />
          </button>
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
        <FiInfo size={18} className="shrink-0 text-[#AD4719]" />
        <p className="text-xs leading-6 text-gray-500">
          Demo Mode: Readiness is calculated from sample skill scores and
          configured role benchmarks. It does not represent an actual hiring
          probability or guarantee placement.
        </p>
      </div>
    </div>
  );
}
