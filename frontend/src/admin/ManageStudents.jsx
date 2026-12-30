import { useSearchParams } from "react-router-dom";
import StudentAccounts from "./StudentAccounts";
import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiClock,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiX,
  FiEye,
  FiChevronRight,
  FiAlertTriangle,
  FiMail,
  FiBookOpen,
} from "react-icons/fi";

// ================= DUMMY DEPARTMENTS =================

const departments = [
  { code: "CSE", name: "Computer Science and Engineering" },
  { code: "ECE", name: "Electronics and Communication" },
  { code: "IT", name: "Information Technology" },
];

// ================= DUMMY ACADEMIC SECTIONS =================

const academicSections = [
  { department: "CSE", year: "1", section: "A" },
  { department: "CSE", year: "1", section: "B" },
  { department: "CSE", year: "2", section: "A" },
  { department: "ECE", year: "3", section: "A" },
  { department: "ECE", year: "4", section: "B" },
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
    registeredAt: "10/11/2026",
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
    registeredAt: "12/11/2026",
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
    registeredAt: "15/11/2026",
  },
  {
    id: 4,
    fullName: "",
    rollNumber: "25CSE004",
    email: "kavya@example.com",
    department: "",
    year: "",
    section: "",
    approvalStatus: "Pending",
    accountStatus: "Inactive",
    registeredAt: "20/11/2026",
  },
  {
    id: 5,
    fullName: "",
    rollNumber: "23ECE005",
    email: "vikram@example.com",
    department: "",
    year: "",
    section: "",
    approvalStatus: "Pending",
    accountStatus: "Inactive",
    registeredAt: "22/11/2026",
  },
  {
    id: 6,
    fullName: "",
    rollNumber: "26IT006",
    email: "anusha@example.com",
    department: "",
    year: "",
    section: "",
    approvalStatus: "Rejected",
    accountStatus: "Inactive",
    registeredAt: "25/11/2026",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  fullName: "",
  rollNumber: "",
  email: "",
  department: "",
  year: "",
  section: "",
};

const yearLabels = {
  1: "1st Year",
  2: "2nd Year",
  3: "3rd Year",
  4: "4th Year",
};

// ================= MAIN COMPONENT =================

