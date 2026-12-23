
import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiUsers,
  FiUserCheck,
  FiClipboard,
  FiSearch,
  FiPlus,
  FiEye,
  FiTrash2,
  FiX,
  FiChevronRight,
  FiCheckCircle,
  FiAlertTriangle,
  FiClock,
  FiCode,
  FiInfo,
} from "react-icons/fi";

// ================= READY ASSESSMENTS =================

const readyAssessments = [
  {
    id: "ASM006",
    title: "Python Data Structures",
    language: "Python",
    difficulty: "Medium",
    duration: 60,
    totalQuestions: 3,
    totalMarks: 50,
    status: "Ready",
  },
];

// ================= DUMMY STUDENTS =================

const initialStudents = [
  {
    id: 1,
    fullName: "Rahul Kumar",
    rollNumber: "26CSE001",
    email: "rahul@example.com",
    department: "CSE",
    year: "1",
    section: "A",
    approvalStatus: "Approved",
    accountStatus: "Active",
  },
  {
    id: 2,
    fullName: "Sneha Reddy",
    rollNumber: "26CSE002",
    email: "sneha@example.com",
    department: "CSE",
    year: "1",
    section: "B",
    approvalStatus: "Approved",
    accountStatus: "Active",
  },
  {
    id: 3,
    fullName: "Arjun Sharma",
    rollNumber: "24ECE003",
    email: "arjun@example.com",
    department: "ECE",
    year: "3",
    section: "A",
    approvalStatus: "Approved",
    accountStatus: "Inactive",
  },
  {
    id: 7,
    fullName: "Kiran Reddy",
    rollNumber: "26CSE007",
    email: "kiran@example.com",
    department: "CSE",
    year: "1",
    section: "A",
    approvalStatus: "Approved",
    accountStatus: "Active",
  },
  {
    id: 8,
    fullName: "Anjali Sharma",
    rollNumber: "26CSE008",
    email: "anjali@example.com",
    department: "CSE",
    year: "1",
    section: "A",
    approvalStatus: "Approved",
    accountStatus: "Active",
  },
  {
    id: 9,
    fullName: "Vijay Kumar",
    rollNumber: "26CSE009",
    email: "vijay@example.com",
    department: "CSE",
    year: "1",
    section: "B",
    approvalStatus: "Approved",
    accountStatus: "Active",
  },
  {
    id: 10,
    fullName: "Divya Reddy",
    rollNumber: "25CSE010",
    email: "divya@example.com",
    department: "CSE",
    year: "2",
    section: "A",
    approvalStatus: "Approved",
    accountStatus: "Active",
  },
  {
    id: 11,
    fullName: "Manoj Kumar",
    rollNumber: "24ECE011",
    email: "manoj@example.com",
    department: "ECE",
    year: "3",
    section: "A",
    approvalStatus: "Approved",
    accountStatus: "Active",
  },
];

// ================= DUMMY ASSIGNMENTS =================

const initialAssignments = [
  {
    id: "ASG001",
    assessmentId: "ASM006",
    studentId: 1,
    assignedAt: "01/12/2026",
    assignedBy: "Ramesh Kumar",
    status: "Assigned",
  },
  {
    id: "ASG002",
    assessmentId: "ASM006",
    studentId: 7,
    assignedAt: "01/12/2026",
    assignedBy: "Ramesh Kumar",
    status: "Assigned",
  },
];

// ================= ELIGIBLE STUDENTS =================

const eligibleStudents = initialStudents.filter(
  (student) =>
    student.approvalStatus === "Approved" &&
    student.accountStatus === "Active"
);

// ================= MAIN COMPONENT =================

