import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiActivity,
  FiUsers,
  FiTrendingUp,
  FiAlertTriangle,
  FiAward,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiCode,
  FiBookOpen,
  FiDownload,
  FiCheckCircle,
  FiTarget,
  FiBarChart2,
} from "react-icons/fi";

// ================= DUMMY DATA =================

const initialStudents = [
  {
    id: 1,
    fullName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    assessmentsCompleted: 8,
    totalAssessments: 10,

    languageSkills: [
      { language: "Python", score: 88 },
      { language: "Java", score: 76 },
      { language: "C", score: 79 },
    ],

    topicSkills: [
      { topic: "Variables and Data Types", score: 95 },
      { topic: "Loops and Conditions", score: 90 },
      { topic: "Arrays and Strings", score: 88 },
      { topic: "Searching and Sorting", score: 78 },
      { topic: "Object-Oriented Programming", score: 76 },
      { topic: "Pointers and Memory Management", score: 65 },
    ],

    recommendation:
      "Practice advanced searching algorithms, object-oriented programming and pointer concepts.",

    lastUpdated: "28/11/2026",
  },

  {
    id: 2,
    fullName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assessmentsCompleted: 7,
    totalAssessments: 10,

    languageSkills: [
      { language: "Python", score: 72 },
      { language: "Java", score: 64 },
      { language: "C", score: 58 },
    ],

    topicSkills: [
      { topic: "Variables and Data Types", score: 90 },
      { topic: "Loops and Conditions", score: 82 },
      { topic: "Arrays and Strings", score: 68 },
      { topic: "Searching and Sorting", score: 48 },
      { topic: "Object-Oriented Programming", score: 64 },
      { topic: "Pointers and Memory Management", score: 42 },
    ],

    recommendation:
      "Focus on searching algorithms, edge cases and pointer-based programming exercises.",

    lastUpdated: "28/11/2026",
  },

  {
    id: 3,
    fullName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    assessmentsCompleted: 5,
    totalAssessments: 10,

    languageSkills: [
      { language: "Python", score: 48 },
      { language: "Java", score: 40 },
      { language: "C", score: 55 },
    ],

    topicSkills: [
      { topic: "Variables and Data Types", score: 72 },
      { topic: "Loops and Conditions", score: 56 },
      { topic: "Arrays and Strings", score: 60 },
      { topic: "Searching and Sorting", score: 35 },
      { topic: "Object-Oriented Programming", score: 30 },
      { topic: "Pointers and Memory Management", score: 38 },
    ],

    recommendation:
      "Complete fundamental programming practice and attempt beginner-level skill recovery assessments.",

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

const proficiencyLevels = [
  "Advanced",
  "Intermediate",
  "Beginner",
];

const proficiencyStyles = {
  Advanced: "bg-green-50 text-green-700",
  Intermediate: "bg-amber-50 text-amber-700",
  Beginner: "bg-red-50 text-red-600",
};

// ================= HELPER FUNCTIONS =================

const calculateAverage = (items) => {
  if (!items.length) return 0;

  return Math.round(
    items.reduce((sum, item) => sum + item.score, 0) /
      items.length
  );
};

const getOverallScore = (student) => {
  return calculateAverage(student.topicSkills);
};

const getProficiency = (score) => {
  if (score >= 80) return "Advanced";
  if (score >= 60) return "Intermediate";

  return "Beginner";
};

const getScoreColor = (score) => {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-amber-600";

  return "text-red-500";
};

const getProgressColor = (score) => {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-amber-500";

  return "bg-red-500";
};

const getStrongTopics = (student) => {
  return student.topicSkills.filter(
    (item) => item.score >= 80
  );
};

const getWeakTopics = (student) => {
  return student.topicSkills.filter(
    (item) => item.score < 60
  );
};

// ================= MAIN COMPONENT =================

const SkillAnalysis = () => {

  // ================= STATES =================

  const [students] = useState(initialStudents);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [yearFilter, setYearFilter] =
    useState("All");

  const [proficiencyFilter, setProficiencyFilter] =
    useState("All");

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [activeTab, setActiveTab] =
    useState("overview");

  // ================= STATISTICS =================

  const totalStudents = students.length;

  const averageSkillScore = totalStudents
    ? Math.round(
        students.reduce(
          (sum, item) => sum + getOverallScore(item),
          0
        ) / totalStudents
      )
    : 0;

  const advancedStudents = students.filter(
    (item) =>
      getProficiency(getOverallScore(item)) === "Advanced"
  ).length;

  const studentsWithSkillGaps = students.filter(
    (item) => getWeakTopics(item).length > 0
  ).length;

  const stats = [
    {
      title: "Students Analyzed",
      value: totalStudents,
      icon: FiUsers,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Average Skill Score",
      value: `${averageSkillScore}%`,
      icon: FiActivity,
      background: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Advanced Students",
      value: advancedStudents,
      icon: FiAward,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Students With Skill Gaps",
      value: studentsWithSkillGaps,
      icon: FiAlertTriangle,
      background: "bg-red-50",
      color: "text-red-500",
    },
  ];

  // ================= LANGUAGE ANALYSIS =================

  const languageAnalysis = ["Python", "Java", "C"].map(
    (language) => {

      const scores = students.flatMap(
        (student) =>
          student.languageSkills.filter(
            (item) => item.language === language
          )
      );

      return {
        language,
        score: calculateAverage(scores),
      };
    }
  );

  // ================= TOPIC ANALYSIS =================

  const topicNames = [
    ...new Set(
      students.flatMap(
        (student) =>
          student.topicSkills.map((item) => item.topic)
      )
    ),
  ];

  const topicAnalysis = topicNames
    .map((topic) => {

      const scores = students.flatMap(
        (student) =>
          student.topicSkills.filter(
            (item) => item.topic === topic
          )
      );

      return {
        topic,
        score: calculateAverage(scores),
      };
    })
    .sort((a, b) => b.score - a.score);

  // ================= SEARCH AND FILTER =================

  const filteredStudents = students.filter((item) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      item.fullName,
      item.rollNumber,
      item.department,
    ].some((value) =>
      value.toLowerCase().includes(searchValue)
    );

    const matchesDepartment =
      departmentFilter === "All" ||
      item.department === departmentFilter;

    const matchesYear =
      yearFilter === "All" ||
      item.year === yearFilter;

    const matchesProficiency =
      proficiencyFilter === "All" ||
      getProficiency(getOverallScore(item)) ===
        proficiencyFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesYear &&
      matchesProficiency
    );
  });

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setYearFilter("All");
    setProficiencyFilter("All");
  };

  // ================= VIEW STUDENT =================

  const handleView = (student) => {
    setSelectedStudent(student);
    setActiveTab("overview");
  };

  const closeModal = () => {
    setSelectedStudent(null);
    setActiveTab("overview");
  };

  // ================= EXPORT CSV =================

  const handleExport = () => {

    if (!filteredStudents.length) {
      toast.warning("No skill analysis records available.");
      return;
    }

    try {

      const headers = [
        "Student Name",
        "Roll Number",
        "Department",
        "Year",
        "Section",
        "Overall Skill Score",
        "Proficiency",
        "Assessments Completed",
        "Strong Topics",
        "Weak Topics",
        "Recommendation",
      ];

      const rows = filteredStudents.map((student) => [
        student.fullName,
        student.rollNumber,
        student.department,
        yearLabels[student.year],
        student.section,
        `${getOverallScore(student)}%`,
        getProficiency(getOverallScore(student)),
        student.assessmentsCompleted,
        getStrongTopics(student)
          .map((item) => item.topic)
          .join("; "),
        getWeakTopics(student)
          .map((item) => item.topic)
          .join("; "),
        student.recommendation,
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
      link.download = "CODEDEX_Skill_Analysis.csv";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      toast.success("Skill analysis export initiated.");

    } catch {
      toast.error("Failed to export skill analysis.");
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
    border border-gray-200 bg-white px-3 py-3
    text-sm text-gray-600 outline-none
    focus:border-[#AD4719]
  `;

  const primaryButton = `
    flex cursor-pointer items-center justify-center
    gap-2 rounded-lg bg-[#AD4719]
    px-5 py-3 text-sm font-semibold text-white
    transition-all hover:bg-[#913A15]
  `;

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
          Skill Analysis
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Skill Analysis
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Analyze student coding proficiency, strengths
            and skill improvement areas.
          </p>

        </div>

        <button
          type="button"
          onClick={handleExport}
          className={primaryButton}
        >
          <FiDownload size={18} />

          Export Analysis
        </button>

      </div>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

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
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl
                    ${item.background} ${item.color}
                  `}
                >
                  <Icon size={22} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* ================= VISUAL ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* ================= LANGUAGE PERFORMANCE ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
              <FiCode size={22} />
            </div>

            <div>

              <h2 className="text-base font-semibold text-gray-800">
                Language-wise Performance
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Average student proficiency by language.
              </p>

            </div>

          </div>

          <div className="flex h-[240px] items-end justify-around gap-6 border-b border-gray-200 px-5">

            {languageAnalysis.map((item) => (

              <div
                key={item.language}
                className="flex h-full flex-1 flex-col items-center"
              >

                <div className="flex w-full flex-1 items-end justify-center">

                  <div
                    title={`${item.language}: ${item.score}%`}
                    className="
                      relative w-full max-w-[75px]
                      rounded-t-lg bg-[#AD4719]
                      transition-all duration-500
                      hover:bg-[#913A15]
                    "
                    style={{
                      height: `${item.score}%`,
                    }}
                  >

                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm font-bold text-[#AD4719]">
                      {item.score}%
                    </span>

                  </div>

                </div>

                <span className="py-3 text-xs font-medium text-gray-600">
                  {item.language}
                </span>

              </div>

            ))}

          </div>

        </section>

        {/* ================= TOPIC PERFORMANCE ================= */}

        <section className="rounded-xl border border-gray-200 bg-white p-5">

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
              <FiBarChart2 size={22} />
            </div>

            <div>

              <h2 className="text-base font-semibold text-gray-800">
                Topic-wise Performance
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Average skill scores across programming topics.
              </p>

            </div>

          </div>

          <div className="space-y-5">

            {topicAnalysis.map((item) => (

              <div key={item.topic}>

                <div className="mb-2 flex items-center justify-between gap-3">

                  <span className="text-xs font-medium text-gray-700">
                    {item.topic}
                  </span>

                  <span
                    className={`text-xs font-bold ${getScoreColor(item.score)}`}
                  >
                    {item.score}%
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className={`
                      h-full rounded-full transition-all
                      duration-500 ${getProgressColor(item.score)}
                    `}
                    style={{
                      width: `${item.score}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

      {/* ================= PROFICIENCY DISTRIBUTION ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <h2 className="text-base font-semibold text-gray-800">
          Student Proficiency Distribution
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Classification based on overall coding skill scores.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {proficiencyLevels.map((level) => {

            const count = students.filter(
              (student) =>
                getProficiency(getOverallScore(student)) === level
            ).length;

            const percentage = totalStudents
              ? Math.round((count / totalStudents) * 100)
              : 0;

            return (

              <button
                type="button"
                key={level}
                onClick={() => {
                  clearFilters();
                  setProficiencyFilter(level);
                }}
                className={`
                  cursor-pointer rounded-xl border
                  p-4 text-left transition-all

                  ${
                    proficiencyFilter === level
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
                      ${proficiencyStyles[level]}
                    `}
                  >
                    {level}
                  </span>

                  <span className="text-2xl font-bold text-gray-800">
                    {count}
                  </span>

                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className="h-full rounded-full bg-[#AD4719]"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />

                </div>

                <p className="mt-2 text-xs text-gray-500">
                  {percentage}% of analyzed students
                </p>

              </button>

            );
          })}

        </div>

        <p className="mt-4 text-[11px] text-gray-500">
          Advanced: 80–100% | Intermediate: 60–79% |
          Beginner: Below 60%
        </p>

      </section>

      {/* ================= STUDENT SKILL TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* ================= TABLE HEADER ================= */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Student-wise Skill Analysis
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review individual coding proficiency and skill gaps.
          </p>

          {/* ================= SEARCH AND FILTERS ================= */}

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

            {/* Proficiency Filter */}

            <select
              value={proficiencyFilter}
              onChange={(e) =>
                setProficiencyFilter(e.target.value)
              }
              aria-label="Filter proficiency"
              className={filterStyle}
            >

              <option value="All">
                All Proficiency Levels
              </option>

              {proficiencyLevels.map((item) => (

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
                  "Assessments",
                  "Skill Score",
                  "Proficiency",
                  "Strong Topics",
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

                  const score = getOverallScore(item);

                  const proficiency = getProficiency(score);

                  const strongTopics = getStrongTopics(item);

                  const weakTopics = getWeakTopics(item);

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

                      {/* Assessments */}

                      <td className="px-5 py-4 text-gray-600">

                        {item.assessmentsCompleted}/
                        {item.totalAssessments}

                      </td>

                      {/* Overall Score */}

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

                      {/* Proficiency */}

                      <td className="px-5 py-4">

                        <span
                          className={`
                            rounded-full px-3 py-1.5
                            text-xs font-medium
                            ${proficiencyStyles[proficiency]}
                          `}
                        >
                          {proficiency}
                        </span>

                      </td>

                      {/* Strong Topics */}

                      <td className="px-5 py-4">

                        <span className="rounded-md bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                          {strongTopics.length} Topics
                        </span>

                      </td>

                      {/* Weak Topics */}

                      <td className="px-5 py-4">

                        <span
                          className={`
                            rounded-md px-3 py-1.5
                            text-xs font-semibold

                            ${
                              weakTopics.length > 0
                                ? "bg-red-50 text-red-600"
                                : "bg-green-50 text-green-700"
                            }
                          `}
                        >
                          {weakTopics.length} Gaps
                        </span>

                      </td>

                      {/* Actions */}

                      <td className="px-5 py-4">

                        <button
                          type="button"
                          onClick={() => handleView(item)}
                          title="View Skill Analysis"
                          aria-label={`View skill analysis for ${item.fullName}`}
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

                  <td colSpan={9} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3EB] text-[#AD4719]">
                        <FiActivity size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Skill Records Found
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
            {students.length} analyzed students
          </p>

        </div>

      </section>

      {/* ================= STUDENT ANALYSIS MODAL ================= */}

      {selectedStudent && (

        <div
          className="
            fixed inset-0 z-[9999] flex items-center
            justify-center bg-black/20
            backdrop-blur-[2px] p-4
          "
           onClick={closeModal}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-analysis-title"
            className="
              w-full max-w-[850px] max-h-[90vh]
             overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="skill-analysis-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Student Skill Analysis
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedStudent.fullName} |{" "}
                  {selectedStudent.rollNumber}
                </p>

              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close skill analysis"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>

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
                  id: "languages",
                  label: "Language Skills",
                  icon: FiCode,
                },
                {
                  id: "topics",
                  label: "Topic Skills",
                  icon: FiBookOpen,
                },
                {
                  id: "gaps",
                  label: "Skill Gaps",
                  icon: FiTarget,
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
                      transition-all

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

                        <p className="mt-2 text-sm font-medium text-[#AD4719]">

                          {selectedStudent.department} |{" "}
                          {yearLabels[selectedStudent.year]} |{" "}
                          Section {selectedStudent.section}

                        </p>

                        <span
                          className={`
                            mt-3 inline-flex rounded-full
                            px-3 py-1.5 text-xs font-semibold
                            ${
                              proficiencyStyles[
                                getProficiency(
                                  getOverallScore(selectedStudent)
                                )
                              ]
                            }
                          `}
                        >
                          {getProficiency(
                            getOverallScore(selectedStudent)
                          )}
                        </span>

                      </div>

                      {/* Overall Skill Score */}

                      <div
                        className="relative flex h-28 w-28 items-center justify-center rounded-full"
                        style={{
                          background: `conic-gradient(
                            #AD4719 ${
                              getOverallScore(selectedStudent)
                            }%,
                            #EADDD5 0
                          )`,
                        }}
                      >

                        <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">

                          <span className="text-2xl font-bold text-[#AD4719]">
                            {getOverallScore(selectedStudent)}%
                          </span>

                          <span className="text-[10px] text-gray-500">
                            Skill Score
                          </span>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* Summary Cards */}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                    {[
                      {
                        label: "Assessments Completed",
                        value:
                          `${selectedStudent.assessmentsCompleted}/${selectedStudent.totalAssessments}`,
                        icon: FiBookOpen,
                        color: "text-[#AD4719]",
                      },
                      {
                        label: "Strong Topics",
                        value:
                          getStrongTopics(selectedStudent).length,
                        icon: FiCheckCircle,
                        color: "text-green-600",
                      },
                      {
                        label: "Skill Gaps",
                        value:
                          getWeakTopics(selectedStudent).length,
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

                  {/* Assessment Completion */}

                  <section className="rounded-xl border border-gray-200 p-5">

                    <div className="mb-3 flex justify-between gap-3">

                      <h3 className="text-sm font-semibold text-gray-800">
                        Assessment Completion
                      </h3>

                      <span className="text-sm font-bold text-[#AD4719]">

                        {selectedStudent.totalAssessments
                          ? Math.round(
                              (
                                selectedStudent.assessmentsCompleted /
                                selectedStudent.totalAssessments
                              ) * 100
                            )
                          : 0}%

                      </span>

                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                      <div
                        className="h-full rounded-full bg-[#AD4719]"
                        style={{
                          width: `${
                            selectedStudent.totalAssessments
                              ? (
                                  selectedStudent.assessmentsCompleted /
                                  selectedStudent.totalAssessments
                                ) * 100
                              : 0
                          }%`,
                        }}
                      />

                    </div>

                  </section>

                  {/* Recommendation */}

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                    <h3 className="flex items-center gap-2 text-sm font-semibold text-[#AD4719]">

                      <FiTarget size={18} />

                      Learning Recommendation

                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {selectedStudent.recommendation}
                    </p>

                  </div>

                  <p className="text-xs text-gray-500">
                    Last analyzed: {selectedStudent.lastUpdated}
                  </p>

                </div>

              )}

              {/* ================= LANGUAGE SKILLS TAB ================= */}

              {activeTab === "languages" && (

                <div>

                  <h3 className="text-base font-semibold text-gray-800">
                    Programming Language Proficiency
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Individual skill scores for supported languages.
                  </p>

                  <div className="mt-5 space-y-4">

                    {selectedStudent.languageSkills.map((item) => (

                      <div
                        key={item.language}
                        className="rounded-xl border border-gray-200 p-5"
                      >

                        <div className="mb-4 flex items-center justify-between gap-3">

                          <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
                              <FiCode size={21} />
                            </div>

                            <div>

                              <h4 className="text-sm font-semibold text-gray-800">
                                {item.language}
                              </h4>

                              <p className="mt-1 text-xs text-gray-500">
                                {getProficiency(item.score)}
                              </p>

                            </div>

                          </div>

                          <span
                            className={`text-xl font-bold ${getScoreColor(item.score)}`}
                          >
                            {item.score}%
                          </span>

                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                          <div
                            className={`h-full rounded-full ${getProgressColor(item.score)}`}
                            style={{
                              width: `${item.score}%`,
                            }}
                          />

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              )}

              {/* ================= TOPIC SKILLS TAB ================= */}

              {activeTab === "topics" && (

                <div>

                  <h3 className="text-base font-semibold text-gray-800">
                    Topic-wise Skill Performance
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Analyze student understanding of individual coding topics.
                  </p>

                  <div className="mt-5 space-y-4">

                    {[...selectedStudent.topicSkills]
                      .sort((a, b) => b.score - a.score)
                      .map((item) => (

                        <div
                          key={item.topic}
                          className="rounded-xl border border-gray-200 p-4"
                        >

                          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

                            <div>

                              <h4 className="text-sm font-semibold text-gray-800">
                                {item.topic}
                              </h4>

                              <p className="mt-1 text-xs text-gray-500">

                                {item.score >= 80
                                  ? "Strong Topic"
                                  : item.score >= 60
                                  ? "Needs Practice"
                                  : "Skill Gap"}

                              </p>

                            </div>

                            <span
                              className={`text-lg font-bold ${getScoreColor(item.score)}`}
                            >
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

                        </div>

                      ))}

                  </div>

                </div>

              )}

              {/* ================= SKILL GAPS TAB ================= */}

              {activeTab === "gaps" && (

                <div className="space-y-6">

                  <div>

                    <h3 className="text-base font-semibold text-gray-800">
                      Identified Skill Gaps
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Topics scoring below 60% require additional practice.
                    </p>

                  </div>

                  {/* Weak Topics */}

                  {getWeakTopics(selectedStudent).length > 0 ? (

                    <div className="space-y-3">

                      {getWeakTopics(selectedStudent)
                        .sort((a, b) => a.score - b.score)
                        .map((item) => (

                          <div
                            key={item.topic}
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
                                    {item.topic}
                                  </h4>

                                  <p className="mt-1 text-xs text-red-600">
                                    Requires focused practice and revision.
                                  </p>

                                </div>

                              </div>

                              <span className="text-lg font-bold text-red-600">
                                {item.score}%
                              </span>

                            </div>

                            <div className="mt-3 h-2 overflow-hidden rounded-full bg-red-100">

                              <div
                                className="h-full rounded-full bg-red-500"
                                style={{
                                  width: `${item.score}%`,
                                }}
                              />

                            </div>

                          </div>

                        ))}

                    </div>

                  ) : (

                    <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">

                      <FiCheckCircle
                        size={36}
                        className="mx-auto mb-3 text-green-600"
                      />

                      <h4 className="font-semibold text-green-700">
                        No Major Skill Gaps
                      </h4>

                      <p className="mt-2 text-xs text-green-700">
                        All analyzed topics meet the minimum
                        skill threshold.
                      </p>

                    </div>

                  )}

                  {/* Strong Topics */}

                  <section>

                    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-green-700">

                      <FiCheckCircle size={18} />

                      Strong Topics

                    </h3>

                    {getStrongTopics(selectedStudent).length > 0 ? (

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {getStrongTopics(selectedStudent).map((item) => (

                          <div
                            key={item.topic}
                            className="
                              flex items-center justify-between
                              gap-3 rounded-lg border
                              border-green-200 bg-green-50 p-4
                            "
                          >

                            <span className="text-xs font-medium text-green-700">
                              {item.topic}
                            </span>

                            <span className="font-bold text-green-700">
                              {item.score}%
                            </span>

                          </div>

                        ))}

                      </div>

                    ) : (

                      <p className="text-sm text-gray-500">
                        No topics have reached the advanced threshold.
                      </p>

                    )}

                  </section>

                  {/* Learning Recommendation */}

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                    <h3 className="flex items-center gap-2 text-sm font-semibold text-[#AD4719]">

                      <FiTrendingUp size={18} />

                      Recommended Improvement Plan

                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {selectedStudent.recommendation}
                    </p>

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

export default SkillAnalysis;