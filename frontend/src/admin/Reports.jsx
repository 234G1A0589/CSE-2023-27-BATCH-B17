import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiFileText,
  FiDownload,
  FiUsers,
  FiBarChart2,
  FiClipboard,
  FiActivity,
  FiBriefcase,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiCalendar,
  FiFilter,
  FiCheckCircle,
  FiRefreshCw,
} from "react-icons/fi";

// ================= REPORT TYPES =================

const reportTypes = [
  {
    id: "performance",
    title: "Student Performance",
    description: "Student assessment scores and performance.",
    icon: FiUsers,
  },
  {
    id: "department",
    title: "Department Report",
    description: "Department-wise academic performance.",
    icon: FiBarChart2,
  },
  {
    id: "assessment",
    title: "Assessment Report",
    description: "Assessment participation and results.",
    icon: FiClipboard,
  },
  {
    id: "skill",
    title: "Skill Analysis",
    description: "Programming proficiency and skill gaps.",
    icon: FiActivity,
  },
  {
    id: "placement",
    title: "Placement Readiness",
    description: "Student readiness against role benchmarks.",
    icon: FiBriefcase,
  },
];

// ================= DUMMY STUDENT DATA =================

const students = [
  {
    id: 1,
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    completed: 8,
    assigned: 10,
    averageScore: 85,
    skillScore: 82,
    proficiency: "Advanced",
    strongTopics: 3,
    skillGaps: 0,
    preferredRole: "Python Developer",
    readinessScore: 100,
    readinessStatus: "Ready",
    date: "2026-11-28",
  },
  {
    id: 2,
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    completed: 7,
    assigned: 10,
    averageScore: 68,
    skillScore: 66,
    proficiency: "Intermediate",
    strongTopics: 2,
    skillGaps: 2,
    preferredRole: "Java Developer",
    readinessScore: 84,
    readinessStatus: "Nearly Ready",
    date: "2026-11-28",
  },
  {
    id: 3,
    studentName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    completed: 5,
    assigned: 10,
    averageScore: 48,
    skillScore: 49,
    proficiency: "Beginner",
    strongTopics: 0,
    skillGaps: 4,
    preferredRole: "Embedded Systems Developer",
    readinessScore: 69,
    readinessStatus: "Nearly Ready",
    date: "2026-11-27",
  },
];

// ================= DUMMY ASSESSMENT DATA =================

const assessments = [
  {
    id: 1,
    assessmentId: "ASM001",
    title: "Python Fundamentals Assessment",
    faculty: "Ramesh Kumar",
    department: "CSE",
    language: "Python",
    assigned: 60,
    submitted: 55,
    averageScore: 78,
    status: "Completed",
    resultStatus: "Published",
    date: "2026-11-25",
  },
  {
    id: 2,
    assessmentId: "ASM004",
    title: "Python Searching and Sorting",
    faculty: "Ramesh Kumar",
    department: "CSE",
    language: "Python",
    assigned: 58,
    submitted: 52,
    averageScore: 65,
    status: "Completed",
    resultStatus: "Not Published",
    date: "2026-11-28",
  },
  {
    id: 3,
    assessmentId: "ASM003",
    title: "C Programming Assessment",
    faculty: "Priya Sharma",
    department: "ECE",
    language: "C",
    assigned: 50,
    submitted: 0,
    averageScore: null,
    status: "Scheduled",
    resultStatus: "Not Published",
    date: "2026-12-02",
  },
];

// ================= REPORT COLUMN CONFIGURATION =================