const ManageStudents = () => {
  const [params, setParams] = useSearchParams();
  const sampleRoster = params.get("view") !== "accounts";
  const setSampleRoster = sample => setParams(sample ? {} : { view: "accounts" }, { replace: true });

  // ================= STATES =================

  const [students, setStudents] = useState(initialStudents);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [yearFilter, setYearFilter] =
    useState("All");

  const [approvalFilter, setApprovalFilter] =
    useState("All");

  const [accountFilter, setAccountFilter] =
    useState("All");

  const [showFormModal, setShowFormModal] =
    useState(false);

  const [showViewModal, setShowViewModal] =
    useState(false);

  const [showConfirmModal, setShowConfirmModal] =
    useState(false);

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const [formMode, setFormMode] = useState("edit");

  const [confirmAction, setConfirmAction] =
    useState("");

  const [formData, setFormData] =
    useState(initialForm);

  // ================= STATISTICS =================

  const totalStudents = students.length;

  const approvedStudents = students.filter(
    (item) => item.approvalStatus === "Approved"
  ).length;

  const pendingStudents = students.filter(
    (item) => item.approvalStatus === "Pending"
  ).length;

  const rejectedStudents = students.filter(
    (item) => item.approvalStatus === "Rejected"
  ).length;

  const stats = [
    {
      title: "Total Students",
      value: totalStudents,
      icon: FiUsers,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Approved Students",
      value: approvedStudents,
      icon: FiUserCheck,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Pending Approvals",
      value: pendingStudents,
      icon: FiClock,
      background: "bg-amber-50",
      color: "text-amber-600",
    },
    {
      title: "Rejected Students",
      value: rejectedStudents,
      icon: FiUserX,
      background: "bg-red-50",
      color: "text-red-500",
    },
  ];

  // ================= GET STUDENT NAME =================

  const getStudentName = (student) => {
    return student.fullName || student.rollNumber;
  };

  // ================= GET INITIALS =================

  const getInitials = (student) => {
    const name = getStudentName(student);

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
  };

  // ================= HANDLE FORM INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedForm = {
        ...prev,
        [name]:
          name === "rollNumber"
            ? value.toUpperCase()
            : value,
      };

      // Reset year and section when department changes

      if (name === "department") {
        updatedForm.year = "";
        updatedForm.section = "";
      }

      // Reset section when year changes

      if (name === "year") {
        updatedForm.section = "";
      }

      return updatedForm;
    });
  };

  // ================= AVAILABLE YEARS =================

  const availableYears = [
    ...new Set(
      academicSections
        .filter(
          (item) =>
            item.department === formData.department
        )
        .map((item) => item.year)
    ),
  ].sort();

  // ================= AVAILABLE SECTIONS =================

  const availableSections = academicSections.filter(
    (item) =>
      item.department === formData.department &&
      item.year === formData.year
  );

  // ================= OPEN FORM MODAL =================

  const openFormModal = (student, mode) => {
    setSelectedStudent(student);

    setFormMode(mode);

    setFormData({
      fullName: student.fullName,
      rollNumber: student.rollNumber,
      email: student.email,
      department: student.department,
      year: student.year,
      section: student.section,
    });

    setShowFormModal(true);
  };

  // ================= CLOSE FORM MODAL =================

  const closeFormModal = () => {
    setShowFormModal(false);
    setSelectedStudent(null);
    setFormData(initialForm);
  };

  // ================= VIEW STUDENT =================

  const handleView = (student) => {
    setSelectedStudent(student);
    setShowViewModal(true);
  };

  const closeViewModal = () => {
    setShowViewModal(false);
    setSelectedStudent(null);
  };

  // ================= EDIT STUDENT =================

  const handleEdit = (student) => {
    openFormModal(student, "edit");
  };

  // ================= APPROVE STUDENT =================

  const handleApprove = (student) => {
    openFormModal(student, "approve");
  };

  // ================= UPDATE / APPROVE =================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedStudent) return;

    const fullName = formData.fullName.trim();

    const rollNumber = formData.rollNumber
      .trim()
      .toUpperCase();

    const email = formData.email
      .trim()
      .toLowerCase();

    // Required Fields Validation

    if (
      !fullName ||
      !rollNumber ||
      !email ||
      !formData.department ||
      !formData.year ||
      !formData.section
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    // Email Validation

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // Validate Academic Section

    const validSection = academicSections.some(
      (item) =>
        item.department === formData.department &&
        item.year === formData.year &&
        item.section === formData.section
    );

    if (!validSection) {
      toast.error("Please select a valid academic section.");
      return;
    }

    // Duplicate Roll Number Validation

    const duplicateRollNumber = students.some(
      (item) =>
        item.rollNumber.toUpperCase() === rollNumber &&
        item.id !== selectedStudent.id
    );

    if (duplicateRollNumber) {
      toast.warning("Roll number already exists.");
      return;
    }

    // Duplicate Email Validation

    const duplicateEmail = students.some(
      (item) =>
        item.email.toLowerCase() === email &&
        item.id !== selectedStudent.id
    );

    if (duplicateEmail) {
      toast.warning("Email address already exists.");
      return;
    }

    const updatedData = {
      fullName,
      rollNumber,
      email,
      department: formData.department,
      year: formData.year,
      section: formData.section,
    };

    if (formMode === "approve") {

      // Approve Registration

      setStudents((prev) =>
        prev.map((item) =>
          item.id === selectedStudent.id
            ? {
                ...item,
                ...updatedData,
                approvalStatus: "Approved",
                accountStatus: "Active",
              }
            : item
        )
      );

      toast.success("Student approved successfully.");

    } else {

      // Update Student Details

      setStudents((prev) =>
        prev.map((item) =>
          item.id === selectedStudent.id
            ? {
                ...item,
                ...updatedData,
              }
            : item
        )
      );

      toast.success("Student details updated successfully.");
    }

    closeFormModal();
  };

  // ================= ACCOUNT STATUS TOGGLE =================

  const handleToggleStatus = (student) => {

    if (student.approvalStatus !== "Approved") {
      toast.warning("Approve the student account first.");
      return;
    }

    const newStatus =
      student.accountStatus === "Active"
        ? "Inactive"
        : "Active";

    setStudents((prev) =>
      prev.map((item) =>
        item.id === student.id
          ? {
              ...item,
              accountStatus: newStatus,
            }
          : item
      )
    );

    if (newStatus === "Active") {
      toast.success("Student account activated.");
    } else {
      toast.info("Student account deactivated.");
    }
  };

  // ================= OPEN CONFIRMATION =================

  const openConfirmation = (student, action) => {
    setSelectedStudent(student);
    setConfirmAction(action);
    setShowConfirmModal(true);
  };

  const closeConfirmation = () => {
    setShowConfirmModal(false);
    setSelectedStudent(null);
    setConfirmAction("");
  };

  // ================= REJECT / DELETE / RESTORE =================

  const handleConfirm = () => {

    if (!selectedStudent) return;

    if (confirmAction === "reject") {

      setStudents((prev) =>
        prev.map((item) =>
          item.id === selectedStudent.id
            ? {
                ...item,
                approvalStatus: "Rejected",
                accountStatus: "Inactive",
              }
            : item
        )
      );

      toast.success("Student registration rejected.");

    } else if (confirmAction === "delete") {

      setStudents((prev) =>
        prev.filter(
          (item) => item.id !== selectedStudent.id
        )
      );

      toast.success("Student deleted successfully.");

    } else if (confirmAction === "restore") {

      setStudents((prev) =>
        prev.map((item) =>
          item.id === selectedStudent.id
            ? {
                ...item,
                approvalStatus: "Pending",
                accountStatus: "Inactive",
              }
            : item
        )
      );

      toast.success("Registration moved to pending approvals.");
    }

    closeConfirmation();
  };

  // ================= SEARCH AND FILTER =================

  const filteredStudents = students.filter((item) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      item.fullName.toLowerCase().includes(searchValue) ||
      item.rollNumber.toLowerCase().includes(searchValue) ||
      item.email.toLowerCase().includes(searchValue) ||
      item.department.toLowerCase().includes(searchValue);

    const matchesDepartment =
      departmentFilter === "All" ||
      item.department === departmentFilter;

    const matchesYear =
      yearFilter === "All" ||
      item.year === yearFilter;

    const matchesApproval =
      approvalFilter === "All" ||
      item.approvalStatus === approvalFilter;

    const matchesAccount =
      accountFilter === "All" ||
      item.accountStatus === accountFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesYear &&
      matchesApproval &&
      matchesAccount
    );
  });

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setYearFilter("All");
    setApprovalFilter("All");
    setAccountFilter("All");
  };

  // ================= STATUS STYLES =================

  const approvalStyles = {
    Approved: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-red-50 text-red-600",
  };

  const approvalDotStyles = {
    Approved: "bg-green-500",
    Pending: "bg-amber-500",
    Rejected: "bg-red-500",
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

  const labelStyle =
    "mb-2 block text-sm font-medium text-gray-700";

  const filterStyle = `
    cursor-pointer rounded-lg border border-gray-200
    bg-white px-3 py-3 text-sm text-gray-600
    outline-none focus:border-[#AD4719]
  `;

  const primaryButton = `
    cursor-pointer rounded-lg bg-[#AD4719]
    px-5 py-2.5 text-sm font-semibold text-white
    transition-all hover:bg-[#913A15]
  `;

  const cancelButton = `
    cursor-pointer rounded-lg border border-gray-200
    bg-white px-5 py-2.5 text-sm font-medium
    text-gray-600 hover:bg-gray-50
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

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= TOAST NOTIFICATIONS ================= */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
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
          Manage Students
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Manage Students
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage student registrations, approvals and academic details.
          </p>

        </div>

        {sampleRoster && <button
          type="button"
          onClick={() => {
            clearFilters();
            setApprovalFilter("Pending");
          }}
          className="
            flex cursor-pointer items-center gap-2
            rounded-lg bg-[#AD4719] px-5 py-3
            text-sm font-semibold text-white
            transition-all hover:bg-[#913A15]
          "
        >

          <FiClock size={18} />

          Pending Approvals

          <span className="rounded-md bg-white/20 px-2 py-0.5">
            {pendingStudents}
          </span>

        </button>}
      </div>

      <div className="mb-6 inline-flex flex-wrap gap-1 rounded-xl bg-gray-100 p-1" role="group" aria-label="Student list">
        {[false, true].map(sample => (
          <button key={String(sample)} type="button" aria-pressed={sampleRoster === sample}
            onClick={() => setSampleRoster(sample)}
            className={"rounded-lg px-4 py-2 text-sm font-semibold " +
              (sampleRoster === sample ? "bg-white text-[#AD4719] shadow-sm" : "text-gray-600")}>
            {sample ? "Sample roster" : "Student accounts"}
          </button>
        ))}
      </div>

      {!sampleRoster ? <StudentAccounts /> : <>
      <p className="mb-4 text-sm text-gray-500">Sample roster changes stay on this page.</p>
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

                  <p className="text-sm text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`
                    flex h-11 w-11 shrink-0 items-center
                    justify-center rounded-xl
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

      {/* ================= STUDENTS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* ================= TABLE HEADER ================= */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Registered Students
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review and manage student registration requests.
          </p>

          {/* ================= APPROVAL TABS ================= */}

          <div className="mt-5 flex flex-wrap gap-2">

            {[
              { label: "All Students", value: "All" },
              { label: "Approved", value: "Approved" },
              { label: "Pending", value: "Pending" },
              { label: "Rejected", value: "Rejected" },
            ].map((item) => (

              <button
                type="button"
                key={item.value}
                onClick={() =>
                  setApprovalFilter(item.value)
                }
                className={`
                  cursor-pointer rounded-lg border
                  px-4 py-2.5 text-xs font-medium
                  transition-all

                  ${
                    approvalFilter === item.value
                      ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                      : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                  }
                `}
              >
                {item.label}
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
                onChange={(e) =>
                  setSearch(e.target.value)
                }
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
                <option
                  key={item.code}
                  value={item.code}
                >
                  {item.code}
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

            {/* Account Status Filter */}

            <select
              value={accountFilter}
              onChange={(e) =>
                setAccountFilter(e.target.value)
              }
              aria-label="Filter account status"
              className={filterStyle}
            >

              <option value="All">All Accounts</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>

            </select>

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
                  "Roll Number",
                  "Department",
                  "Year & Section",
                  "Approval",
                  "Account",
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

                filteredStudents.map((item, index) => (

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

                    {/* Student Details */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-11 w-11 shrink-0 items-center
                            justify-center rounded-full
                            border border-[#EACDBB]
                            bg-[#FFF3EB] text-sm font-bold
                            text-[#AD4719]
                          "
                        >
                          {getInitials(item)}
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.fullName || "New Registration"}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-500">
                            {item.email}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Roll Number */}

                    <td className="px-5 py-4 text-xs font-medium text-gray-600">
                      {item.rollNumber}
                    </td>

                    {/* Department */}

                    <td className="px-5 py-4">

                      {item.department ? (

                        <span
                          className="
                            rounded-md border border-[#EACDBB]
                            bg-[#FFF3EB] px-3 py-1.5
                            text-xs font-semibold text-[#AD4719]
                          "
                        >
                          {item.department}
                        </span>

                      ) : (

                        <span className="text-xs text-gray-400">
                          Not Assigned
                        </span>

                      )}

                    </td>

                    {/* Year and Section */}

                    <td className="px-5 py-4">

                      {item.year && item.section ? (

                        <div>

                          <p className="text-xs font-medium text-gray-700">
                            {yearLabels[item.year]}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-500">
                            Section {item.section}
                          </p>

                        </div>

                      ) : (

                        <span className="text-xs text-gray-400">
                          Not Assigned
                        </span>

                      )}

                    </td>

                    {/* Approval Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          inline-flex items-center gap-2
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${approvalStyles[item.approvalStatus]}
                        `}
                      >

                        <span
                          className={`
                            h-2 w-2 rounded-full
                            ${approvalDotStyles[item.approvalStatus]}
                          `}
                        />

                        {item.approvalStatus}

                      </span>

                    </td>

                    {/* Account Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium

                          ${
                            item.accountStatus === "Active"
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }
                        `}
                      >
                        {item.accountStatus}
                      </span>

                    </td>

                    {/* ================= ACTION BUTTONS ================= */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        {/* View Student */}

                        <button
                          type="button"
                          onClick={() => handleView(item)}
                          title="View Student"
                          aria-label="View student"
                          className={`
                            ${actionButton}
                            text-gray-500
                            hover:border-blue-200
                            hover:bg-blue-50
                            hover:text-blue-600
                          `}
                        >
                          <FiEye size={16} />
                        </button>

                        {/* Pending Registration Actions */}

                        {item.approvalStatus === "Pending" && (

                          <>

                            {/* Approve */}

                            <button
                              type="button"
                              onClick={() =>
                                handleApprove(item)
                              }
                              title="Approve Student"
                              aria-label="Approve student"
                              className={`
                                ${actionButton}
                                text-green-600
                                hover:border-green-200
                                hover:bg-green-50
                              `}
                            >
                              <FiCheck size={18} />
                            </button>

                            {/* Reject */}

                            <button
                              type="button"
                              onClick={() =>
                                openConfirmation(item, "reject")
                              }
                              title="Reject Student"
                              aria-label="Reject student"
                              className={`
                                ${actionButton}
                                text-red-500
                                hover:border-red-200
                                hover:bg-red-50
                              `}
                            >
                              <FiX size={18} />
                            </button>

                          </>

                        )}

                        {/* Approved Student Actions */}

                        {item.approvalStatus === "Approved" && (

                          <>

                            {/* Activate / Deactivate */}

                            <button
                              type="button"
                              role="switch"
                              aria-checked={
                                item.accountStatus === "Active"
                              }
                              aria-label="Change account status"
                              onClick={() =>
                                handleToggleStatus(item)
                              }
                              title={
                                item.accountStatus === "Active"
                                  ? "Deactivate Student"
                                  : "Activate Student"
                              }
                              className={`
                                relative h-6 w-11 cursor-pointer
                                rounded-full transition-colors

                                ${
                                  item.accountStatus === "Active"
                                    ? "bg-green-500"
                                    : "bg-gray-300"
                                }
                              `}
                            >

                              <span
                                className={`
                                  absolute left-0.5 top-0.5
                                  h-5 w-5 rounded-full bg-white
                                  shadow-sm transition-transform

                                  ${
                                    item.accountStatus === "Active"
                                      ? "translate-x-5"
                                      : "translate-x-0"
                                  }
                                `}
                              />

                            </button>

                            {/* Edit Student */}

                            <button
                              type="button"
                              onClick={() =>
                                handleEdit(item)
                              }
                              title="Edit Student"
                              aria-label="Edit student"
                              className={`
                                ${actionButton}
                                text-[#AD4719]
                                hover:border-[#EACDBB]
                                hover:bg-[#FFF3EB]
                              `}
                            >
                              <FiEdit2 size={15} />
                            </button>

                          </>

                        )}

                        {/* Rejected Registration Actions */}

                        {item.approvalStatus === "Rejected" && (

                          <button
                            type="button"
                            onClick={() =>
                              openConfirmation(item, "restore")
                            }
                            title="Move to Pending"
                            aria-label="Restore registration"
                            className={`
                              ${actionButton}
                              text-amber-600
                              hover:border-amber-200
                              hover:bg-amber-50
                            `}
                          >
                            <FiClock size={17} />
                          </button>

                        )}

                        {/* Delete Student */}

                        <button
                          type="button"
                          onClick={() =>
                            openConfirmation(item, "delete")
                          }
                          title="Delete Student"
                          aria-label="Delete student"
                          className={`
                            ${actionButton}
                            text-red-500
                            hover:border-red-200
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

                /* ================= EMPTY STATE ================= */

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
                        No Students Found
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

      {/* ================= APPROVE / EDIT MODAL ================= */}

      {showFormModal && (

        <div className={modalOverlay} onClick={closeFormModal}>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-form-title"
            className="
              w-full max-w-[650px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl border
              border-gray-200 bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
            
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="student-form-title"
                  className="text-xl font-bold text-gray-800"
                >
                  {formMode === "approve"
                    ? "Approve Student Registration"
                    : "Edit Student Details"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">

                  {formMode === "approve"
                    ? "Verify registration and assign academic details."
                    : "Update student personal and academic information."}

                </p>

              </div>

              <button
                type="button"
                onClick={closeFormModal}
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

            {/* ================= STUDENT FORM ================= */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 p-6"
            >

              {/* Registration Information */}

              {formMode === "approve" && (

                <div
                  className="
                    flex items-start gap-3 rounded-xl
                    border border-[#EACDBB]
                    bg-[#FFF8F3] p-4
                  "
                >

                  <FiBookOpen
                    size={22}
                    className="shrink-0 text-[#AD4719]"
                  />

                  <div>

                    <p className="text-sm font-semibold text-[#AD4719]">
                      Academic Assignment Required
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-600">
                      Verify the student's identity and assign a
                      department, year and section before approving
                      the registration.
                    </p>

                  </div>

                </div>

              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Full Name */}

                <div>

                  <label htmlFor="fullName" className={labelStyle}>
                    Full Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter student full name"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* Roll Number */}

                <div>

                  <label htmlFor="rollNumber" className={labelStyle}>
                    Roll Number <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="rollNumber"
                    type="text"
                    name="rollNumber"
                    value={formData.rollNumber}
                    onChange={handleChange}
                    placeholder="Enter roll number"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* Email */}

                <div className="sm:col-span-2">

                  <label htmlFor="email" className={labelStyle}>
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* Department */}

                <div className="sm:col-span-2">

                  <label htmlFor="department" className={labelStyle}>
                    Department <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className={`${inputStyle} cursor-pointer`}
                    required
                  >

                    <option value="">
                      Select Department
                    </option>

                    {departments.map((item) => (

                      <option
                        key={item.code}
                        value={item.code}
                      >
                        {item.name} ({item.code})
                      </option>

                    ))}

                  </select>

                </div>

                {/* Academic Year */}

                <div>

                  <label htmlFor="year" className={labelStyle}>
                    Year <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    disabled={!formData.department}
                    className={`
                      ${inputStyle}
                      cursor-pointer disabled:bg-gray-50
                      disabled:cursor-not-allowed
                    `}
                    required
                  >

                    <option value="">Select Year</option>

                    {availableYears.map((year) => (

                      <option key={year} value={year}>
                        {yearLabels[year]}
                      </option>

                    ))}

                  </select>

                </div>

                {/* Section */}

                <div>

                  <label htmlFor="section" className={labelStyle}>
                    Section <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="section"
                    name="section"
                    value={formData.section}
                    onChange={handleChange}
                    disabled={!formData.year}
                    className={`
                      ${inputStyle}
                      cursor-pointer disabled:bg-gray-50
                      disabled:cursor-not-allowed
                    `}
                    required
                  >

                    <option value="">Select Section</option>

                    {availableSections.map((item) => (

                      <option
                        key={item.section}
                        value={item.section}
                      >
                        Section {item.section}
                      </option>

                    ))}

                  </select>

                </div>

              </div>

              {formData.department &&
                availableYears.length === 0 && (

                  <p className="text-xs text-amber-600">
                    No active academic sections are available
                    for this department.
                  </p>

                )}

              {/* ================= FORM BUTTONS ================= */}

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeFormModal}
                  className={cancelButton}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={primaryButton}
                >

                  {formMode === "approve"
                    ? "Approve Student"
                    : "Update Student"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= VIEW STUDENT MODAL ================= */}

      {showViewModal && selectedStudent && (

        <div className={modalOverlay} onClick={closeViewModal}>
          

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="view-student-title"
            className="
              w-full max-w-[550px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl border
              border-gray-200 bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <h2
                id="view-student-title"
                className="text-xl font-bold text-gray-800"
              >
                Student Details
              </h2>

              <button
                type="button"
                onClick={closeViewModal}
                aria-label="Close student details"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                "
              >
                <FiX size={23} />
              </button>

            </div>

            <div className="p-6">

              {/* Student Profile */}

              <div className="mb-6 flex items-center gap-4">

                <div
                  className="
                    flex h-16 w-16 items-center
                    justify-center rounded-full
                    border border-[#EACDBB]
                    bg-[#FFF3EB] text-xl
                    font-bold text-[#AD4719]
                  "
                >
                  {getInitials(selectedStudent)}
                </div>

                <div className="min-w-0">

                  <h3 className="text-lg font-semibold text-gray-800">
                    {selectedStudent.fullName || "New Registration"}
                  </h3>

                  <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">

                    <FiMail size={14} />

                    <span className="break-all">
                      {selectedStudent.email}
                    </span>

                  </div>

                </div>

              </div>

              {/* Student Information */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {[
                  {
                    label: "Roll Number",
                    value: selectedStudent.rollNumber,
                  },
                  {
                    label: "Department",
                    value:
                      selectedStudent.department ||
                      "Not Assigned",
                  },
                  {
                    label: "Year",
                    value:
                      yearLabels[selectedStudent.year] ||
                      "Not Assigned",
                  },
                  {
                    label: "Section",
                    value: selectedStudent.section
                      ? `Section ${selectedStudent.section}`
                      : "Not Assigned",
                  },
                  {
                    label: "Approval Status",
                    value: selectedStudent.approvalStatus,
                  },
                  {
                    label: "Account Status",
                    value: selectedStudent.accountStatus,
                  },
                  {
                    label: "Registered Date",
                    value: selectedStudent.registeredAt,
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

              <div className="mt-6 flex justify-end">

                <button
                  type="button"
                  onClick={closeViewModal}
                  className={primaryButton}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= CONFIRMATION MODAL ================= */}

      {showConfirmModal && selectedStudent && (

        <div className={modalOverlay} onClick={closeConfirmation}>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-student-title"
            className="
              w-full max-w-[430px]
              rounded-2xl border border-gray-200
              bg-white p-6 shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* Warning Icon */}

            <div
              className={`
                mb-4 flex h-14 w-14 items-center
                justify-center rounded-xl

                ${
                  confirmAction === "restore"
                    ? "bg-amber-50 text-amber-600"
                    : "bg-red-50 text-red-500"
                }
              `}
            >
              <FiAlertTriangle size={28} />
            </div>

            <h2
              id="confirm-student-title"
              className="text-xl font-bold text-gray-800"
            >

              {confirmAction === "delete"
                ? "Delete Student"
                : confirmAction === "reject"
                ? "Reject Registration"
                : "Restore Registration"}

            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to{" "}

              {confirmAction === "delete"
                ? "delete"
                : confirmAction === "reject"
                ? "reject the registration of"
                : "restore the registration of"}{" "}

              <strong className="text-gray-800">
                {getStudentName(selectedStudent)}
              </strong>

              ?

            </p>

            <p className="mt-2 text-xs leading-5 text-gray-400">

              {confirmAction === "delete"
                ? "This will remove the student record."
                : confirmAction === "reject"
                ? "The student will not be approved for login."
                : "The registration will return to pending approvals."}

            </p>

            {/* Confirmation Buttons */}

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={closeConfirmation}
                className={cancelButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className={`
                  cursor-pointer rounded-lg
                  px-5 py-2.5 text-sm
                  font-semibold text-white transition-all

                  ${
                    confirmAction === "restore"
                      ? "bg-[#AD4719] hover:bg-[#913A15]"
                      : "bg-red-600 hover:bg-red-700"
                  }
                `}
              >

                {confirmAction === "delete"
                  ? "Delete Student"
                  : confirmAction === "reject"
                  ? "Reject Student"
                  : "Restore Registration"}

              </button>

            </div>

          </div>

        </div>

      )}

      </>}
    </div>
  );
};

export default ManageStudents;