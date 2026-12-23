
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiBriefcase, FiTarget, FiCheckCircle, FiCode,
  FiChevronRight, FiArrowRight, FiBookOpen,
  FiTrendingUp, FiInfo, FiSave, FiAlertCircle,
} from "react-icons/fi";

// ================= DUMMY DATA =================

const studentSkills = {
  Python: 72, Java: 64, C: 58,
  "Problem Solving": 66, DSA: 48, "Code Quality": 68,
};

const skills = Object.keys(studentSkills);

const benchmarks = [
  {
    id: "BM001",
    role: "Python Developer",
    description: "Develop Python applications, backend services and automation solutions.",
    requirements: [85, 40, 40, 80, 75, 80],
    concepts: ["Python Fundamentals", "Functions", "Data Structures", "Exception Handling", "OOP"],
    preparation: ["Practice Python coding problems.", "Improve data structure knowledge.", "Build small Python applications."],
  },
  {
    id: "BM002",
    role: "Java Developer",
    description: "Develop object-oriented applications and reliable Java-based software solutions.",
    requirements: [40, 85, 40, 80, 80, 80],
    concepts: ["Core Java", "OOP", "Collections", "Exception Handling", "Data Structures"],
    preparation: ["Master Java OOP concepts.", "Practice Java collections.", "Improve searching and sorting algorithms."],
  },
  {
    id: "BM003",
    role: "Software Developer",
    description: "Design, develop, test and maintain software applications.",
    requirements: [70, 70, 65, 80, 80, 75],
    concepts: ["Programming Fundamentals", "Algorithms", "Debugging", "OOP", "Software Testing"],
    preparation: ["Strengthen programming fundamentals.", "Solve algorithmic problems regularly.", "Improve code readability and testing."],
  },
  {
    id: "BM004",
    role: "Embedded Systems Developer",
    description: "Develop software for embedded devices and hardware-oriented applications.",
    requirements: [50, 40, 90, 80, 70, 80],
    concepts: ["C Programming", "Pointers", "Memory Management", "Bitwise Operations", "Debugging"],
    preparation: ["Practice C programming.", "Understand pointers and memory allocation.", "Learn hardware-software interaction."],
  },
];

const storageKey = "codedex_student_2_preferred_role";

const readRole = () => {
  try {
    const saved = localStorage.getItem(storageKey);
    return benchmarks.some(item => item.id === saved) ? saved : "BM002";
  } catch {
    return "BM002";
  }
};

const analyzeRole = role => {
  const comparisons = skills.map((skill, index) => ({
    skill,
    current: studentSkills[skill],
    required: role.requirements[index],
    gap: Math.max(0, role.requirements[index] - studentSkills[skill]),
  })).filter(item => item.required > 0);

  const score = Math.round(
    comparisons.reduce((sum, item) =>
      sum + Math.min(item.current / item.required, 1), 0
    ) / comparisons.length * 100
  );

  const gaps = comparisons.filter(item => item.gap > 0);

  return {
    comparisons, score, gaps,
    achieved: comparisons.length - gaps.length,
    status: gaps.length === 0 ? "Ready" :
      score >= 65 ? "Nearly Ready" : "Needs Improvement",
  };
};

const panel = "rounded-xl border border-gray-200 bg-white p-5";
const primary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";
const secondary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

