import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiBriefcase,
  FiUsers,
  FiTarget,
  FiCheckCircle,
  FiAlertTriangle,
  FiTrendingUp,
  FiSearch,
  FiEye,
  FiX,
  FiDownload,
  FiChevronRight,
  FiCode,
  FiAward,
  FiBarChart2,
  FiActivity,
} from "react-icons/fi";

// ================= DUMMY ROLE BENCHMARKS =================

const roleBenchmarks = [
  {
    id: 1,
    role: "Python Developer",
    requiredSkills: {
      Python: 85,
      Java: 40,
      C: 40,
      "Problem Solving": 80,
      DSA: 75,
      "Code Quality": 80,
    },
  },
  {
    id: 2,
    role: "Java Developer",
    requiredSkills: {
      Python: 40,
      Java: 85,
      C: 40,
      "Problem Solving": 80,
      DSA: 80,
      "Code Quality": 80,
    },
  },
  {
    id: 3,
    role: "Software Developer",
    requiredSkills: {
      Python: 70,
      Java: 70,
      C: 65,
      "Problem Solving": 80,
      DSA: 80,
      "Code Quality": 75,
    },
  },
  {
    id: 4,
    role: "Embedded Systems Developer",
    requiredSkills: {
      Python: 50,
      Java: 40,
      C: 90,
      "Problem Solving": 80,
      DSA: 70,
      "Code Quality": 80,
    },
  },
];

// ================= DUMMY STUDENT DATA =================

const initialStudents = [
  {
    id: 1,
    fullName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    preferredRole: "Python Developer",
    assessmentsCompleted: 8,
    totalAssessments: 10,

    skills: {
      Python: 88,
      Java: 76,
      C: 79,
      "Problem Solving": 85,
      DSA: 78,
      "Code Quality": 84,
    },

    lastUpdated: "28/11/2026",
  },
  {
    id: 2,
    fullName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    preferredRole: "Java Developer",
    assessmentsCompleted: 7,
    totalAssessments: 10,

    skills: {
      Python: 72,
      Java: 64,
      C: 58,
      "Problem Solving": 66,
      DSA: 48,
      "Code Quality": 68,
    },

    lastUpdated: "28/11/2026",
  },
  {
    id: 3,
    fullName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    preferredRole: "Embedded Systems Developer",
    assessmentsCompleted: 5,
    totalAssessments: 10,

    skills: {
      Python: 48,
      Java: 40,
      C: 55,
      "Problem Solving": 45,
      DSA: 35,
      "Code Quality": 42,
    },

    lastUpdated: "27/11/2026",
  },
];

// ================= CONSTANTS =================

const departments = ["CSE", "ECE", "IT"];

const yearLabels = {
  1: "1st Year",
  2: "2nd Year",
  3: "3rd Year",
  4: "4th Year",
};

const readinessLevels = [
  "Ready",
  "Nearly Ready",
  "Needs Improvement",
];

const readinessStyles = {
  Ready: "bg-green-50 text-green-700",
  "Nearly Ready": "bg-amber-50 text-amber-700",
  "Needs Improvement": "bg-red-50 text-red-600",
};

// ================= HELPER FUNCTIONS =================

const getBenchmark = (role) => {
  return roleBenchmarks.find(
    (item) => item.role === role
  );
};

// ================= CALCULATE READINESS SCORE =================

const calculateReadiness = (
  student,
  role = student.preferredRole
) => {
  const benchmark = getBenchmark(role);

  if (!benchmark) return 0;

  const requiredSkills = Object.entries(
    benchmark.requiredSkills
  );

  if (!requiredSkills.length) return 0;

  const totalCoverage = requiredSkills.reduce(
    (sum, [skill, requiredScore]) => {

      const actualScore = student.skills[skill] || 0;

      const coverage =
        requiredScore > 0
          ? Math.min(actualScore / requiredScore, 1)
          : 1;

      return sum + coverage;

    },
    0
  );

  return Math.round(
    (totalCoverage / requiredSkills.length) * 100
  );
};

// ================= IDENTIFY SKILL GAPS =================

const getSkillGaps = (
  student,
  role = student.preferredRole
) => {

  const benchmark = getBenchmark(role);

  if (!benchmark) return [];

  return Object.entries(benchmark.requiredSkills)
    .map(([skill, required]) => {

      const actual = student.skills[skill] || 0;

      return {
        skill,
        actual,
        required,
        gap: Math.max(required - actual, 0),
      };

    })
    .filter((item) => item.gap > 0)
    .sort((a, b) => b.gap - a.gap);
};

// ================= READINESS CLASSIFICATION =================

const getReadinessLevel = (
  student,
  role = student.preferredRole
) => {

  const score = calculateReadiness(student, role);

  const gaps = getSkillGaps(student, role);

  if (score >= 85 && gaps.length === 0) {
    return "Ready";
  }

  if (score >= 65) {
    return "Nearly Ready";
  }

  return "Needs Improvement";
};