const reportColumns = {
  performance: [
    { key: "studentName", label: "Student Name" },
    { key: "rollNumber", label: "Roll Number" },
    { key: "department", label: "Department" },
    { key: "year", label: "Year" },
    { key: "section", label: "Section" },
    { key: "completed", label: "Completed" },
    { key: "assigned", label: "Assigned" },
    { key: "averageScore", label: "Average Score", percentage: true },
    { key: "date", label: "Updated Date" },
  ],

  department: [
    { key: "department", label: "Department" },
    { key: "totalStudents", label: "Total Students" },
    { key: "completed", label: "Completed Assessments" },
    { key: "averageScore", label: "Average Score", percentage: true },
    { key: "skillScore", label: "Average Skill", percentage: true },
    { key: "readyStudents", label: "Placement Ready" },
    { key: "skillGapStudents", label: "Students With Gaps" },
  ],

  assessment: [
    { key: "assessmentId", label: "Assessment ID" },
    { key: "title", label: "Assessment Title" },
    { key: "faculty", label: "Faculty" },
    { key: "department", label: "Department" },
    { key: "language", label: "Language" },
    { key: "assigned", label: "Assigned" },
    { key: "submitted", label: "Submitted" },
    { key: "participation", label: "Participation", percentage: true },
    { key: "status", label: "Status" },
    { key: "resultStatus", label: "Results" },
    { key: "date", label: "Scheduled Date" },
  ],

  skill: [
    { key: "studentName", label: "Student Name" },
    { key: "rollNumber", label: "Roll Number" },
    { key: "department", label: "Department" },
    { key: "skillScore", label: "Skill Score", percentage: true },
    { key: "proficiency", label: "Proficiency" },
    { key: "strongTopics", label: "Strong Topics" },
    { key: "skillGaps", label: "Skill Gaps" },
    { key: "date", label: "Updated Date" },
  ],

  placement: [
    { key: "studentName", label: "Student Name" },
    { key: "rollNumber", label: "Roll Number" },
    { key: "department", label: "Department" },
    { key: "preferredRole", label: "Preferred Role" },
    { key: "readinessScore", label: "Readiness Score", percentage: true },
    { key: "readinessStatus", label: "Readiness Status" },
    { key: "date", label: "Updated Date" },
  ],
};

// ================= STATUS COLORS =================

const statusStyles = {
  Advanced: "bg-green-50 text-green-700",
  Intermediate: "bg-amber-50 text-amber-700",
  Beginner: "bg-red-50 text-red-600",
  Ready: "bg-green-50 text-green-700",
  "Nearly Ready": "bg-amber-50 text-amber-700",
  "Needs Improvement": "bg-red-50 text-red-600",
  Completed: "bg-green-50 text-green-700",
  Scheduled: "bg-blue-50 text-blue-700",
  Ongoing: "bg-amber-50 text-amber-700",
  Published: "bg-green-50 text-green-700",
  "Not Published": "bg-gray-100 text-gray-600",
};

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-700
  outline-none transition-all
  focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
`;

const primaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-[#AD4719] px-5 py-3
  text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg border border-gray-200 bg-white
  px-4 py-3 text-sm font-medium text-gray-600
  transition-all hover:bg-gray-50
`;

const emptyFilters = {
  department: "All",
  fromDate: "",
  toDate: "",
};

// ================= HELPER FUNCTIONS =================

const average = (items, key) => {
  const validItems = items.filter(
    (item) => typeof item[key] === "number"
  );

  if (!validItems.length) return null;

  return Math.round(
    validItems.reduce((sum, item) => sum + item[key], 0) /
      validItems.length
  );
};