const Badge = ({ value }) => (
  <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${
    ["Ready", "Achieved"].includes(value) ? "bg-green-50 text-green-700" :
    value === "Nearly Ready" ? "bg-amber-50 text-amber-700" :
    "bg-red-50 text-red-600"
  }`}>{value}</span>
);

const Bar = ({ value, color = "bg-[#AD4719]" }) => (
  <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
    <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
  </div>
);

// ================= MAIN COMPONENT =================

export default function RoleBasedBenchmark() {
  const navigate = useNavigate();
  const [preferred, setPreferred] = useState(readRole);
  const [selected, setSelected] = useState(preferred);
  const [filter, setFilter] = useState("All");

  const role = benchmarks.find(item => item.id === selected);
  const analysis = analyzeRole(role);

  const rankedRoles = benchmarks.map(item => ({
    ...item, ...analyzeRole(item),
  })).sort((a, b) => b.score - a.score);

  const bestRole = rankedRoles[0];

  const filtered = analysis.comparisons.filter(item =>
    filter === "All" ||
    (filter === "Achieved" && item.gap === 0) ||
    (filter === "Skill Gaps" && item.gap > 0)
  );

  const saveRole = () => {
    setPreferred(selected);
    try {
      localStorage.setItem(storageKey, selected);
      toast.success("Preferred career role saved successfully.");
    } catch {
      toast.warning("Preference updated for this session only.");
    }
  };

  const stats = [
    ["Available Roles", benchmarks.length, FiBriefcase],
    ["Highest Role Readiness", `${bestRole.score}%`, FiTrendingUp],
    ["Selected Role Readiness", `${analysis.score}%`, FiTarget],
    ["Benchmarks Achieved", analysis.achieved, FiCheckCircle],
  ];

  return (
    <div className="min-h-full bg-white text-gray-800">
      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      {/* HEADER */}
      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Role-Based Benchmark</span>
      </div>

      <h1 className="text-3xl font-bold">Role-Based Benchmark</h1>
      <p className="mb-7 mt-2 text-sm text-gray-500">
        Explore career requirements and compare your skills with placement benchmarks.
      </p>

      {/* STATISTICS */}
      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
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

      {/* RECOMMENDED ROLE */}
      <section className="mb-7 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-[#AD4719] p-4 text-white">
            <FiBriefcase size={28} />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#AD4719]">HIGHEST BENCHMARK MATCH</p>
            <h2 className="mt-2 text-xl font-bold">{bestRole.role}</h2>
            <p className="mt-2 text-sm text-gray-600">
              Your current skills match {bestRole.score}% of this role's configured benchmarks.
            </p>
          </div>
        </div>
        <button onClick={() => {
          setSelected(bestRole.id); setFilter("All");
        }} className={primary}>
          Explore Role <FiArrowRight />
        </button>
      </section>

      {/* CAREER ROLE CARDS */}
      <h2 className="mb-5 text-lg font-semibold">Available Career Roles</h2>
      <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {benchmarks.map(item => {
          const result = analyzeRole(item);
          return (
            <button key={item.id}
              onClick={() => { setSelected(item.id); setFilter("All"); }}
              className={`cursor-pointer rounded-xl border p-5 text-left transition-all ${
                selected === item.id
                  ? "border-[#AD4719] bg-[#FFF8F3]"
                  : "border-gray-200 bg-white hover:border-[#EACDBB]"
              }`}>
              <FiBriefcase size={25} className="mb-4 text-[#AD4719]" />
              <h3 className="font-semibold">{item.role}</h3>
              {preferred === item.id && (
                <p className="mt-2 text-xs font-medium text-[#AD4719]">Preferred Role</p>
              )}
              <p className="mt-3 text-xs leading-6 text-gray-500">{item.description}</p>
              <h2 className="my-4 text-3xl font-bold text-[#AD4719]">{result.score}%</h2>
              <Bar value={result.score} />
              <div className="mt-4"><Badge value={result.status} /></div>
            </button>
          );
        })}
      </div>

      {/* SELECTED ROLE */}
      <section className={`${panel} mb-7`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#AD4719]">SELECTED CAREER ROLE</p>
            <h2 className="mt-2 text-2xl font-bold">{role.role}</h2>
            <p className="mt-2 text-sm text-gray-500">{role.description}</p>
          </div>
          <button onClick={saveRole} className={primary}>
            <FiSave size={16} /> Save as Preferred Role
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["Readiness", `${analysis.score}%`],
            ["Required Skills", analysis.comparisons.length],
            ["Achieved Skills", analysis.achieved],
            ["Skill Gaps", analysis.gaps.length],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg bg-gray-50 p-4">
              <p className="text-xs text-gray-500">{label}</p>
              <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">{value}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* BENCHMARK COMPARISON */}
      <section className="mb-7 overflow-hidden rounded-xl border border-gray-200">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold">Role-Specific Skill Requirements</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {["All", "Achieved", "Skill Gaps"].map(item => (
              <button key={item} onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-semibold ${
                  filter === item ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]" :
                  "border-gray-200 text-gray-500"
                }`}>{item}</button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                {["Skill", "Current Score", "Required Score", "Gap", "Status"].map(label => (
                  <th key={label} className="px-5 py-4 font-semibold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.skill} className="border-b border-gray-100 hover:bg-[#FFFBF8]">
                  <td className="px-5 py-4 font-semibold">{item.skill}</td>
                  <td className="px-5 py-4">
                    <div className="mb-2">{item.current}%</div>
                    <div className="w-24"><Bar value={item.current} /></div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="mb-2">{item.required}%</div>
                    <div className="w-24"><Bar value={item.required} color="bg-gray-400" /></div>
                  </td>
                  <td className={`px-5 py-4 font-semibold ${item.gap ? "text-red-500" : "text-green-600"}`}>
                    {item.gap} pts
                  </td>
                  <td className="px-5 py-4">
                    <Badge value={item.gap ? "Needs Improvement" : "Achieved"} />
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr><td colSpan={5} className="py-12 text-center text-gray-500">No matching skills.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ALL ROLE REQUIREMENTS */}
      <section className="mb-7 overflow-hidden rounded-xl border border-gray-200">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold">All Career Role Benchmark Comparison</h2>
          <p className="mt-2 text-xs text-gray-500">
            Compare minimum skill requirements across career roles.
          </p>
        </div>
        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4">Career Role</th>
                {skills.map(skill => <th key={skill} className="px-5 py-4">{skill}</th>)}
                <th className="px-5 py-4">Readiness</th>
              </tr>
            </thead>
            <tbody>
              {rankedRoles.map(item => (
                <tr key={item.id} className="border-b border-gray-100">
                  <td className="px-5 py-4 font-semibold">{item.role}</td>
                  {item.requirements.map((value, index) => (
                    <td key={index} className={`px-5 py-4 ${
                      studentSkills[skills[index]] >= value ? "text-green-600" : "text-red-500"
                    }`}>{value}%</td>
                  ))}
                  <td className="px-5 py-4 font-bold text-[#AD4719]">{item.score}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* PREPARATION PLAN */}
      <div className="mb-7 grid gap-5 xl:grid-cols-2">
        <section className={panel}>
          <h2 className="flex items-center gap-2 font-semibold">
            <FiBookOpen className="text-[#AD4719]" /> Important Concepts
          </h2>
          <div className="mt-5 space-y-3">
            {role.concepts.map(concept => (
              <div key={concept} className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
                <FiCode className="text-[#AD4719]" />
                <span className="text-sm">{concept}</span>
              </div>
            ))}
          </div>
        </section>

        <section className={panel}>
          <h2 className="flex items-center gap-2 font-semibold">
            <FiTarget className="text-[#AD4719]" /> Role Preparation Plan
          </h2>
          <div className="mt-5 space-y-3">
            {role.preparation.map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] font-bold text-[#AD4719]">
                  {index + 1}
                </span>
                <p className="text-sm text-gray-600">{item}</p>
              </div>
            ))}
          </div>

          {analysis.gaps.length > 0 && (
            <div className="mt-5 flex items-start gap-3 rounded-lg bg-amber-50 p-4">
              <FiAlertCircle className="mt-1 shrink-0 text-amber-600" />
              <p className="text-sm text-amber-700">
                Priority skill: {[...analysis.gaps].sort((a, b) => b.gap - a.gap)[0].skill}.
                Focus on closing your largest benchmark gap first.
              </p>
            </div>
          )}

          <button onClick={() => navigate("/student/learning-roadmap")}
            className={`${primary} mt-5 w-full`}>
            View Learning Roadmap <FiArrowRight />
          </button>
        </section>
      </div>

      {/* NAVIGATION */}
      <section className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <div>
          <h2 className="font-semibold">Track Your Placement Preparation</h2>
          <p className="mt-2 text-xs text-gray-500">Review detailed readiness and improvement recommendations.</p>
        </div>
        <button onClick={() => navigate("/student/placement-readiness")} className={primary}>
          Placement Readiness <FiArrowRight />
        </button>
      </section>

      <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
        <FiInfo size={18} className="shrink-0 text-[#AD4719]" />
        <p className="text-xs leading-6 text-gray-500">
          Demo Mode: These benchmarks are sample faculty-defined requirements,
          not verified employer hiring criteria. Readiness scores indicate
          benchmark achievement, not employment probability.
        </p>
      </div>
    </div>
  );
}
