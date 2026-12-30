import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiClipboard,
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiUsers,
  FiCode,
  FiBookOpen,
  FiDownload,
  FiActivity,
} from "react-icons/fi";

// ================= DUMMY DATA =================

const initialAssessments = [
  {
    id: 1,
    assessmentId: "ASM001",
    title: "Python Fundamentals Assessment",
    description:
      "Evaluate students on Python variables, data types, loops and conditional statements.",
    faculty: "Ramesh Kumar",
    department: "CSE",
    year: "1",
    section: "A",
    language: "Python",
    topic: "Loops and Conditions",
    difficulty: "Easy",
    totalQuestions: 5,
    totalMarks: 100,
    duration: 60,
    scheduledDate: "2026-11-25",
    startTime: "10:00",
    endTime: "11:00",
    assignedStudents: 60,
    submittedStudents: 55,
    status: "Completed",
    resultStatus: "Published",
    createdAt: "20/11/2026",
  },
  {
    id: 2,
    assessmentId: "ASM002",
    title: "Java OOP Coding Assessment",
    description:
      "Evaluate object-oriented programming concepts including inheritance and polymorphism.",
    faculty: "Ramesh Kumar",
    department: "CSE",
    year: "2",
    section: "A",
    language: "Java",
    topic: "Object-Oriented Programming",
    difficulty: "Medium",
    totalQuestions: 4,
    totalMarks: 100,
    duration: 90,
    scheduledDate: "2026-12-03",
    startTime: "11:00",
    endTime: "12:30",
    assignedStudents: 55,
    submittedStudents: 0,
    status: "Scheduled",
    resultStatus: "Not Published",
    createdAt: "25/11/2026",
  },
  {
    id: 3,
    assessmentId: "ASM003",
    title: "C Programming Assessment",
    description:
      "Assess student understanding of arrays and string manipulation.",
    faculty: "Priya Sharma",
    department: "ECE",
    year: "3",
    section: "A",
    language: "C",
    topic: "Arrays and Strings",
    difficulty: "Medium",
    totalQuestions: 5,
    totalMarks: 100,
    duration: 60,
    scheduledDate: "2026-12-02",
    startTime: "10:00",
    endTime: "11:00",
    assignedStudents: 50,
    submittedStudents: 0,
    status: "Scheduled",
    resultStatus: "Not Published",
    createdAt: "27/11/2026",
  },
  {
    id: 4,
    assessmentId: "ASM004",
    title: "Python Searching and Sorting",
    description:
      "Evaluate searching algorithms and sorting techniques.",
    faculty: "Ramesh Kumar",
    department: "CSE",
    year: "1",
    section: "B",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Hard",
    totalQuestions: 6,
    totalMarks: 100,
    duration: 90,
    scheduledDate: "2026-11-28",
    startTime: "14:00",
    endTime: "15:30",
    assignedStudents: 58,
    submittedStudents: 52,
    status: "Completed",
    resultStatus: "Not Published",
    createdAt: "24/11/2026",
  },
  {
    id: 5,
    assessmentId: "ASM005",
    title: "Java Collections Assessment",
    description:
      "Evaluate Java collections including lists, sets and maps.",
    faculty: "Priya Sharma",
    department: "ECE",
    year: "4",
    section: "B",
    language: "Java",
    topic: "Collections Framework",
    difficulty: "Hard",
    totalQuestions: 4,
    totalMarks: 80,
    duration: 60,
    scheduledDate: "",
    startTime: "",
    endTime: "",
    assignedStudents: 0,
    submittedStudents: 0,
    status: "Draft",
    resultStatus: "Not Published",
    createdAt: "30/11/2026",
  },
];

// ================= CONSTANTS =================

const departments = ["CSE", "ECE", "IT"];

const languages = ["Python", "Java", "C"];

const yearLabels = {
  1: "1st Year",
  2: "2nd Year",
  3: "3rd Year",
  4: "4th Year",
};

const statusStyles = {
  Completed: "bg-green-50 text-green-700",
  Scheduled: "bg-blue-50 text-blue-700",
  Ongoing: "bg-amber-50 text-amber-700",
  Draft: "bg-gray-100 text-gray-600",
};