const AssignStudents = () => {

  // ================= STATES =================

  const [assignments, setAssignments] =
    useState(initialAssignments);

  const [search, setSearch] = useState("");

  const [assessmentFilter, setAssessmentFilter] =
    useState("All");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [yearFilter, setYearFilter] =
    useState("All");

  const [sectionFilter, setSectionFilter] =
    useState("All");

  const [showAssignModal, setShowAssignModal] =
    useState(false);

  const [assessmentId, setAssessmentId] =
    useState("");

  const [studentSearch, setStudentSearch] =
    useState("");

  const [studentDepartment, setStudentDepartment] =
    useState("All");

  const [studentYear, setStudentYear] =
    useState("All");

  const [studentSection, setStudentSection] =
    useState("All");

  const [selectedStudentIds, setSelectedStudentIds] =
    useState([]);

  const [selectedAssignment, setSelectedAssignment] =
    useState(null);

  const [removeAssignment, setRemoveAssignment] =
    useState(null);

  // ================= COMMON STYLES =================

  const inputStyle = `
    w-full rounded-lg border border-gray-200
    bg-white px-4 py-3 text-sm text-gray-800
    outline-none placeholder:text-gray-400
    focus:border-[#AD4719]
    focus:ring-2 focus:ring-[#AD4719]/10
    transition-all duration-200
  `;

  const selectStyle = `
    cursor-pointer rounded-lg border border-gray-200
    bg-white px-3 py-3 text-sm text-gray-600
    outline-none focus:border-[#AD4719]
  `;

  const labelStyle = `
    mb-2 block text-sm font-medium text-gray-700
  `;

  const primaryButton = `
    flex cursor-pointer items-center justify-center
    gap-2 rounded-lg bg-[#AD4719]
    px-5 py-3 text-sm font-semibold text-white
    transition-all hover:bg-[#913A15]
  `;

  const secondaryButton = `
    flex cursor-pointer items-center justify-center
    gap-2 rounded-lg border border-gray-200
    bg-white px-4 py-2.5 text-sm font-medium
    text-gray-600 transition-all hover:bg-gray-50
  `;

  const actionButton = `
    flex h-9 w-9 cursor-pointer items-center
    justify-center rounded-lg border border-gray-200
    transition-all duration-200
  `;

  const modalOverlay = `
    fixed inset-0 z-[9999] flex items-center
    justify-center bg-black/20
    backdrop-blur-[2px] p-4
  `;

  // ================= HELPER FUNCTIONS =================

  const getStudent = (studentId) =>
    initialStudents.find(
      (student) => student.id === studentId
    );

  const getAssessment = (id) =>
    readyAssessments.find(
      (assessment) => assessment.id === id
    );

  const uniqueValues = (items, key) =>
    [...new Set(items.map((item) => item[key]))].sort();

  const departments =
    uniqueValues(eligibleStudents, "department");

  const selectedAssessment =
    getAssessment(assessmentId);

  const assignedStudentIds = new Set(
    assignments
      .filter(
        (item) => item.assessmentId === assessmentId
      )
      .map((item) => item.studentId)
  );

  // ================= DEPENDENT FILTER OPTIONS =================

  const modalYearOptions = uniqueValues(
    eligibleStudents.filter(
      (student) =>
        studentDepartment === "All" ||
        student.department === studentDepartment
    ),
    "year"
  );

  const modalSectionOptions = uniqueValues(
    eligibleStudents.filter(
      (student) =>
        (
          studentDepartment === "All" ||
          student.department === studentDepartment
        ) &&
        (
          studentYear === "All" ||
          student.year === studentYear
        )
    ),
    "section"
  );

  const tableYearOptions = uniqueValues(
    eligibleStudents.filter(
      (student) =>
        departmentFilter === "All" ||
        student.department === departmentFilter
    ),
    "year"
  );

  const tableSectionOptions = uniqueValues(
    eligibleStudents.filter(
      (student) =>
        (
          departmentFilter === "All" ||
          student.department === departmentFilter
        ) &&
        (
          yearFilter === "All" ||
          student.year === yearFilter
        )
    ),
    "section"
  );

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Ready Assessments",
      value: readyAssessments.length,
      icon: FiClipboard,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Eligible Students",
      value: eligibleStudents.length,
      icon: FiUsers,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Assigned Students",
      value: new Set(
        assignments.map((item) => item.studentId)
      ).size,
      icon: FiUserCheck,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Total Assignments",
      value: assignments.length,
      icon: FiCheckCircle,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
  ];

  // ================= OPEN ASSIGN MODAL =================

  const openAssignModal = () => {

    setAssessmentId("");

    setStudentSearch("");

    setStudentDepartment("All");

    setStudentYear("All");

    setStudentSection("All");

    setSelectedStudentIds([]);

    setShowAssignModal(true);
  };

  // ================= CLOSE ASSIGN MODAL =================

  const closeAssignModal = () => {

    setShowAssignModal(false);

    setAssessmentId("");

    setStudentSearch("");

    setStudentDepartment("All");

    setStudentYear("All");

    setStudentSection("All");

    setSelectedStudentIds([]);
  };

  // ================= CHANGE ASSESSMENT =================

  const handleAssessmentChange = (e) => {

    setAssessmentId(e.target.value);

    setSelectedStudentIds([]);

    setStudentSearch("");

    setStudentDepartment("All");

    setStudentYear("All");

    setStudentSection("All");
  };

  // ================= FILTER STUDENTS =================

  const filteredStudents = eligibleStudents.filter(
    (student) => {

      const searchValue =
        studentSearch.trim().toLowerCase();

      const matchesSearch =
        student.fullName.toLowerCase().includes(searchValue) ||
        student.rollNumber.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue);

      const matchesDepartment =
        studentDepartment === "All" ||
        student.department === studentDepartment;

      const matchesYear =
        studentYear === "All" ||
        student.year === studentYear;

      const matchesSection =
        studentSection === "All" ||
        student.section === studentSection;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesYear &&
        matchesSection
      );
    }
  );

  const selectableStudents =
    filteredStudents.filter(
      (student) =>
        !assignedStudentIds.has(student.id)
    );

  const allVisibleSelected =
    selectableStudents.length > 0 &&
    selectableStudents.every(
      (student) =>
        selectedStudentIds.includes(student.id)
    );

  // ================= SELECT STUDENT =================

  const toggleStudent = (studentId) => {

    if (!assessmentId) {

      toast.warning("Select an assessment first.");

      return;
    }

    if (assignedStudentIds.has(studentId)) {

      toast.info(
        "This student is already assigned to the assessment."
      );

      return;
    }

    setSelectedStudentIds((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  // ================= SELECT ALL VISIBLE STUDENTS =================

  const toggleSelectAll = () => {

    if (selectableStudents.length === 0) {

      toast.info(
        "No unassigned students available in the selected filters."
      );

      return;
    }

    const visibleIds = selectableStudents.map(
      (student) => student.id
    );

    setSelectedStudentIds((prev) => {

      if (allVisibleSelected) {

        return prev.filter(
          (id) => !visibleIds.includes(id)
        );
      }

      return [...new Set([...prev, ...visibleIds])];
    });
  };

  // ================= ASSIGN ENTIRE SECTION =================

  const selectEntireSection = () => {

    if (
      studentDepartment === "All" ||
      studentYear === "All" ||
      studentSection === "All"
    ) {

      toast.warning(
        "Select a department, year and section first."
      );

      return;
    }

    const sectionStudentIds = eligibleStudents
      .filter(
        (student) =>
          student.department === studentDepartment &&
          student.year === studentYear &&
          student.section === studentSection &&
          !assignedStudentIds.has(student.id)
      )
      .map((student) => student.id);

    if (sectionStudentIds.length === 0) {

      toast.info(
        "All eligible students in this section are already assigned, or no eligible students exist."
      );

      return;
    }

    setSelectedStudentIds((prev) => [
      ...new Set([...prev, ...sectionStudentIds]),
    ]);

    toast.info(
      `${sectionStudentIds.length} eligible section students selected.`
    );
  };

  // ================= ASSIGN STUDENTS =================

  const handleAssignStudents = () => {

    if (!selectedAssessment) {

      toast.error("Please select an assessment.");

      return;
    }

    if (selectedStudentIds.length === 0) {

      toast.error("Please select at least one student.");

      return;
    }

    const validStudentIds = [
      ...new Set(selectedStudentIds),
    ].filter(
      (studentId) =>
        eligibleStudents.some(
          (student) => student.id === studentId
        ) &&
        !assignedStudentIds.has(studentId)
    );

    if (validStudentIds.length === 0) {

      toast.warning(
        "No eligible unassigned students selected."
      );

      return;
    }

    const assignedAt =
      new Date().toLocaleDateString("en-GB");

    const newAssignments = validStudentIds.map(
      (studentId) => ({
        id: `ASG-${crypto.randomUUID()}`,
        assessmentId,
        studentId,
        assignedAt,
        assignedBy: "Ramesh Kumar",
        status: "Assigned",
      })
    );

    setAssignments((prev) => [
      ...prev,
      ...newAssignments.filter(
        (newItem) =>
          !prev.some(
            (existingItem) =>
              existingItem.assessmentId === newItem.assessmentId &&
              existingItem.studentId === newItem.studentId
          )
      ),
    ]);

    toast.success(
      `Assessment assigned to ${validStudentIds.length} student(s) successfully.`
    );

    closeAssignModal();
  };

  // ================= REMOVE ASSIGNMENT =================

  const confirmRemoveAssignment = () => {

    if (!removeAssignment) return;

    setAssignments((prev) =>
      prev.filter(
        (item) => item.id !== removeAssignment.id
      )
    );

    toast.success(
      "Student assessment assignment removed successfully."
    );

    setRemoveAssignment(null);
  };

  // ================= PREPARE ASSIGNMENT TABLE =================

  const assignmentRows = assignments.map((item) => ({
    ...item,
    student: getStudent(item.studentId),
    assessment: getAssessment(item.assessmentId),
  }));

  // ================= FILTER ASSIGNMENTS =================

  const filteredAssignments = assignmentRows.filter(
    (item) => {

      if (!item.student || !item.assessment) {
        return false;
      }

      const searchValue =
        search.trim().toLowerCase();

      const matchesSearch =
        item.student.fullName.toLowerCase().includes(searchValue) ||
        item.student.rollNumber.toLowerCase().includes(searchValue) ||
        item.assessment.title.toLowerCase().includes(searchValue);

      const matchesAssessment =
        assessmentFilter === "All" ||
        item.assessmentId === assessmentFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        item.student.department === departmentFilter;

      const matchesYear =
        yearFilter === "All" ||
        item.student.year === yearFilter;

      const matchesSection =
        sectionFilter === "All" ||
        item.student.section === sectionFilter;

      return (
        matchesSearch &&
        matchesAssessment &&
        matchesDepartment &&
        matchesYear &&
        matchesSection
      );
    }
  );

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");

    setAssessmentFilter("All");

    setDepartmentFilter("All");

    setYearFilter("All");

    setSectionFilter("All");
  };

  // ================= PAGE UI =================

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

        <span>Faculty</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Assign Students
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Assign Students
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Assign coding assessments to individual students or entire sections.
          </p>

        </div>

        <button
          type="button"
          onClick={openAssignModal}
          className={primaryButton}
        >

          <FiPlus size={18} />

          Assign Assessment

        </button>

      </div>

      {/* ================= STATISTICS ================= */}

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

                  <p className="text-sm text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`
                    flex h-12 w-12 shrink-0 items-center
                    justify-center rounded-xl
                    ${item.background} ${item.color}
                  `}
                >
                  <Icon size={23} />
                </div>

              </div>

            </div>

          );

        })}

      </div>

      {/* ================= ASSIGNMENT GUIDELINES ================= */}

      <div
        className="
          mb-7 flex items-start gap-3 rounded-xl
          border border-[#EACDBB] bg-[#FFF8F3] p-4
        "
      >

        <FiInfo
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#AD4719]">
            Student Assignment Guidelines
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Only approved students with active accounts can be
            assigned to ready assessments. Students cannot be
            assigned to the same assessment more than once.
            Configure assessment dates and timings in the
            Schedule Assessment module after assigning students.
          </p>

        </div>

      </div>

      {/* ================= ASSESSMENT OVERVIEW ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <h2 className="text-lg font-semibold text-gray-800">
          Assessment Assignment Overview
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          View student allocation for available assessments.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">

          {readyAssessments.map((assessment) => {

            const assignedCount = assignments.filter(
              (item) =>
                item.assessmentId === assessment.id
            ).length;

            const coverage =
              eligibleStudents.length > 0
                ? Math.round(
                    (assignedCount / eligibleStudents.length) * 100
                  )
                : 0;

            return (

              <div
                key={assessment.id}
                className="
                  rounded-xl border border-gray-200
                  p-5 transition-all hover:border-[#EACDBB]
                "
              >

                <div className="flex items-start justify-between gap-3">

                  <div className="flex items-center gap-3">

                    <div
                      className="
                        flex h-11 w-11 shrink-0 items-center
                        justify-center rounded-xl
                        bg-[#FFF3EB] text-[#AD4719]
                      "
                    >
                      <FiClipboard size={21} />
                    </div>

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        {assessment.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {assessment.id} · {assessment.language}
                      </p>

                    </div>

                  </div>

                  <span
                    className="
                      rounded-full bg-green-50 px-3 py-1
                      text-[11px] font-medium text-green-700
                    "
                  >
                    Ready
                  </span>

                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-xs text-gray-500">

                  <span className="flex items-center gap-1.5">

                    <FiUsers size={15} />

                    {assignedCount} Assigned

                  </span>

                  <span className="flex items-center gap-1.5">

                    <FiClock size={15} />

                    {assessment.duration} Minutes

                  </span>

                  <span className="flex items-center gap-1.5">

                    <FiCode size={15} />

                    {assessment.totalQuestions} Questions

                  </span>

                </div>

                <div className="mt-5">

                  <div className="mb-2 flex justify-between text-xs">

                    <span className="text-gray-500">
                      Overall eligible student coverage
                    </span>

                    <span className="font-semibold text-[#AD4719]">
                      {coverage}%
                    </span>

                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#F1DFD3]">

                    <div
                      className="
                        h-full rounded-full bg-[#AD4719]
                        transition-all duration-300
                      "
                      style={{ width: `${coverage}%` }}
                    />

                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => {
                    openAssignModal();
                    setAssessmentId(assessment.id);
                  }}
                  className="
                    mt-5 flex cursor-pointer items-center gap-2
                    text-xs font-semibold text-[#AD4719]
                    hover:underline
                  "
                >

                  <FiPlus size={15} />

                  Assign More Students

                </button>

              </div>

            );

          })}

        </div>

      </section>

      {/* ================= ASSIGNMENTS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Assigned Students
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View and manage existing student assessment assignments.
          </p>

          {/* ================= SEARCH ================= */}

          <div className="relative mt-5">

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
              placeholder="Search student name, roll number or assessment..."
              aria-label="Search assignments"
              className={`${inputStyle} pl-10`}
            />

          </div>

          {/* ================= FILTERS ================= */}

          <div className="mt-3 flex flex-wrap items-center gap-3">

            <select
              value={assessmentFilter}
              onChange={(e) =>
                setAssessmentFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by assessment"
            >

              <option value="All">All Assessments</option>

              {readyAssessments.map((item) => (

                <option key={item.id} value={item.id}>
                  {item.title}
                </option>

              ))}

            </select>

            <select
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value);
                setYearFilter("All");
                setSectionFilter("All");
              }}
              className={selectStyle}
              aria-label="Filter by department"
            >

              <option value="All">All Departments</option>

              {departments.map((department) => (

                <option key={department} value={department}>
                  {department}
                </option>

              ))}

            </select>

            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setSectionFilter("All");
              }}
              className={selectStyle}
              aria-label="Filter by year"
            >

              <option value="All">All Years</option>

              {tableYearOptions.map((year) => (

                <option key={year} value={year}>
                  Year {year}
                </option>

              ))}

            </select>

            <select
              value={sectionFilter}
              onChange={(e) =>
                setSectionFilter(e.target.value)
              }
              className={selectStyle}
              aria-label="Filter by section"
            >

              <option value="All">All Sections</option>

              {tableSectionOptions.map((section) => (

                <option key={section} value={section}>
                  Section {section}
                </option>

              ))}

            </select>

            <button
              type="button"
              onClick={clearFilters}
              className={secondaryButton}
            >
              Clear Filters
            </button>

          </div>

        </div>

        {/* ================= TABLE CONTENT ================= */}

        <div className="overflow-x-auto codedex-sidebar-scroll">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Student",
                  "Assessment",
                  "Department",
                  "Year & Section",
                  "Assigned Date",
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

              {filteredAssignments.length > 0 ? (

                filteredAssignments.map((item, index) => (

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

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-xl bg-[#FFF3EB]
                            text-sm font-bold text-[#AD4719]
                          "
                        >
                          {item.student.fullName.charAt(0)}
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.student.fullName}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {item.student.rollNumber}
                          </p>

                        </div>

                      </div>

                    </td>

                    <td className="px-5 py-4">

                      <p className="font-medium text-gray-800">
                        {item.assessment.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.assessmentId} · {item.assessment.language}
                      </p>

                    </td>

                    <td className="px-5 py-4">

                      <span
                        className="
                          rounded-md border border-[#EACDBB]
                          bg-[#FFF3EB] px-3 py-1.5
                          text-xs font-medium text-[#AD4719]
                        "
                      >
                        {item.student.department}
                      </span>

                    </td>

                    <td className="px-5 py-4 text-gray-600">

                      Year {item.student.year} - {item.student.section}

                    </td>

                    <td className="px-5 py-4 text-xs text-gray-600">
                      {item.assignedAt}
                    </td>

                    <td className="px-5 py-4">

                      <span
                        className="
                          inline-flex items-center gap-1.5
                          rounded-full bg-green-50 px-3 py-1.5
                          text-xs font-medium text-green-700
                        "
                      >

                        <FiCheckCircle size={13} />

                        {item.status}

                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedAssignment(item)
                          }
                          title="View Assignment"
                          aria-label={`View assignment for ${item.student.fullName}`}
                          className={`
                            ${actionButton}
                            text-blue-600 hover:border-blue-200
                            hover:bg-blue-50
                          `}
                        >
                          <FiEye size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setRemoveAssignment(item)
                          }
                          title="Remove Assignment"
                          aria-label={`Remove assignment for ${item.student.fullName}`}
                          className={`
                            ${actionButton}
                            text-red-500 hover:border-red-200
                            hover:bg-red-50
                          `}
                        >
                          <FiTrash2 size={16} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan={8} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16 items-center
                          justify-center rounded-2xl
                          bg-[#FFF3EB] text-[#AD4719]
                        "
                      >
                        <FiUsers size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Assignments Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Assign students to an assessment or change your filters.
                      </p>

                      <button
                        type="button"
                        onClick={
                          assignments.length === 0
                            ? openAssignModal
                            : clearFilters
                        }
                        className="
                          mt-4 cursor-pointer text-sm
                          font-semibold text-[#AD4719]
                          hover:underline
                        "
                      >
                        {assignments.length === 0
                          ? "Assign Assessment"
                          : "Clear Filters"}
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

            Showing {filteredAssignments.length} of{" "}
            {assignments.length} student assignments

          </p>

        </div>

      </section>

      {/* ================= ASSIGN STUDENTS MODAL ================= */}

      {showAssignModal && (

        <div
          className={modalOverlay}
          onClick={closeAssignModal}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="assign-students-title"
            className="
              w-full max-w-[1050px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="assign-students-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Assign Assessment to Students
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Select an assessment and eligible students.
                </p>

              </div>

              <button
                type="button"
                onClick={closeAssignModal}
                aria-label="Close assignment modal"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>

            </div>

            {/* ================= MODAL BODY ================= */}

            <div className="space-y-6 p-6">

              {/* ================= SELECT ASSESSMENT ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  1. Select Assessment
                </h3>

                <label htmlFor="assessmentId" className={labelStyle}>
                  Assessment
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <select
                  id="assessmentId"
                  value={assessmentId}
                  onChange={handleAssessmentChange}
                  className={`${inputStyle} cursor-pointer`}
                >

                  <option value="">
                    Select Ready Assessment
                  </option>

                  {readyAssessments.map((item) => (

                    <option key={item.id} value={item.id}>
                      {item.title} - {item.language}
                    </option>

                  ))}

                </select>

                {/* Assessment Information */}

                {selectedAssessment && (

                  <div
                    className="
                      mt-4 grid grid-cols-2 gap-4
                      rounded-xl border border-[#EACDBB]
                      bg-[#FFF8F3] p-4 sm:grid-cols-4
                    "
                  >

                    {[
                      {
                        label: "Language",
                        value: selectedAssessment.language,
                      },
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
                        value: `${selectedAssessment.duration} Min`,
                      },
                    ].map((detail) => (

                      <div key={detail.label}>

                        <p className="text-xs text-gray-500">
                          {detail.label}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-[#AD4719]">
                          {detail.value}
                        </p>

                      </div>

                    ))}

                  </div>

                )}

              </section>

              {/* ================= STUDENT SELECTION ================= */}

              <section className="border-t border-gray-100 pt-6">

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  2. Select Students
                </h3>

                {!assessmentId ? (

                  <div
                    className="
                      rounded-xl border border-dashed
                      border-gray-300 bg-gray-50
                      px-5 py-12 text-center
                    "
                  >

                    <FiUsers
                      size={30}
                      className="mx-auto mb-3 text-gray-400"
                    />

                    <p className="text-sm text-gray-600">
                      Select an assessment to view eligible students.
                    </p>

                  </div>

                ) : (

                  <div className="overflow-hidden rounded-xl border border-gray-200">

                    {/* ================= STUDENT SEARCH ================= */}

                    <div className="space-y-3 border-b border-gray-100 p-4">

                      <div className="relative">

                        <FiSearch
                          size={17}
                          className="
                            absolute left-3 top-1/2
                            -translate-y-1/2 text-gray-400
                          "
                        />

                        <input
                          type="text"
                          value={studentSearch}
                          onChange={(e) =>
                            setStudentSearch(e.target.value)
                          }
                          placeholder="Search student name or roll number..."
                          aria-label="Search eligible students"
                          className={`${inputStyle} pl-10`}
                        />

                      </div>

                      {/* ================= ACADEMIC FILTERS ================= */}

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                        <div>

                          <label className={labelStyle}>
                            Department
                          </label>

                          <select
                            value={studentDepartment}
                            onChange={(e) => {

                              setStudentDepartment(e.target.value);

                              setStudentYear("All");

                              setStudentSection("All");

                            }}
                            className={`${inputStyle} cursor-pointer`}
                            aria-label="Student department"
                          >

                            <option value="All">
                              All Departments
                            </option>

                            {departments.map((department) => (

                              <option
                                key={department}
                                value={department}
                              >
                                {department}
                              </option>

                            ))}

                          </select>

                        </div>

                        <div>

                          <label className={labelStyle}>
                            Academic Year
                          </label>

                          <select
                            value={studentYear}
                            onChange={(e) => {

                              setStudentYear(e.target.value);

                              setStudentSection("All");

                            }}
                            className={`${inputStyle} cursor-pointer`}
                            aria-label="Student academic year"
                          >

                            <option value="All">All Years</option>

                            {modalYearOptions.map((year) => (

                              <option key={year} value={year}>
                                Year {year}
                              </option>

                            ))}

                          </select>

                        </div>

                        <div>

                          <label className={labelStyle}>
                            Section
                          </label>

                          <select
                            value={studentSection}
                            onChange={(e) =>
                              setStudentSection(e.target.value)
                            }
                            className={`${inputStyle} cursor-pointer`}
                            aria-label="Student section"
                          >

                            <option value="All">
                              All Sections
                            </option>

                            {modalSectionOptions.map((section) => (

                              <option key={section} value={section}>
                                Section {section}
                              </option>

                            ))}

                          </select>

                        </div>

                      </div>

                    </div>

                    {/* ================= SELECTION CONTROLS ================= */}

                    <div
                      className="
                        flex flex-wrap items-center
                        justify-between gap-3
                        bg-[#FFF8F3] px-4 py-3
                      "
                    >

                      <label className="flex cursor-pointer items-center gap-2">

                        <input
                          type="checkbox"
                          checked={allVisibleSelected}
                          disabled={selectableStudents.length === 0}
                          onChange={toggleSelectAll}
                          className="
                            h-4 w-4 cursor-pointer
                            accent-[#AD4719]
                            disabled:cursor-not-allowed
                          "
                        />

                        <span className="text-xs font-semibold text-[#AD4719]">
                          Select All Visible Students
                        </span>

                      </label>

                      <div className="flex flex-wrap items-center gap-4">

                        <button
                          type="button"
                          onClick={selectEntireSection}
                          className="
                            cursor-pointer text-xs font-semibold
                            text-[#AD4719] hover:underline
                          "
                        >
                          Select Entire Section
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedStudentIds([])
                          }
                          className="
                            cursor-pointer text-xs
                            text-gray-500 hover:text-red-600
                          "
                        >
                          Clear Selection
                        </button>

                      </div>

                    </div>

                    {/* ================= STUDENT LIST ================= */}

                    <div className="max-h-[350px] overflow-auto hide-scrollbar">

                      <table className="w-full whitespace-nowrap text-left text-xs">

                        <thead className="sticky top-0 z-10 border-b border-gray-200 bg-white">

                          <tr className="text-gray-500">

                            {[
                              "Select",
                              "Student Name",
                              "Roll Number",
                              "Department",
                              "Year",
                              "Section",
                              "Status",
                            ].map((heading) => (

                              <th
                                key={heading}
                                className="px-4 py-3 font-semibold"
                              >
                                {heading}
                              </th>

                            ))}

                          </tr>

                        </thead>

                        <tbody>

                          {filteredStudents.length > 0 ? (

                            filteredStudents.map((student) => {

                              const alreadyAssigned =
                                assignedStudentIds.has(student.id);

                              const isSelected =
                                selectedStudentIds.includes(student.id);

                              return (

                                <tr
                                  key={student.id}
                                  className={`
                                    border-b border-gray-100
                                    transition-colors
                                    ${isSelected
                                      ? "bg-[#FFF8F3]"
                                      : "bg-white"}
                                  `}
                                >

                                  <td className="px-4 py-4">

                                    <input
                                      type="checkbox"
                                      checked={alreadyAssigned || isSelected}
                                      disabled={alreadyAssigned}
                                      onChange={() =>
                                        toggleStudent(student.id)
                                      }
                                      aria-label={`Select ${student.fullName}`}
                                      className="
                                        h-4 w-4 cursor-pointer
                                        accent-[#AD4719]
                                        disabled:cursor-not-allowed
                                      "
                                    />

                                  </td>

                                  <td className="px-4 py-4">

                                    <p className="font-semibold text-gray-800">
                                      {student.fullName}
                                    </p>

                                    <p className="mt-1 text-[10px] text-gray-400">
                                      {student.email}
                                    </p>

                                  </td>

                                  <td className="px-4 py-4 text-gray-600">
                                    {student.rollNumber}
                                  </td>

                                  <td className="px-4 py-4 text-gray-600">
                                    {student.department}
                                  </td>

                                  <td className="px-4 py-4 text-gray-600">
                                    {student.year}
                                  </td>

                                  <td className="px-4 py-4 text-gray-600">
                                    {student.section}
                                  </td>

                                  <td className="px-4 py-4">

                                    {alreadyAssigned ? (

                                      <span
                                        className="
                                          inline-flex items-center gap-1
                                          rounded-full bg-green-50
                                          px-2.5 py-1 text-[10px]
                                          font-medium text-green-700
                                        "
                                      >

                                        <FiCheckCircle size={12} />

                                        Already Assigned

                                      </span>

                                    ) : (

                                      <span
                                        className="
                                          rounded-full bg-blue-50
                                          px-2.5 py-1 text-[10px]
                                          font-medium text-blue-700
                                        "
                                      >
                                        Available
                                      </span>

                                    )}

                                  </td>

                                </tr>

                              );

                            })

                          ) : (

                            <tr>

                              <td
                                colSpan={7}
                                className="px-4 py-10 text-center text-gray-500"
                              >
                                No eligible students match the selected filters.
                              </td>

                            </tr>

                          )}

                        </tbody>

                      </table>

                    </div>

                    <div className="border-t border-gray-100 px-4 py-3">

                      <p className="text-xs text-gray-500">

                        Showing {filteredStudents.length} students ·{" "}
                        {selectableStudents.length} available for assignment

                      </p>

                    </div>

                  </div>

                )}

              </section>

              {/* ================= ASSIGNMENT SUMMARY ================= */}

              {selectedAssessment && (

                <section
                  className="
                    rounded-xl border border-[#EACDBB]
                    bg-[#FFF8F3] p-5
                  "
                >

                  <div className="mb-4 flex items-center gap-2">

                    <FiUserCheck
                      size={19}
                      className="text-[#AD4719]"
                    />

                    <h3 className="text-sm font-semibold text-[#AD4719]">
                      Assignment Summary
                    </h3>

                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {[
                      {
                        label: "Previously Assigned",
                        value: assignedStudentIds.size,
                      },
                      {
                        label: "Newly Selected",
                        value: selectedStudentIds.length,
                      },
                      {
                        label: "Total After Assignment",
                        value:
                          assignedStudentIds.size +
                          selectedStudentIds.length,
                      },
                    ].map((item) => (

                      <div
                        key={item.label}
                        className="
                          rounded-lg border border-[#F1DFD3]
                          bg-white p-4
                        "
                      >

                        <p className="text-xs text-gray-500">
                          {item.label}
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                          {item.value}
                        </h3>

                      </div>

                    ))}

                  </div>

                  {/* ================= SELECTED STUDENTS ================= */}

                  {selectedStudentIds.length > 0 && (

                    <div className="mt-5">

                      <h4 className="mb-3 text-xs font-semibold text-gray-700">
                        Selected Students
                      </h4>

                      <div className="flex flex-wrap gap-2">

                        {selectedStudentIds.map((id) => {

                          const student = getStudent(id);

                          if (!student) return null;

                          return (

                            <span
                              key={id}
                              className="
                                inline-flex items-center gap-2
                                rounded-lg border border-[#EACDBB]
                                bg-white px-3 py-2
                                text-xs text-[#AD4719]
                              "
                            >

                              {student.fullName}

                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedStudentIds((prev) =>
                                    prev.filter(
                                      (studentId) => studentId !== id
                                    )
                                  )
                                }
                                aria-label={`Remove ${student.fullName} from selection`}
                                className="
                                  cursor-pointer text-gray-400
                                  hover:text-red-500
                                "
                              >
                                <FiX size={14} />
                              </button>

                            </span>

                          );

                        })}

                      </div>

                    </div>

                  )}

                </section>

              )}

              {/* ================= MODAL FOOTER ================= */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeAssignModal}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleAssignStudents}
                  className={primaryButton}
                >

                  <FiUserCheck size={17} />

                  Assign Students
                  {selectedStudentIds.length > 0
                    ? ` (${selectedStudentIds.length})`
                    : ""}

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= VIEW ASSIGNMENT DETAILS MODAL ================= */}

      {selectedAssignment && (

        <div
          className={modalOverlay}
          onClick={() => setSelectedAssignment(null)}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="assignment-details-title"
            className="
              w-full max-w-[750px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="assignment-details-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Assignment Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  View student and assessment information.
                </p>

              </div>

              <button
                type="button"
                onClick={() => setSelectedAssignment(null)}
                aria-label="Close assignment details"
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

              {/* ================= STUDENT INFORMATION ================= */}

              <div
                className="
                  flex items-center gap-4 rounded-xl
                  border border-[#EACDBB] bg-[#FFF8F3] p-5
                "
              >

                <div
                  className="
                    flex h-16 w-16 shrink-0 items-center
                    justify-center rounded-xl
                    bg-[#AD4719] text-2xl font-bold text-white
                  "
                >
                  {selectedAssignment.student.fullName.charAt(0)}
                </div>

                <div>

                  <h3 className="text-lg font-bold text-gray-800">
                    {selectedAssignment.student.fullName}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedAssignment.student.rollNumber}
                  </p>

                  <p className="mt-1 break-all text-xs text-gray-500">
                    {selectedAssignment.student.email}
                  </p>

                </div>

              </div>

              {/* ================= ACADEMIC DETAILS ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Academic Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                  {[
                    {
                      label: "Department",
                      value: selectedAssignment.student.department,
                    },
                    {
                      label: "Academic Year",
                      value: `Year ${selectedAssignment.student.year}`,
                    },
                    {
                      label: "Section",
                      value: selectedAssignment.student.section,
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

              {/* ================= ASSESSMENT DETAILS ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Assessment Information
                </h3>

                <div className="rounded-xl border border-gray-200 p-5">

                  <h3 className="font-semibold text-gray-800">
                    {selectedAssignment.assessment.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {selectedAssignment.assessment.id}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3">

                    {[
                      {
                        label: "Language",
                        value: selectedAssignment.assessment.language,
                      },
                      {
                        label: "Difficulty",
                        value: selectedAssignment.assessment.difficulty,
                      },
                      {
                        label: "Duration",
                        value: `${selectedAssignment.assessment.duration} Min`,
                      },
                      {
                        label: "Total Questions",
                        value: selectedAssignment.assessment.totalQuestions,
                      },
                      {
                        label: "Total Marks",
                        value: selectedAssignment.assessment.totalMarks,
                      },
                      {
                        label: "Assessment Status",
                        value: selectedAssignment.assessment.status,
                      },
                    ].map((item) => (

                      <div key={item.label}>

                        <p className="text-xs text-gray-500">
                          {item.label}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-gray-800">
                          {item.value}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

              </section>

              {/* ================= ASSIGNMENT INFORMATION ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Assignment Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                  {[
                    {
                      label: "Assigned By",
                      value: selectedAssignment.assignedBy,
                    },
                    {
                      label: "Assigned Date",
                      value: selectedAssignment.assignedAt,
                    },
                    {
                      label: "Assignment Status",
                      value: selectedAssignment.status,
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

              {/* ================= MODAL FOOTER ================= */}

              <div className="flex justify-end border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() =>
                    setSelectedAssignment(null)
                  }
                  className={secondaryButton}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= REMOVE ASSIGNMENT MODAL ================= */}

      {removeAssignment && (

        <div
          className={modalOverlay}
          onClick={() => setRemoveAssignment(null)}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-assignment-title"
            className="
              w-full max-w-[450px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white p-6 shadow-xl
            "
          >

            <div
              className="
                mb-4 flex h-14 w-14 items-center
                justify-center rounded-xl
                bg-red-50 text-red-500
              "
            >

              <FiAlertTriangle size={28} />

            </div>

            <h2
              id="remove-assignment-title"
              className="text-xl font-bold text-gray-800"
            >
              Remove Assignment
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to remove{" "}

              <strong className="text-gray-800">
                {removeAssignment.student.fullName}
              </strong>

              {" "}from the assessment{" "}

              <strong className="text-gray-800">
                {removeAssignment.assessment.title}
              </strong>

              ?

            </p>

            <p className="mt-3 text-xs leading-5 text-gray-500">
              Only the selected assessment assignment will be
              removed. The student account and assessment
              will remain unchanged.
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setRemoveAssignment(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmRemoveAssignment}
                className="
                  cursor-pointer rounded-lg bg-red-600
                  px-5 py-2.5 text-sm font-semibold text-white
                  transition-all hover:bg-red-700
                "
              >
                Remove Assignment
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
};

export default AssignStudents;