const formatDate = (date) => {
  if (!date) return "Not Available";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

const formatValue = (value, column) => {
  if (value === null || value === undefined) {
    return "N/A";
  }

  if (column.key === "date") {
    return formatDate(value);
  }

  if (column.percentage) {
    return `${value}%`;
  }

  if (column.key === "year") {
    return `Year ${value}`;
  }

  return String(value);
};

// ================= GENERATE DEPARTMENT REPORT =================

const generateDepartmentReport = (studentRecords) => {
  const departments = [
    ...new Set(
      studentRecords.map((item) => item.department)
    ),
  ];

  return departments.map((department) => {
    const records = studentRecords.filter(
      (item) => item.department === department
    );

    return {
      id: department,
      department,
      totalStudents: records.length,

      completed: records.reduce(
        (sum, item) => sum + item.completed,
        0
      ),

      averageScore: average(records, "averageScore"),

      skillScore: average(records, "skillScore"),

      readyStudents: records.filter(
        (item) => item.readinessStatus === "Ready"
      ).length,

      skillGapStudents: records.filter(
        (item) => item.skillGaps > 0
      ).length,
    };
  });
};

// ================= MAIN COMPONENT =================

const Reports = () => {
  const [selectedReport, setSelectedReport] =
    useState("performance");

  const [filters, setFilters] =
    useState(emptyFilters);

  const [appliedFilters, setAppliedFilters] =
    useState(emptyFilters);

  const [search, setSearch] = useState("");

  const [selectedRecord, setSelectedRecord] =
    useState(null);

  // ================= SELECTED REPORT =================

  const currentReport = reportTypes.find(
    (item) => item.id === selectedReport
  );

  const columns = reportColumns[selectedReport];

  // ================= FILTER SOURCE DATA =================

  const filterRecords = (records) => {
    return records.filter((item) => {
      const matchesDepartment =
        appliedFilters.department === "All" ||
        item.department === appliedFilters.department;

      const matchesFromDate =
        !appliedFilters.fromDate ||
        item.date >= appliedFilters.fromDate;

      const matchesToDate =
        !appliedFilters.toDate ||
        item.date <= appliedFilters.toDate;

      return (
        matchesDepartment &&
        matchesFromDate &&
        matchesToDate
      );
    });
  };

  const filteredStudents = filterRecords(students);

  const filteredAssessments =
    filterRecords(assessments);

  // ================= GENERATE REPORT DATA =================

  let reportData = [];

  if (selectedReport === "department") {
    reportData =
      generateDepartmentReport(filteredStudents);

  } else if (selectedReport === "assessment") {
    reportData = filteredAssessments.map((item) => ({
      ...item,

      participation: item.assigned
        ? Math.round(
            (item.submitted / item.assigned) * 100
          )
        : null,
    }));

  } else {
    reportData = filteredStudents;
  }

  // ================= SEARCH REPORT =================

  const visibleRecords = reportData.filter((item) => {
    const searchValue = search.trim().toLowerCase();

    return columns.some((column) =>
      formatValue(item[column.key], column)
        .toLowerCase()
        .includes(searchValue)
    );
  });

  // ================= STATISTICS =================

  const averageScore = average(
    filteredStudents,
    "averageScore"
  );

  const stats = [
    {
      title: "Students Analyzed",
      value: filteredStudents.length,
      icon: FiUsers,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Assessments",
      value: filteredAssessments.length,
      icon: FiClipboard,
      background: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Average Performance",
      value:
        averageScore === null
          ? "N/A"
          : `${averageScore}%`,
      icon: FiActivity,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Placement Ready",
      value: filteredStudents.filter(
        (item) => item.readinessStatus === "Ready"
      ).length,
      icon: FiCheckCircle,
      background: "bg-amber-50",
      color: "text-amber-600",
    },
  ];

  // ================= HANDLE FILTER INPUT =================

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= APPLY FILTERS =================

  const handleApplyFilters = () => {
    if (
      filters.fromDate &&
      filters.toDate &&
      filters.fromDate > filters.toDate
    ) {
      toast.error(
        "From date cannot be greater than to date."
      );

      return;
    }

    setAppliedFilters({ ...filters });

    toast.success("Report filters applied successfully.");
  };

  // ================= RESET FILTERS =================

  const handleResetFilters = () => {
    setFilters({ ...emptyFilters });
    setAppliedFilters({ ...emptyFilters });
    setSearch("");

    toast.info("Report filters cleared.");
  };

  // ================= CHANGE REPORT =================

  const handleSelectReport = (id) => {
    setSelectedReport(id);
    setSearch("");
    setSelectedRecord(null);
  };

  // ================= EXPORT REPORT =================

  const handleExport = () => {
    if (!visibleRecords.length) {
      toast.warning("No report records available to export.");
      return;
    }

    try {
      const escapeCSV = (value) => {
        let text = String(value ?? "");

        // Prevent spreadsheet formula injection

        if (/^\s*[=+\-@]|^[\t\r]/.test(text)) {
          text = "'" + text;
        }

        return `"${text.replace(/"/g, '""')}"`;
      };

      const headers = columns.map(
        (column) => column.label
      );

      const rows = visibleRecords.map((item) =>
        columns.map((column) =>
          formatValue(item[column.key], column)
        )
      );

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

      const fileName = currentReport.title
        .replace(/\s+/g, "_");

      link.href = url;

      link.download = `CODEDEX_${fileName}_Report.csv`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(
        () => URL.revokeObjectURL(url),
        1000
      );

      toast.success("Report download initiated successfully.");

    } catch {
      toast.error("Failed to export the report.");
    }
  };

  // ================= TABLE CELL RENDERING =================

  const renderCell = (item, column) => {
    const value = item[column.key];

    if (statusStyles[value]) {
      return (
        <span
          className={`
            rounded-full px-3 py-1.5
            text-xs font-medium
            ${statusStyles[value]}
          `}
        >
          {value}
        </span>
      );
    }

    if (
      column.percentage &&
      typeof value === "number"
    ) {
      const color =
        value >= 80
          ? "text-green-600"
          : value >= 60
          ? "text-amber-600"
          : "text-red-500";

      return (
        <div className="min-w-[85px]">
          <p className={`mb-2 text-xs font-bold ${color}`}>
            {value}%
          </p>

          <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-[#AD4719]"
              style={{
                width: `${Math.min(100, Math.max(0, value))}%`,
              }}
            />
          </div>
        </div>
      );
    }

    return (
      <span className="text-xs text-gray-700">
        {formatValue(value, column)}
      </span>
    );
  };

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
          Reports
        </span>
      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-800">
            Reports & Analytics
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Generate academic, assessment and placement reports.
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
                    items-center justify-center rounded-xl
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

      {/* ================= REPORT SELECTION ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-gray-800">
          Select Report Type
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Choose the category of report you want to view.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {reportTypes.map((item) => {
            const Icon = item.icon;

            const isSelected =
              selectedReport === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  handleSelectReport(item.id)
                }
                className={`
                  cursor-pointer rounded-xl border p-4
                  text-left transition-all duration-200
                  ${
                    isSelected
                      ? "border-[#EACDBB] bg-[#FFF8F3]"
                      : "border-gray-200 bg-white hover:border-[#EACDBB]"
                  }
                `}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
                    <Icon size={22} />
                  </div>

                  {isSelected && (
                    <FiCheckCircle
                      size={19}
                      className="text-[#AD4719]"
                    />
                  )}
                </div>

                <h3
                  className={`
                    text-sm font-semibold
                    ${
                      isSelected
                        ? "text-[#AD4719]"
                        : "text-gray-800"
                    }
                  `}
                >
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= REPORT FILTERS ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
            <FiFilter size={20} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-gray-800">
              Report Filters
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Customize the department and reporting period.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* Department */}

          <div>
            <label
              htmlFor="reportDepartment"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Department
            </label>

            <select
              id="reportDepartment"
              name="department"
              value={filters.department}
              onChange={handleFilterChange}
              className={`${inputStyle} cursor-pointer`}
            >
              <option value="All">
                All Departments
              </option>

              <option value="CSE">
                Computer Science and Engineering
              </option>

              <option value="ECE">
                Electronics and Communication
              </option>

              <option value="IT">
                Information Technology
              </option>
            </select>
          </div>

          {/* From Date */}

          <div>
            <label
              htmlFor="fromDate"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              From Date
            </label>

            <input
              id="fromDate"
              type="date"
              name="fromDate"
              value={filters.fromDate}
              onChange={handleFilterChange}
              className={inputStyle}
            />
          </div>

          {/* To Date */}

          <div>
            <label
              htmlFor="toDate"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              To Date
            </label>

            <input
              id="toDate"
              type="date"
              name="toDate"
              value={filters.toDate}
              onChange={handleFilterChange}
              className={inputStyle}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleResetFilters}
            className={secondaryButton}
          >
            <FiRefreshCw size={16} />

            Reset Filters
          </button>

          <button
            type="button"
            onClick={handleApplyFilters}
            className={primaryButton}
          >
            <FiFilter size={16} />

            Apply Filters
          </button>
        </div>
      </section>

      {/* ================= REPORT INFORMATION ================= */}

      <div className="mb-7 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <FiFileText
              size={25}
              className="mt-1 shrink-0 text-[#AD4719]"
            />

            <div>
              <h3 className="text-base font-semibold text-[#AD4719]">
                {currentReport.title} Report
              </h3>

              <p className="mt-1 text-xs text-gray-600">
                Department:{" "}
                {appliedFilters.department === "All"
                  ? "All Departments"
                  : appliedFilters.department}
              </p>

              <p className="mt-2 flex items-center gap-2 text-xs text-gray-600">
                <FiCalendar size={14} />

                {appliedFilters.fromDate
                  ? formatDate(appliedFilters.fromDate)
                  : "Beginning"}

                {" — "}

                {appliedFilters.toDate
                  ? formatDate(appliedFilters.toDate)
                  : "All available dates"}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#EACDBB] bg-white px-4 py-3">
            <p className="text-xs text-gray-500">
              Matching Records
            </p>

            <h4 className="mt-1 text-2xl font-bold text-[#AD4719]">
              {visibleRecords.length}
            </h4>
          </div>
        </div>
      </div>

      {/* ================= REPORT TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Table Header */}

        <div className="border-b border-gray-100 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {currentReport.title} Report
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Preview the report before exporting.
              </p>
            </div>

            <button
              type="button"
              onClick={handleExport}
              className={secondaryButton}
            >
              <FiDownload size={16} />

              Download CSV
            </button>
          </div>

          {/* Search */}

          <div className="relative mt-5 max-w-[450px]">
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
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search report records..."
              aria-label="Search report records"
              className={`${inputStyle} pl-10`}
            />
          </div>
        </div>

        {/* Table Content */}

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200 bg-white">
              <tr className="text-xs text-gray-500">
                <th className="px-5 py-4 font-semibold">
                  S.No
                </th>

                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-5 py-4 font-semibold"
                  >
                    {column.label}
                  </th>
                ))}

                <th className="px-5 py-4 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {visibleRecords.length > 0 ? (
                visibleRecords.map((item, index) => (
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

                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className="px-5 py-4"
                      >
                        {renderCell(item, column)}
                      </td>
                    ))}

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedRecord(item)
                        }
                        title="View Report Details"
                        aria-label="View report details"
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
                ))
              ) : (

                /* ================= EMPTY STATE ================= */

                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="px-5 py-16 text-center"
                  >
                    <div className="flex flex-col items-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3EB] text-[#AD4719]">
                        <FiFileText size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Report Records Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Try changing the department, date range or search.
                      </p>

                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="
                          mt-4 cursor-pointer text-sm
                          font-medium text-[#AD4719]
                          hover:underline
                        "
                      >
                        Reset Filters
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
            Showing {visibleRecords.length} of{" "}
            {reportData.length} report records
          </p>
        </div>
      </section>

      {/* ================= REPORT DETAILS MODAL ================= */}

      {selectedRecord && (
        <div
          className="
            fixed inset-0 z-[9999] flex items-center
            justify-center bg-black/20
            backdrop-blur-[2px] p-4
          "
          onClick={() => setSelectedRecord(null)}
        >
          <div
          onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-detail-title"
            className="
              w-full max-w-[750px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h2
                  id="report-detail-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Report Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {currentReport.title} Report
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedRecord(null)
                }
                aria-label="Close report details"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>
            </div>

            <div className="space-y-6 p-6">

              {/* Report Record Header */}

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                    <FiFileText size={27} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {selectedRecord.studentName ||
                        selectedRecord.title ||
                        `${selectedRecord.department} Department`}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {selectedRecord.rollNumber ||
                        selectedRecord.assessmentId ||
                        "Department Summary"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Report Fields */}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {columns.map((column) => (
                  <div
                    key={column.key}
                    className="rounded-xl border border-gray-200 p-4"
                  >
                    <p className="mb-3 text-xs text-gray-500">
                      {column.label}
                    </p>

                    {renderCell(
                      selectedRecord,
                      column
                    )}
                  </div>
                ))}
              </div>

              {/* Footer */}

              <div className="flex justify-end border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedRecord(null)
                  }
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

export default Reports;