// ================= SCORE COLORS =================

const getScoreColor = (score) => {

  if (score >= 85) return "text-green-600";

  if (score >= 65) return "text-amber-600";

  return "text-red-500";
};

const getProgressColor = (score) => {

  if (score >= 85) return "bg-green-500";

  if (score >= 65) return "bg-amber-500";

  return "bg-red-500";
};

// ================= MAIN COMPONENT =================

const PlacementReadiness = () => {

  // ================= STATES =================

  const [students] = useState(initialStudents);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [yearFilter, setYearFilter] =
    useState("All");

  const [roleFilter, setRoleFilter] =
    useState("All");

  const [readinessFilter, setReadinessFilter] =
    useState("All");

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [comparisonRole, setComparisonRole] =
    useState("");

  const [activeTab, setActiveTab] =
    useState("overview");

  // ================= STATISTICS =================

  const totalStudents = students.length;

  const readyStudents = students.filter(
    (item) => getReadinessLevel(item) === "Ready"
  ).length;

  const nearlyReadyStudents = students.filter(
    (item) =>
      getReadinessLevel(item) === "Nearly Ready"
  ).length;

  const improvementStudents = students.filter(
    (item) =>
      getReadinessLevel(item) === "Needs Improvement"
  ).length;

  const averageReadiness = totalStudents
    ? Math.round(
        students.reduce(
          (sum, item) =>
            sum + calculateReadiness(item),
          0
        ) / totalStudents
      )
    : 0;

  const stats = [
    {
      title: "Students Analyzed",
      value: totalStudents,
      icon: FiUsers,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Placement Ready",
      value: readyStudents,
      icon: FiCheckCircle,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Nearly Ready",
      value: nearlyReadyStudents,
      icon: FiTrendingUp,
      background: "bg-amber-50",
      color: "text-amber-600",
    },
    {
      title: "Needs Improvement",
      value: improvementStudents,
      icon: FiAlertTriangle,
      background: "bg-red-50",
      color: "text-red-500",
    },
    {
      title: "Average Readiness",
      value: `${averageReadiness}%`,
      icon: FiTarget,
      background: "bg-blue-50",
      color: "text-blue-600",
    },
  ];

  // ================= DEPARTMENT ANALYSIS =================

  const departmentAnalysis = departments.map(
    (department) => {

      const departmentStudents = students.filter(
        (item) => item.department === department
      );

      const average = departmentStudents.length
        ? Math.round(
            departmentStudents.reduce(
              (sum, item) =>
                sum + calculateReadiness(item),
              0
            ) / departmentStudents.length
          )
        : null;

      return {
        department,
        total: departmentStudents.length,
        average,
      };
    }
  );

  // ================= ROLE ANALYSIS =================

  const roleAnalysis = roleBenchmarks.map(
    (benchmark) => {

      const roleStudents = students.filter(
        (item) =>
          item.preferredRole === benchmark.role
      );

      const average = roleStudents.length
        ? Math.round(
            roleStudents.reduce(
              (sum, item) =>
                sum + calculateReadiness(item),
              0
            ) / roleStudents.length
          )
        : null;

      return {
        role: benchmark.role,
        count: roleStudents.length,
        average,
      };
    }
  );

  // ================= SEARCH AND FILTER =================

  const filteredStudents = students.filter((item) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      item.fullName,
      item.rollNumber,
      item.department,
      item.preferredRole,
    ].some((value) =>
      value.toLowerCase().includes(searchValue)
    );

    const matchesDepartment =
      departmentFilter === "All" ||
      item.department === departmentFilter;

    const matchesYear =
      yearFilter === "All" ||
      item.year === yearFilter;

    const matchesRole =
      roleFilter === "All" ||
      item.preferredRole === roleFilter;

    const matchesReadiness =
      readinessFilter === "All" ||
      getReadinessLevel(item) === readinessFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesYear &&
      matchesRole &&
      matchesReadiness
    );
  });

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");
    setDepartmentFilter("All");
    setYearFilter("All");
    setRoleFilter("All");
    setReadinessFilter("All");
  };

  // ================= VIEW STUDENT =================

  const handleView = (student) => {

    setSelectedStudent(student);

    setComparisonRole(student.preferredRole);

    setActiveTab("overview");
  };

  const closeModal = () => {

    setSelectedStudent(null);

    setComparisonRole("");

    setActiveTab("overview");
  };

  // ================= EXPORT CSV =================

  const handleExport = () => {

    if (!filteredStudents.length) {

      toast.warning(
        "No placement readiness records available."
      );

      return;
    }

    try {

      const headers = [
        "Student Name",
        "Roll Number",
        "Department",
        "Year",
        "Section",
        "Preferred Role",
        "Readiness Score",
        "Readiness Level",
        "Skill Gaps",
        "Assessments Completed",
        "Last Updated",
      ];

      const rows = filteredStudents.map((student) => [

        student.fullName,
        student.rollNumber,
        student.department,
        yearLabels[student.year],
        student.section,
        `${calculateReadiness(student)}%`,
        getReadinessLevel(student),

        getSkillGaps(student)
          .map(
            (item) =>
              `${item.skill}: ${item.gap} points`
          )
          .join("; "),

        student.assessmentsCompleted,
        student.lastUpdated,
      ]);

      const escapeCSV = (value) => {

        let text = String(value ?? "");

        if (/^[=+\-@\t\r]/.test(text)) {
          text = "'" + text;
        }

        return `"${text.replace(/"/g, '""')}"`;
      };

      const csvContent = [headers, ...rows]
        .map((row) =>
          row.map(escapeCSV).join(",")
        )
        .join("\r\n");

      const blob = new Blob(
        ["\uFEFF", csvContent],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download =
        "CODEDEX_Placement_Readiness.csv";

      document.body.appendChild(link);

      link.click();

      link.remove();

      setTimeout(
        () => URL.revokeObjectURL(url),
        1000
      );

      toast.success(
        "Placement readiness export initiated."
      );

    } catch {

      toast.error(
        "Failed to export placement readiness."
      );
    }
  };

  // ================= COMMON STYLES =================

  const inputStyle = `
    w-full rounded-lg border border-gray-200
    bg-white px-4 py-3 text-sm text-gray-800
    placeholder:text-gray-400 outline-none
    focus:border-[#AD4719]
    focus:ring-2 focus:ring-[#AD4719]/10
    transition-all duration-200
  `;

  const filterStyle = `
    min-w-[130px] cursor-pointer rounded-lg
    border border-gray-200 bg-white
    px-3 py-3 text-sm text-gray-600
    outline-none focus:border-[#AD4719]
  `;

  const primaryButton = `
    flex cursor-pointer items-center justify-center
    gap-2 rounded-lg bg-[#AD4719]
    px-5 py-3 text-sm font-semibold text-white
    transition-all hover:bg-[#913A15]
  `;

  const selectedScore = selectedStudent
    ? calculateReadiness(
        selectedStudent,
        comparisonRole
      )
    : 0;

  const selectedGaps = selectedStudent
    ? getSkillGaps(
        selectedStudent,
        comparisonRole
      )
    : [];

  const selectedBenchmark =
    getBenchmark(comparisonRole);

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= TOAST CONTAINER ================= */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">

        <span>Admin</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Placement Readiness
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Placement Readiness
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor student coding competency and
            readiness against career-oriented benchmarks.
          </p>

        </div>

        <button
          type="button"
          onClick={handleExport}
          className={primaryButton}
        >

          <FiDownload size={18} />

          Export Report

        </button>

      </div>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="
                rounded-xl border border-gray-200
                bg-white p-5 transition-all
                hover:border-[#EACDBB]
              "
            >

              <div className="flex items-center justify-between gap-3">

                <div>

                  <p className="text-xs text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-xl
                    ${item.background} ${item.color}
                  `}
                >
                  <Icon size={21} />
                </div>

              </div>

            </div>

          );
        })}

      </div>

      {/* ================= READINESS DISTRIBUTION ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="mb-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Placement Readiness Distribution
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Student classification based on their selected job role.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {readinessLevels.map((level) => {

            const count = students.filter(
              (item) =>
                getReadinessLevel(item) === level
            ).length;

            const percentage = totalStudents
              ? Math.round(
                  (count / totalStudents) * 100
                )
              : 0;

            const barColor =
              level === "Ready"
                ? "bg-green-500"
                : level === "Nearly Ready"
                ? "bg-amber-500"
                : "bg-red-500";

            return (

              <button
                type="button"
                key={level}
                onClick={() => {
                  clearFilters();
                  setReadinessFilter(level);
                }}
                className={`
                  cursor-pointer rounded-xl border
                  p-5 text-left transition-all

                  ${
                    readinessFilter === level
                      ? "border-[#EACDBB] bg-[#FFF8F3]"
                      : "border-gray-200 bg-white hover:border-[#EACDBB]"
                  }
                `}
              >

                <div className="flex items-center justify-between">

                  <span
                    className={`
                      rounded-full px-3 py-1.5
                      text-xs font-medium
                      ${readinessStyles[level]}
                    `}
                  >
                    {level}
                  </span>

                  <span className="text-2xl font-bold text-gray-800">
                    {count}
                  </span>

                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className={`h-full rounded-full ${barColor}`}
                    style={{
                      width: `${percentage}%`,
                    }}
                  />

                </div>

                <p className="mt-3 text-xs text-gray-500">
                  {percentage}% of analyzed students
                </p>

              </button>

            );
          })}

        </div>

      </section>

      {/* ================= VISUAL ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Department-wise Readiness */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
              <FiBarChart2 size={22} />
            </div>

            <div>

              <h2 className="text-base font-semibold text-gray-800">
                Department-wise Readiness
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Average placement readiness by department.
              </p>

            </div>

          </div>

          <div className="space-y-6">

            {departmentAnalysis.map((item) => (

              <div key={item.department}>

                <div className="mb-3 flex justify-between gap-3">

                  <div>

                    <p className="text-sm font-semibold text-gray-700">
                      {item.department}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.total} students analyzed
                    </p>

                  </div>

                  <span
                    className={`
                      text-sm font-bold

                      ${
                        item.average === null
                          ? "text-gray-400"
                          : getScoreColor(item.average)
                      }
                    `}
                  >
                    {item.average === null
                      ? "No Data"
                      : `${item.average}%`}
                  </span>

                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className={`
                      h-full rounded-full
                      ${getProgressColor(item.average || 0)}
                    `}
                    style={{
                      width: `${item.average || 0}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* ================= ROLE WISE ANALYSIS ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

              <FiBriefcase size={22} />

            </div>

            <div>

              <h2 className="text-base font-semibold text-gray-800">
                Job Role Readiness
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Performance against preferred career roles.
              </p>

            </div>

          </div>

          <div className="space-y-5">

            {roleAnalysis.map((item) => (

              <div key={item.role}>

                <div className="mb-2 flex items-center justify-between gap-3">

                  <div>

                    <p className="text-xs font-semibold text-gray-700">
                      {item.role}
                    </p>

                    <p className="mt-1 text-[11px] text-gray-500">
                      {item.count} students
                    </p>

                  </div>

                  <span className="text-xs font-bold text-[#AD4719]">

                    {item.average === null
                      ? "No Data"
                      : `${item.average}%`}

                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className="h-full rounded-full bg-[#AD4719]"
                    style={{
                      width: `${item.average || 0}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

      {/* ================= ROLE BENCHMARKS ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="mb-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Job Role Benchmarks
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View the minimum technical skill requirements
            configured for each role.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

          {roleBenchmarks.map((item) => (

            <div
              key={item.id}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                  <FiBriefcase size={19} />

                </div>

                <h3 className="text-sm font-semibold text-gray-800">
                  {item.role}
                </h3>

              </div>

              <div className="space-y-3">

                {Object.entries(item.requiredSkills).map(
                  ([skill, score]) => (

                    <div
                      key={skill}
                      className="flex items-center justify-between gap-2"
                    >

                      <span className="text-xs text-gray-500">
                        {skill}
                      </span>

                      <span className="text-xs font-bold text-[#AD4719]">
                        {score}%
                      </span>

                    </div>

                  )
                )}

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= STUDENT READINESS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Table Header */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Student-wise Placement Readiness
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review individual student competency and role-specific skill gaps.
          </p>

          {/* ================= FILTERS ================= */}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            <div className="relative min-w-[200px] flex-1">

              <FiSearch
                size={18}
                className="
                  absolute left-3 top-1/2
                  -translate-y-1/2 text-gray-400
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
                aria-label="Search students"
                className={`${inputStyle} pl-10`}
              />

            </div>

            {/* Department Filter */}

            <select
              value={departmentFilter}
              onChange={(e) =>
                setDepartmentFilter(e.target.value)
              }
              aria-label="Filter department"
              className={filterStyle}
            >

              <option value="All">
                All Departments
              </option>

              {departments.map((item) => (

                <option key={item} value={item}>
                  {item}
                </option>

              ))}

            </select>

            {/* Year Filter */}

            <select
              value={yearFilter}
              onChange={(e) =>
                setYearFilter(e.target.value)
              }
              aria-label="Filter year"
              className={filterStyle}
            >

              <option value="All">All Years</option>

              {Object.entries(yearLabels).map(
                ([value, label]) => (

                  <option key={value} value={value}>
                    {label}
                  </option>

                )
              )}

            </select>

            {/* Role Filter */}

            <select
              value={roleFilter}
              onChange={(e) =>
                setRoleFilter(e.target.value)
              }
              aria-label="Filter job role"
              className={filterStyle}
            >

              <option value="All">All Roles</option>

              {roleBenchmarks.map((item) => (

                <option key={item.id} value={item.role}>
                  {item.role}
                </option>

              ))}

            </select>

            {/* Readiness Filter */}

            <select
              value={readinessFilter}
              onChange={(e) =>
                setReadinessFilter(e.target.value)
              }
              aria-label="Filter readiness"
              className={filterStyle}
            >

              <option value="All">
                All Readiness Levels
              </option>

              {readinessLevels.map((item) => (

                <option key={item} value={item}>
                  {item}
                </option>

              ))}

            </select>

            <button
              type="button"
              onClick={clearFilters}
              className="
                cursor-pointer rounded-lg
                border border-gray-200 bg-white
                px-4 py-3 text-xs font-medium
                text-gray-600 hover:bg-gray-50
              "
            >
              Clear Filters
            </button>

          </div>

        </div>

        {/* ================= TABLE CONTENT ================= */}

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Student",
                  "Department",
                  "Preferred Role",
                  "Readiness Score",
                  "Readiness Level",
                  "Skill Gaps",
                  "Actions",
                ].map((heading) => (

                  <th
                    key={heading}
                    className="px-5 py-4 font-semibold"
                  >
                    {heading}
                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {filteredStudents.length > 0 ? (

                filteredStudents.map((item, index) => {

                  const score =
                    calculateReadiness(item);

                  const readiness =
                    getReadinessLevel(item);

                  const skillGaps =
                    getSkillGaps(item);

                  return (

                    <tr
                      key={item.id}
                      className="
                        border-b border-gray-100
                        transition-colors hover:bg-[#FFFBF8]
                      "
                    >

                      <td className="px-5 py-4 text-gray-500">
                        {index + 1}
                      </td>

                      {/* Student Details */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div
                            className="
                              flex h-11 w-11 shrink-0
                              items-center justify-center
                              rounded-full border border-[#EACDBB]
                              bg-[#FFF3EB] text-sm font-bold
                              text-[#AD4719]
                            "
                          >
                            {item.fullName
                              .split(" ")
                              .slice(0, 2)
                              .map((word) => word.charAt(0))
                              .join("")
                              .toUpperCase()}
                          </div>

                          <div>

                            <p className="font-semibold text-gray-800">
                              {item.fullName}
                            </p>

                            <p className="mt-1 text-[11px] text-gray-500">
                              {item.rollNumber}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* Department */}

                      <td className="px-5 py-4">

                        <p className="text-xs font-semibold text-[#AD4719]">
                          {item.department}
                        </p>

                        <p className="mt-1 text-[11px] text-gray-500">
                          {yearLabels[item.year]} - {item.section}
                        </p>

                      </td>

                      {/* Preferred Role */}

                      <td className="px-5 py-4 text-xs font-medium text-gray-700">
                        {item.preferredRole}
                      </td>

                      {/* Readiness Score */}

                      <td className="px-5 py-4">

                        <div className="min-w-[100px]">

                          <p
                            className={`mb-2 text-sm font-bold ${getScoreColor(score)}`}
                          >
                            {score}%
                          </p>

                          <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">

                            <div
                              className={`h-full rounded-full ${getProgressColor(score)}`}
                              style={{
                                width: `${score}%`,
                              }}
                            />

                          </div>

                        </div>

                      </td>

                      {/* Readiness Level */}

                      <td className="px-5 py-4">

                        <span
                          className={`
                            rounded-full px-3 py-1.5
                            text-xs font-medium
                            ${readinessStyles[readiness]}
                          `}
                        >
                          {readiness}
                        </span>

                      </td>

                      {/* Skill Gaps */}

                      <td className="px-5 py-4">

                        <span
                          className={`
                            rounded-md px-3 py-1.5
                            text-xs font-semibold

                            ${
                              skillGaps.length
                                ? "bg-red-50 text-red-600"
                                : "bg-green-50 text-green-700"
                            }
                          `}
                        >
                          {skillGaps.length} Gaps
                        </span>

                      </td>

                      {/* Actions */}

                      <td className="px-5 py-4">

                        <button
                          type="button"
                          onClick={() => handleView(item)}
                          title="View Placement Readiness"
                          aria-label={`View ${item.fullName}`}
                          className="
                            flex h-9 w-9 cursor-pointer
                            items-center justify-center
                            rounded-lg border border-gray-200
                            text-[#AD4719] transition-all
                            hover:border-[#EACDBB]
                            hover:bg-[#FFF3EB]
                          "
                        >
                          <FiEye size={17} />
                        </button>

                      </td>

                    </tr>

                  );
                })

              ) : (

                <tr>

                  <td colSpan={8} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3EB] text-[#AD4719]">

                        <FiBriefcase size={30} />

                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Readiness Records Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        No students match your search or filters.
                      </p>

                      <button
                        type="button"
                        onClick={clearFilters}
                        className="
                          mt-4 cursor-pointer text-sm
                          font-medium text-[#AD4719]
                          hover:underline
                        "
                      >
                        Clear Filters
                      </button>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ================= TABLE FOOTER ================= */}

        <div className="border-t border-gray-100 px-5 py-4">

          <p className="text-xs text-gray-500">
            Showing {filteredStudents.length} of{" "}
            {students.length} students
          </p>

        </div>

      </section>

      {/* ================= STUDENT READINESS MODAL ================= */}

      {selectedStudent && (

        <div
          className="
            fixed inset-0 z-[9999] flex items-center
            justify-center bg-black/20
            backdrop-blur-[2px] p-4
          "
          onClick={() => setSelectedStudent(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="placement-modal-title"
            className="
              w-full max-w-[900px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="placement-modal-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Placement Readiness Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedStudent.fullName} |{" "}
                  {selectedStudent.rollNumber}
                </p>

              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>

            </div>

            {/* ================= ROLE COMPARISON ================= */}

            <div className="border-b border-gray-100 p-6">

              <label
                htmlFor="comparisonRole"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Compare Against Job Role
              </label>

              <select
                id="comparisonRole"
                value={comparisonRole}
                onChange={(e) => {

                  setComparisonRole(e.target.value);

                  toast.info(
                    `Comparing skills against ${e.target.value}.`
                  );
                }}
                className={`${inputStyle} cursor-pointer`}
              >

                {roleBenchmarks.map((item) => (

                  <option
                    key={item.id}
                    value={item.role}
                  >
                    {item.role}
                  </option>

                ))}

              </select>

              <p className="mt-2 text-xs text-gray-500">
                Comparison does not modify the student's preferred role.
              </p>

            </div>

            {/* ================= MODAL TABS ================= */}

            <div className="flex flex-wrap gap-2 border-b border-gray-100 px-6 py-4">

              {[
                {
                  id: "overview",
                  label: "Overview",
                  icon: FiActivity,
                },
                {
                  id: "benchmark",
                  label: "Skill Comparison",
                  icon: FiBarChart2,
                },
                {
                  id: "gaps",
                  label: "Skill Gaps",
                  icon: FiTarget,
                },
                {
                  id: "roles",
                  label: "Role Suitability",
                  icon: FiBriefcase,
                },
              ].map((tab) => {

                const Icon = tab.icon;

                return (

                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      flex cursor-pointer items-center
                      gap-2 rounded-lg border
                      px-4 py-2.5 text-xs font-medium

                      ${
                        activeTab === tab.id
                          ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                          : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                      }
                    `}
                  >
                    <Icon size={16} />

                    {tab.label}
                  </button>

                );
              })}

            </div>

            <div className="p-6">

              {/* ================= OVERVIEW TAB ================= */}

              {activeTab === "overview" && (

                <div className="space-y-6">

                  {/* Student Profile */}

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                    <div className="flex flex-wrap items-center justify-between gap-5">

                      <div>

                        <h3 className="text-xl font-bold text-gray-800">
                          {selectedStudent.fullName}
                        </h3>

                        <p className="mt-2 text-xs text-gray-500">
                          {selectedStudent.rollNumber}
                        </p>

                        <p className="mt-2 text-sm text-gray-600">

                          {selectedStudent.department} |{" "}
                          {yearLabels[selectedStudent.year]} |{" "}
                          Section {selectedStudent.section}

                        </p>

                        <p className="mt-3 text-sm font-semibold text-[#AD4719]">
                          {comparisonRole}
                        </p>

                        <span
                          className={`
                            mt-3 inline-flex rounded-full
                            px-3 py-1.5 text-xs font-medium

                            ${
                              readinessStyles[
                                getReadinessLevel(
                                  selectedStudent,
                                  comparisonRole
                                )
                              ]
                            }
                          `}
                        >
                          {getReadinessLevel(
                            selectedStudent,
                            comparisonRole
                          )}
                        </span>

                      </div>

                      {/* Readiness Gauge */}

                      <div
                        className="flex h-32 w-32 items-center justify-center rounded-full"
                        style={{
                          background: `conic-gradient(
                            #AD4719 ${selectedScore}%,
                            #EADDD5 0
                          )`,
                        }}
                      >

                        <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">

                          <span className="text-3xl font-bold text-[#AD4719]">
                            {selectedScore}%
                          </span>

                          <span className="text-[10px] text-gray-500">
                            Readiness Score
                          </span>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* Summary Cards */}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {[
                      {
                        label: "Assessment Completion",
                        value:
                          `${selectedStudent.assessmentsCompleted}/${selectedStudent.totalAssessments}`,
                        icon: FiAward,
                        color: "text-[#AD4719]",
                      },
                      {
                        label: "Skill Requirements Met",
                        value:
                          Object.keys(
                            selectedBenchmark?.requiredSkills || {}
                          ).length - selectedGaps.length,
                        icon: FiCheckCircle,
                        color: "text-green-600",
                      },
                      {
                        label: "Identified Skill Gaps",
                        value: selectedGaps.length,
                        icon: FiAlertTriangle,
                        color: "text-red-500",
                      },
                    ].map((item) => {

                      const Icon = item.icon;

                      return (

                        <div
                          key={item.label}
                          className="rounded-xl border border-gray-200 p-4"
                        >

                          <Icon
                            size={22}
                            className={`mb-3 ${item.color}`}
                          />

                          <p className="text-xs text-gray-500">
                            {item.label}
                          </p>

                          <h4 className={`mt-2 text-2xl font-bold ${item.color}`}>
                            {item.value}
                          </h4>

                        </div>

                      );
                    })}

                  </div>

                  {/* Programming Skills */}

                  <section className="rounded-xl border border-gray-200 p-5">

                    <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-gray-800">

                      <FiCode
                        size={18}
                        className="text-[#AD4719]"
                      />

                      Programming Competency

                    </h3>

                    <div className="space-y-5">

                      {["Python", "Java", "C"].map(
                        (language) => (

                          <div key={language}>

                            <div className="mb-2 flex justify-between">

                              <span className="text-xs font-medium text-gray-700">
                                {language}
                              </span>

                              <span className="text-xs font-bold text-[#AD4719]">
                                {selectedStudent.skills[language]}%
                              </span>

                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                              <div
                                className="h-full rounded-full bg-[#AD4719]"
                                style={{
                                  width: `${selectedStudent.skills[language]}%`,
                                }}
                              />

                            </div>

                          </div>

                        )
                      )}

                    </div>

                  </section>

                  <p className="text-xs text-gray-500">
                    Last analyzed: {selectedStudent.lastUpdated}
                  </p>

                </div>

              )}

              {/* ================= BENCHMARK TAB ================= */}

              {activeTab === "benchmark" &&
                selectedBenchmark && (

                <div>

                  <h3 className="text-base font-semibold text-gray-800">
                    Skill Benchmark Comparison
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Compare actual student skills against required role benchmarks.
                  </p>

                  {/* Legend */}

                  <div className="my-5 flex flex-wrap gap-5">

                    <div className="flex items-center gap-2 text-xs text-gray-600">

                      <span className="h-3 w-3 rounded-sm bg-[#AD4719]" />

                      Student Skill

                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-600">

                      <span className="h-3 w-3 rounded-sm bg-blue-400" />

                      Required Skill

                    </div>

                  </div>

                  <div className="space-y-4">

                    {Object.entries(
                      selectedBenchmark.requiredSkills
                    ).map(([skill, required]) => {

                      const actual =
                        selectedStudent.skills[skill] || 0;

                      const gap = Math.max(
                        required - actual,
                        0
                      );

                      return (

                        <div
                          key={skill}
                          className="rounded-xl border border-gray-200 p-4"
                        >

                          <div className="mb-4 flex justify-between gap-3">

                            <h4 className="text-sm font-semibold text-gray-800">
                              {skill}
                            </h4>

                            <span
                              className={`
                                rounded-full px-3 py-1.5
                                text-xs font-medium

                                ${
                                  gap > 0
                                    ? "bg-red-50 text-red-600"
                                    : "bg-green-50 text-green-700"
                                }
                              `}
                            >

                              {gap > 0
                                ? `${gap} Point Gap`
                                : "Requirement Met"}

                            </span>

                          </div>

                          {/* Actual Skill */}

                          <div className="mb-3">

                            <div className="mb-2 flex justify-between text-xs text-gray-500">

                              <span>Student Skill</span>

                              <span className="font-semibold text-[#AD4719]">
                                {actual}%
                              </span>

                            </div>

                            <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                              <div
                                className="h-full rounded-full bg-[#AD4719]"
                                style={{
                                  width: `${actual}%`,
                                }}
                              />

                            </div>

                          </div>

                          {/* Required Skill */}

                          <div>

                            <div className="mb-2 flex justify-between text-xs text-gray-500">

                              <span>Required Skill</span>

                              <span className="font-semibold text-blue-600">
                                {required}%
                              </span>

                            </div>

                            <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                              <div
                                className="h-full rounded-full bg-blue-400"
                                style={{
                                  width: `${required}%`,
                                }}
                              />

                            </div>

                          </div>

                        </div>

                      );
                    })}

                  </div>

                </div>

              )}

              {/* ================= SKILL GAPS TAB ================= */}

              {activeTab === "gaps" && (

                <div className="space-y-5">

                  <div>

                    <h3 className="text-base font-semibold text-gray-800">
                      Identified Placement Skill Gaps
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Skills that require improvement for {comparisonRole}.
                    </p>

                  </div>

                  {selectedGaps.length > 0 ? (

                    <div className="space-y-4">

                      {selectedGaps.map((item, index) => (

                        <div
                          key={item.skill}
                          className="rounded-xl border border-red-200 bg-red-50 p-4"
                        >

                          <div className="flex items-center justify-between gap-3">

                            <div className="flex items-start gap-3">

                              <FiAlertTriangle
                                size={20}
                                className="mt-0.5 shrink-0 text-red-500"
                              />

                              <div>

                                <h4 className="text-sm font-semibold text-red-700">
                                  {item.skill}
                                </h4>

                                <p className="mt-1 text-xs text-red-600">
                                  Current: {item.actual}% |
                                  Required: {item.required}%
                                </p>

                              </div>

                            </div>

                            <span className="text-xl font-bold text-red-600">
                              -{item.gap}
                            </span>

                          </div>

                          <div className="mt-4 flex justify-between gap-2 text-xs text-red-600">

                            <span>
                              Improvement Priority {index + 1}
                            </span>

                            <span>
                              {item.gap >= 20
                                ? "High Priority"
                                : "Needs Practice"}
                            </span>

                          </div>

                        </div>

                      ))}

                    </div>

                  ) : (

                    <div className="rounded-xl border border-green-200 bg-green-50 p-7 text-center">

                      <FiCheckCircle
                        size={40}
                        className="mx-auto mb-3 text-green-600"
                      />

                      <h4 className="font-semibold text-green-700">
                        All Skill Requirements Met
                      </h4>

                      <p className="mt-2 text-xs text-green-700">
                        The student meets all configured technical
                        benchmarks for this job role.
                      </p>

                    </div>

                  )}

                  {/* Recommendations */}

                  <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#AD4719]">

                      <FiTrendingUp size={18} />

                      Recommended Improvement Plan

                    </h3>

                    {selectedGaps.length > 0 ? (

                      <div className="space-y-3">

                        {selectedGaps.map((item) => (

                          <div
                            key={item.skill}
                            className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                          >

                            <FiTarget
                              size={16}
                              className="mt-1 shrink-0 text-[#AD4719]"
                            />

                            <span>
                              Practice {item.skill} to improve
                              the current score from {item.actual}%
                              to at least {item.required}%.
                            </span>

                          </div>

                        ))}

                      </div>

                    ) : (

                      <p className="text-sm leading-6 text-gray-600">
                        Continue advanced coding practice,
                        mock interviews and practical projects
                        to maintain technical competency.
                      </p>

                    )}

                  </section>

                </div>

              )}

              {/* ================= ROLE SUITABILITY TAB ================= */}

              {activeTab === "roles" && (

                <div>

                  <h3 className="text-base font-semibold text-gray-800">
                    Career Role Suitability
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Compare the student against all available job roles.
                  </p>

                  <div className="mt-5 space-y-4">

                    {[...roleBenchmarks]
                      .map((item) => ({
                        ...item,

                        score: calculateReadiness(
                          selectedStudent,
                          item.role
                        ),

                        level: getReadinessLevel(
                          selectedStudent,
                          item.role
                        ),
                      }))
                      .sort((a, b) => b.score - a.score)
                      .map((item, index) => (

                        <div
                          key={item.id}
                          className="
                            rounded-xl border
                            border-gray-200 p-5
                            transition-all hover:border-[#EACDBB]
                          "
                        >

                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                            <div className="flex items-center gap-3">

                              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                                <FiBriefcase size={21} />

                              </div>

                              <div>

                                <h4 className="text-sm font-semibold text-gray-800">
                                  {item.role}
                                </h4>

                                <p className="mt-1 text-xs text-gray-500">

                                  {index === 0
                                    ? "Highest Benchmark Coverage"
                                    : `Role Comparison ${index + 1}`}

                                </p>

                              </div>

                            </div>

                            <span className="text-xl font-bold text-[#AD4719]">
                              {item.score}%
                            </span>

                          </div>

                          <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                            <div
                              className={`h-full rounded-full ${getProgressColor(item.score)}`}
                              style={{
                                width: `${item.score}%`,
                              }}
                            />

                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">

                            <span
                              className={`
                                rounded-full px-3 py-1.5
                                text-xs font-medium
                                ${readinessStyles[item.level]}
                              `}
                            >
                              {item.level}
                            </span>

                            <button
                              type="button"
                              onClick={() => {

                                setComparisonRole(item.role);

                                setActiveTab("benchmark");

                                toast.info(
                                  `Showing ${item.role} comparison.`
                                );
                              }}
                              className="
                                cursor-pointer text-xs
                                font-semibold text-[#AD4719]
                                hover:underline
                              "
                            >
                              Compare Skills
                            </button>

                          </div>

                        </div>

                      ))}

                  </div>

                </div>

              )}

              {/* ================= MODAL FOOTER ================= */}

              <div className="mt-6 flex justify-end border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeModal}
                  className={primaryButton}
                >
                  Close Details
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default PlacementReadiness;