const difficultyStyles = {
  Easy: "bg-green-50 text-green-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-red-50 text-red-600",
};

// ================= MAIN COMPONENT =================

const ViewAssessments = () => {

  // ================= STATES =================

  const [assessments] = useState(initialAssessments);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [selectedAssessment, setSelectedAssessment] =
    useState(null);

  // ================= STATISTICS =================

  const totalAssessments = assessments.length;

  const scheduledAssessments = assessments.filter(
    (item) => item.status === "Scheduled"
  ).length;

  const ongoingAssessments = assessments.filter(
    (item) => item.status === "Ongoing"
  ).length;

  const completedAssessments = assessments.filter(
    (item) => item.status === "Completed"
  ).length;

  const draftAssessments = assessments.filter(
    (item) => item.status === "Draft"
  ).length;

  const stats = [
    {
      title: "Total Assessments",
      value: totalAssessments,
      icon: FiClipboard,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
      filter: "All",
    },
    {
      title: "Scheduled",
      value: scheduledAssessments,
      icon: FiCalendar,
      background: "bg-blue-50",
      color: "text-blue-600",
      filter: "Scheduled",
    },
    {
      title: "Ongoing",
      value: ongoingAssessments,
      icon: FiActivity,
      background: "bg-amber-50",
      color: "text-amber-600",
      filter: "Ongoing",
    },
    {
      title: "Completed",
      value: completedAssessments,
      icon: FiCheckCircle,
      background: "bg-green-50",
      color: "text-green-600",
      filter: "Completed",
    },
    {
      title: "Draft Assessments",
      value: draftAssessments,
      icon: FiBookOpen,
      background: "bg-gray-100",
      color: "text-gray-600",
      filter: "Draft",
    },
  ];

  // ================= DATE FORMATTING =================

  const formatDate = (date) => {
    if (!date) return "Not Scheduled";

    return new Date(`${date}T00:00:00`)
      .toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
  };

  // ================= TIME FORMATTING =================

  const formatTime = (time) => {
    if (!time) return "Not Scheduled";

    const [hours, minutes] = time.split(":");

    const hour = Number(hours);

    const period = hour >= 12 ? "PM" : "AM";

    return `${hour % 12 || 12}:${minutes} ${period}`;
  };

  // ================= PARTICIPATION =================

  const getParticipation = (item) => {

    if (!item.assignedStudents) return 0;

    return Math.round(
      (item.submittedStudents / item.assignedStudents) * 100
    );
  };

  // ================= VIEW DETAILS =================

  const handleView = (item) => {
    setSelectedAssessment(item);
  };

  const closeModal = () => {
    setSelectedAssessment(null);
  };

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setLanguageFilter("All");
    setStatusFilter("All");
  };

  // ================= SEARCH AND FILTER =================

  const filteredAssessments = assessments.filter((item) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      item.title,
      item.assessmentId,
      item.faculty,
      item.topic,
      item.department,
      item.language,
    ].some((value) =>
      value.toLowerCase().includes(searchValue)
    );

    const matchesDepartment =
      departmentFilter === "All" ||
      item.department === departmentFilter;

    const matchesLanguage =
      languageFilter === "All" ||
      item.language === languageFilter;

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesLanguage &&
      matchesStatus
    );
  });

  // ================= EXPORT CSV =================

  const handleExport = () => {

    if (filteredAssessments.length === 0) {

      toast.warning("No assessment records available to export.");

      return;
    }

    try {

      const headers = [
        "Assessment ID",
        "Title",
        "Faculty",
        "Department",
        "Year",
        "Section",
        "Language",
        "Difficulty",
        "Total Questions",
        "Total Marks",
        "Duration",
        "Scheduled Date",
        "Assigned Students",
        "Submitted Students",
        "Status",
        "Result Status",
      ];

      const escapeCSV = (value) => {

        let text = String(value ?? "");

        // Prevent spreadsheet formula injection

        if (/^[=+\-@\t\r]/.test(text)) {
          text = "'" + text;
        }

        return `"${text.replace(/"/g, '""')}"`;
      };

      const rows = filteredAssessments.map((item) => [
        item.assessmentId,
        item.title,
        item.faculty,
        item.department,
        yearLabels[item.year],
        item.section,
        item.language,
        item.difficulty,
        item.totalQuestions,
        item.totalMarks,
        item.duration,
        item.scheduledDate,
        item.assignedStudents,
        item.submittedStudents,
        item.status,
        item.resultStatus,
      ]);

      const csvContent = [
        headers,
        ...rows,
      ]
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

      link.download = "CODEDEX_Assessments.csv";

      document.body.appendChild(link);

      link.click();

      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      toast.success("Assessment export initiated successfully.");

    } catch {

      toast.error("Failed to export assessment records.");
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
          View Assessments
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            View Assessments
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor faculty-created coding assessments and
            student participation.
          </p>

        </div>

        <button
          type="button"
          onClick={handleExport}
          className={primaryButton}
        >
          <FiDownload size={18} />

          Export Assessments
        </button>

      </div>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <button
              type="button"
              key={item.title}
              onClick={() => {
                clearFilters();
                setStatusFilter(item.filter);
              }}
              className={`
                cursor-pointer rounded-xl border
                bg-white p-5 text-left transition-all

                ${
                  statusFilter === item.filter
                    ? "border-[#EACDBB]"
                    : "border-gray-200 hover:border-[#EACDBB]"
                }
              `}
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
                    items-center justify-center rounded-xl
                    ${item.background} ${item.color}
                  `}
                >
                  <Icon size={20} />
                </div>

              </div>

            </button>

          );
        })}

      </div>

      {/* ================= PARTICIPATION SUMMARY ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="mb-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Assessment Participation
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Participation overview for completed assessments.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {assessments
            .filter((item) => item.status === "Completed")
            .map((item) => (

              <div
                key={item.id}
                className="rounded-xl border border-gray-100 p-4"
              >

                <div className="mb-3 flex items-center justify-between gap-3">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                      <FiUsers size={19} />

                    </div>

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.submittedStudents} of{" "}
                        {item.assignedStudents} students submitted
                      </p>

                    </div>

                  </div>

                  <span className="text-lg font-bold text-[#AD4719]">

                    {getParticipation(item)}%

                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className="h-full rounded-full bg-[#AD4719] transition-all duration-300"
                    style={{
                      width: `${getParticipation(item)}%`,
                    }}
                  />

                </div>

              </div>

            ))}

        </div>

      </section>

      {/* ================= ASSESSMENTS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* ================= TABLE HEADER ================= */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            All Assessments
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View and monitor all faculty-created assessments.
          </p>

          {/* ================= STATUS TABS ================= */}

          <div className="mt-5 flex flex-wrap gap-2">

            {[
              "All",
              "Scheduled",
              "Ongoing",
              "Completed",
              "Draft",
            ].map((status) => (

              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`
                  cursor-pointer rounded-lg border
                  px-4 py-2.5 text-xs font-medium
                  transition-all

                  ${
                    statusFilter === status
                      ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                      : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                  }
                `}
              >

                {status === "All"
                  ? "All Assessments"
                  : status}

              </button>

            ))}

          </div>

          {/* ================= SEARCH AND FILTERS ================= */}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            {/* Search */}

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
                placeholder="Search assessments..."
                aria-label="Search assessments"
                className={`${inputStyle} pl-10`}
              />

            </div>

            {/* Department Filter */}

            <select
              value={departmentFilter}
              onChange={(e) =>
                setDepartmentFilter(e.target.value)
              }
              aria-label="Filter by department"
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

            {/* Language Filter */}

            <select
              value={languageFilter}
              onChange={(e) =>
                setLanguageFilter(e.target.value)
              }
              aria-label="Filter by language"
              className={filterStyle}
            >

              <option value="All">
                All Languages
              </option>

              {languages.map((item) => (

                <option key={item} value={item}>
                  {item}
                </option>

              ))}

            </select>

            {/* Clear Filters */}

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
                  "Assessment",
                  "Faculty",
                  "Department",
                  "Language",
                  "Schedule",
                  "Participation",
                  "Status",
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

              {filteredAssessments.length > 0 ? (

                filteredAssessments.map((item, index) => (

                  <tr
                    key={item.id}
                    className="
                      border-b border-gray-100
                      transition-colors hover:bg-[#FFFBF8]
                    "
                  >

                    {/* Serial Number */}

                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* Assessment */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-11 w-11 shrink-0
                            items-center justify-center
                            rounded-lg bg-[#FFF3EB]
                            text-[#AD4719]
                          "
                        >
                          <FiClipboard size={20} />
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.title}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-500">
                            {item.assessmentId} |{" "}
                            {item.totalQuestions} Questions
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Faculty */}

                    <td className="px-5 py-4 text-xs text-gray-700">
                      {item.faculty}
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

                    {/* Language */}

                    <td className="px-5 py-4">

                      <span
                        className="
                          rounded-md border border-[#EACDBB]
                          bg-[#FFF3EB] px-3 py-1.5
                          text-xs font-semibold text-[#AD4719]
                        "
                      >
                        {item.language}
                      </span>

                    </td>

                    {/* Schedule */}

                    <td className="px-5 py-4">

                      <p className="text-xs font-medium text-gray-700">
                        {formatDate(item.scheduledDate)}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-500">
                        {item.duration} Minutes
                      </p>

                    </td>

                    {/* Participation */}

                    <td className="px-5 py-4">

                      <div className="min-w-[100px]">

                        <div className="mb-2 flex justify-between text-[11px] text-gray-500">

                          <span>
                            {item.submittedStudents}/
                            {item.assignedStudents}
                          </span>

                          <span>
                            {getParticipation(item)}%
                          </span>

                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">

                          <div
                            className="h-full rounded-full bg-[#AD4719]"
                            style={{
                              width: `${getParticipation(item)}%`,
                            }}
                          />

                        </div>

                      </div>

                    </td>

                    {/* Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${statusStyles[item.status]}
                        `}
                      >
                        {item.status}
                      </span>

                    </td>

                    {/* View Details */}

                    <td className="px-5 py-4">

                      <button
                        type="button"
                        onClick={() => handleView(item)}
                        title="View Assessment"
                        aria-label={`View ${item.title}`}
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

                  <td colSpan={9} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16
                          items-center justify-center
                          rounded-2xl bg-[#FFF3EB]
                          text-[#AD4719]
                        "
                      >
                        <FiClipboard size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Assessments Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        No assessments match your search or filters.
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

            Showing {filteredAssessments.length} of{" "}
            {assessments.length} assessments

          </p>

        </div>

      </section>

      {/* ================= VIEW ASSESSMENT MODAL ================= */}

      {selectedAssessment && (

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
            aria-labelledby="assessment-modal-title"
            className="
              w-full max-w-[750px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200
              bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="assessment-modal-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Assessment Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Complete information about the selected assessment.
                </p>

              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close assessment details"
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

              {/* ================= ASSESSMENT PROFILE ================= */}

              <div
                className="
                  rounded-xl border border-[#EACDBB]
                  bg-[#FFF8F3] p-5
                "
              >

                <div className="flex items-start gap-4">

                  <div
                    className="
                      flex h-14 w-14 shrink-0
                      items-center justify-center
                      rounded-xl bg-[#FFF3EB]
                      text-[#AD4719]
                    "
                  >
                    <FiClipboard size={27} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-xs font-semibold text-[#AD4719]">
                      {selectedAssessment.assessmentId}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-gray-800">
                      {selectedAssessment.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {selectedAssessment.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${statusStyles[selectedAssessment.status]}
                        `}
                      >
                        {selectedAssessment.status}
                      </span>

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${difficultyStyles[selectedAssessment.difficulty]}
                        `}
                      >
                        {selectedAssessment.difficulty}
                      </span>

                    </div>

                  </div>

                </div>

              </div>

              {/* ================= ACADEMIC INFORMATION ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiBookOpen
                    size={17}
                    className="text-[#AD4719]"
                  />

                  Academic Information

                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                  {[
                    {
                      label: "Created By",
                      value: selectedAssessment.faculty,
                    },
                    {
                      label: "Department",
                      value: selectedAssessment.department,
                    },
                    {
                      label: "Year",
                      value: yearLabels[selectedAssessment.year],
                    },
                    {
                      label: "Section",
                      value: `Section ${selectedAssessment.section}`,
                    },
                    {
                      label: "Programming Language",
                      value: selectedAssessment.language,
                    },
                    {
                      label: "Topic",
                      value: selectedAssessment.topic,
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="rounded-lg border border-gray-200 p-4"
                    >

                      <p className="text-xs text-gray-500">
                        {item.label}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-gray-800">
                        {item.value}
                      </p>

                    </div>

                  ))}

                </div>

              </section>

              {/* ================= ASSESSMENT CONFIGURATION ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiCode
                    size={17}
                    className="text-[#AD4719]"
                  />

                  Assessment Configuration

                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                  {[
                    {
                      label: "Total Questions",
                      value: selectedAssessment.totalQuestions,
                    },
                    {
                      label: "Total Marks",
                      value: selectedAssessment.totalMarks,
                    },
                    {
                      label: "Duration",
                      value: `${selectedAssessment.duration} Minutes`,
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="rounded-lg border border-gray-200 p-4"
                    >

                      <p className="text-xs text-gray-500">
                        {item.label}
                      </p>

                      <p className="mt-2 text-lg font-bold text-gray-800">
                        {item.value}
                      </p>

                    </div>

                  ))}

                </div>

              </section>

              {/* ================= SCHEDULE INFORMATION ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiClock
                    size={17}
                    className="text-[#AD4719]"
                  />

                  Schedule Information

                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                  {[
                    {
                      label: "Scheduled Date",
                      value: formatDate(
                        selectedAssessment.scheduledDate
                      ),
                    },
                    {
                      label: "Start Time",
                      value: formatTime(
                        selectedAssessment.startTime
                      ),
                    },
                    {
                      label: "End Time",
                      value: formatTime(
                        selectedAssessment.endTime
                      ),
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="rounded-lg border border-gray-200 p-4"
                    >

                      <p className="text-xs text-gray-500">
                        {item.label}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-gray-800">
                        {item.value}
                      </p>

                    </div>

                  ))}

                </div>

              </section>

              {/* ================= STUDENT PARTICIPATION ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiUsers
                    size={17}
                    className="text-[#AD4719]"
                  />

                  Student Participation

                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                  {[
                    {
                      label: "Assigned Students",
                      value: selectedAssessment.assignedStudents,
                      color: "text-[#AD4719]",
                    },
                    {
                      label: "Submitted",
                      value: selectedAssessment.submittedStudents,
                      color: "text-green-600",
                    },
                    {
                      label: "Not Submitted",
                      value:
                        selectedAssessment.assignedStudents -
                        selectedAssessment.submittedStudents,
                      color: "text-red-500",
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="rounded-lg border border-gray-200 p-4"
                    >

                      <p className="text-xs text-gray-500">
                        {item.label}
                      </p>

                      <p className={`mt-2 text-2xl font-bold ${item.color}`}>
                        {item.value}
                      </p>

                    </div>

                  ))}

                </div>

                {/* Participation Progress */}

                <div className="mt-4 rounded-lg border border-gray-200 p-4">

                  <div className="mb-3 flex justify-between text-sm">

                    <span className="text-gray-600">
                      Participation Rate
                    </span>

                    <span className="font-bold text-[#AD4719]">
                      {getParticipation(selectedAssessment)}%
                    </span>

                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">

                    <div
                      className="h-full rounded-full bg-[#AD4719]"
                      style={{
                        width: `${getParticipation(selectedAssessment)}%`,
                      }}
                    />

                  </div>

                </div>

              </section>

              {/* ================= RESULT STATUS ================= */}

              <div
                className="
                  flex flex-wrap items-center justify-between
                  gap-3 rounded-xl border border-gray-200 p-4
                "
              >

                <div>

                  <h3 className="text-sm font-semibold text-gray-800">
                    Result Publication Status
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Results are managed by the respective faculty.
                  </p>

                </div>

                <span
                  className={`
                    rounded-full px-4 py-2
                    text-xs font-semibold

                    ${
                      selectedAssessment.resultStatus === "Published"
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-700"
                    }
                  `}
                >
                  {selectedAssessment.resultStatus}
                </span>

              </div>

              {/* ================= MODAL FOOTER ================= */}

              <div className="flex justify-end border-t border-gray-100 pt-5">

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

export default ViewAssessments;