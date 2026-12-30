import { useState } from "react";

import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiChevronRight,
  FiAlertTriangle,
  FiCheckCircle,
  FiMail,
  FiPhone,
} from "react-icons/fi";

// ================= DUMMY DEPARTMENTS =================

const departments = [
  { code: "CSE", name: "Computer Science and Engineering" },
  { code: "ECE", name: "Electronics and Communication" },
  { code: "IT", name: "Information Technology" },
];

// ================= DUMMY FACULTY DATA =================

const initialFaculty = [
  {
    id: 1,
    facultyId: "FAC001",
    fullName: "Ramesh Kumar",
    email: "ramesh@example.com",
    phone: "9000000001",
    department: "CSE",
    designation: "Assistant Professor",
    status: "Active",
    createdAt: "10/11/2026",
  },
  {
    id: 2,
    facultyId: "FAC002",
    fullName: "Priya Sharma",
    email: "priya@example.com",
    phone: "9000000002",
    department: "ECE",
    designation: "Associate Professor",
    status: "Active",
    createdAt: "12/11/2026",
  },
  {
    id: 3,
    facultyId: "FAC003",
    fullName: "Suresh Reddy",
    email: "suresh@example.com",
    phone: "9000000003",
    department: "CSE",
    designation: "Professor",
    status: "Inactive",
    createdAt: "15/11/2026",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  facultyId: "",
  fullName: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  password: "",
  status: "Active",
};

// ================= COMPONENT =================

const ManageFaculty = () => {

  // ================= STATES =================

  const [faculty, setFaculty] = useState(initialFaculty);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const [formData, setFormData] = useState(initialForm);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // ================= STATISTICS =================

  const totalFaculty = faculty.length;

  const activeFaculty = faculty.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveFaculty = faculty.filter(
    (item) => item.status === "Inactive"
  ).length;

  const stats = [
    {
      title: "Total Faculty",
      value: totalFaculty,
      icon: FiUsers,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Active Faculty",
      value: activeFaculty,
      icon: FiUserCheck,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Inactive Faculty",
      value: inactiveFaculty,
      icon: FiUserX,
      background: "bg-red-50",
      color: "text-red-500",
    },
  ];

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "facultyId"
        ? value.toUpperCase()
        : value,
    }));

    setError("");
  };

  // ================= ADD FACULTY =================

  const handleAdd = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
    setMessage("");
    setShowModal(true);
  };

  // ================= EDIT FACULTY =================

  const handleEdit = (item) => {
    setEditingId(item.id);

    setFormData({
      facultyId: item.facultyId,
      fullName: item.fullName,
      email: item.email,
      phone: item.phone,
      department: item.department,
      designation: item.designation,
      password: "",
      status: item.status,
    });

    setError("");
    setMessage("");
    setShowModal(true);
  };

  // ================= CLOSE MODAL =================

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData(initialForm);
    setError("");
  };

  // ================= ADD / UPDATE FACULTY =================

  const handleSubmit = (e) => {
    e.preventDefault();

    const facultyId = formData.facultyId.trim().toUpperCase();
    const fullName = formData.fullName.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();

    // Required Fields Validation

    if (
      !facultyId ||
      !fullName ||
      !email ||
      !phone ||
      !formData.department ||
      !formData.designation
    ) {
      setError("Please fill all required fields.");
      return;
    }

    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Phone Validation

    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Phone number must contain 10 digits.");
      return;
    }

    // Password Validation

    if (editingId === null && !formData.password.trim()) {
      setError("Password is required for new faculty.");
      return;
    }

    if (
      formData.password &&
      formData.password.length < 8
    ) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Duplicate Faculty ID

    const duplicateId = faculty.some(
      (item) =>
        item.facultyId.toUpperCase() === facultyId &&
        item.id !== editingId
    );

    if (duplicateId) {
      setError("Faculty ID already exists.");
      return;
    }

    // Duplicate Email

    const duplicateEmail = faculty.some(
      (item) =>
        item.email.toLowerCase() === email &&
        item.id !== editingId
    );

    if (duplicateEmail) {
      setError("Email address already exists.");
      return;
    }

    // Faculty Data
    // Password is intentionally excluded from frontend records.

    const facultyData = {
      facultyId,
      fullName,
      email,
      phone,
      department: formData.department,
      designation: formData.designation,
      status: formData.status,
    };

    if (editingId !== null) {

      // Update Faculty

      setFaculty((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...facultyData }
            : item
        )
      );

      setMessage("Faculty details updated successfully.");

    } else {

      // Add Faculty

      setFaculty((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          ...facultyData,
          createdAt: new Date().toLocaleDateString("en-IN"),
        },
      ]);

      setMessage("Faculty record added successfully.");
    }

    handleCloseModal();
  };

  // ================= CHANGE STATUS =================

  const handleToggleStatus = (id) => {
    setFaculty((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : item
      )
    );

    setMessage("Faculty status updated successfully.");
  };

  // ================= DELETE FACULTY =================

  const handleDelete = (item) => {
    setSelectedFaculty(item);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!selectedFaculty) return;

    setFaculty((prev) =>
      prev.filter((item) => item.id !== selectedFaculty.id)
    );

    setShowDeleteModal(false);
    setSelectedFaculty(null);

    setMessage("Faculty deleted successfully.");
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setSelectedFaculty(null);
  };

  // ================= SEARCH AND FILTER =================

  const filteredFaculty = faculty.filter((item) => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      item.fullName.toLowerCase().includes(searchValue) ||
      item.facultyId.toLowerCase().includes(searchValue) ||
      item.email.toLowerCase().includes(searchValue) ||
      item.department.toLowerCase().includes(searchValue) ||
      item.designation.toLowerCase().includes(searchValue);

    const matchesDepartment =
      departmentFilter === "All" ||
      item.department === departmentFilter;

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesStatus
    );
  });

  // ================= GET INITIALS =================

  const getInitials = (name) => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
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

  const labelStyle = `
    mb-2 block text-sm font-medium text-gray-700
  `;

  const primaryButton = `
    flex cursor-pointer items-center justify-center
    gap-2 rounded-lg bg-[#AD4719]
    px-5 py-3 text-sm font-semibold text-white
    transition-all duration-200
    hover:bg-[#913A15] active:scale-[0.98]
  `;

  const filterStyle = `
    min-w-[140px] cursor-pointer
    rounded-lg border border-gray-200
    bg-white px-4 py-3 text-sm
    text-gray-600 outline-none
    focus:border-[#AD4719]
  `;

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">

        <span>Admin</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Manage Faculty
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Manage Faculty
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create and manage faculty accounts across departments.
          </p>

        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={primaryButton}
        >
          <FiPlus size={18} />
          Add Faculty
        </button>

      </div>

      {/* ================= SUCCESS MESSAGE ================= */}

      {message && (

        <div
          role="status"
          className="
            mb-5 flex items-center justify-between gap-3
            rounded-xl border border-green-200
            bg-green-50 px-4 py-3
            text-sm text-green-700
          "
        >

          <div className="flex items-center gap-2">
            <FiCheckCircle size={18} />
            {message}
          </div>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
            className="cursor-pointer"
          >
            <FiX size={18} />
          </button>

        </div>

      )}

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="
                rounded-xl border border-gray-200
                bg-white p-5
                transition-all hover:border-[#EACDBB]
              "
            >

              <div className="flex items-center justify-between gap-3">

                <div>

                  <p className="text-sm text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-[#222222]">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-xl
                    ${item.background}
                    ${item.color}
                  `}
                >
                  <Icon size={23} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* ================= FACULTY TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Table Header */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            All Faculty Members
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View and manage registered faculty members.
          </p>

          {/* ================= FILTERS ================= */}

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
                placeholder="Search faculty..."
                aria-label="Search faculty"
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
                <option key={item.code} value={item.code}>
                  {item.code}
                </option>
              ))}

            </select>

            {/* Status Filter */}

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className={filterStyle}
            >
              <option value="All">All Status</option>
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

                <th className="px-5 py-4 font-semibold">
                  S.No
                </th>

                <th className="px-5 py-4 font-semibold">
                  Faculty
                </th>

                <th className="px-5 py-4 font-semibold">
                  Faculty ID
                </th>

                <th className="px-5 py-4 font-semibold">
                  Department
                </th>

                <th className="px-5 py-4 font-semibold">
                  Designation
                </th>

                <th className="px-5 py-4 font-semibold">
                  Contact Details
                </th>

                <th className="px-5 py-4 font-semibold">
                  Status
                </th>

                <th className="px-5 py-4 text-center font-semibold">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredFaculty.length > 0 ? (

                filteredFaculty.map((item, index) => (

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

                    {/* Faculty Name and Avatar */}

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
                          {getInitials(item.fullName)}
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.fullName}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-400">
                            Joined {item.createdAt}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Faculty ID */}

                    <td className="px-5 py-4 text-xs font-medium text-gray-600">
                      {item.facultyId}
                    </td>

                    {/* Department */}

                    <td className="px-5 py-4">

                      <span
                        className="
                          rounded-md border border-[#EACDBB]
                          bg-[#FFF3EB] px-3 py-1.5
                          text-xs font-semibold text-[#AD4719]
                        "
                      >
                        {item.department}
                      </span>

                    </td>

                    {/* Designation */}

                    <td className="px-5 py-4 text-xs text-gray-600">
                      {item.designation}
                    </td>

                    {/* Contact Details */}

                    <td className="px-5 py-4">

                      <div className="space-y-2">

                        <div className="flex items-center gap-2 text-xs text-gray-600">

                          <FiMail
                            size={13}
                            className="text-gray-400"
                          />

                          {item.email}

                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-600">

                          <FiPhone
                            size={13}
                            className="text-gray-400"
                          />

                          {item.phone}

                        </div>

                      </div>

                    </td>

                    {/* Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          inline-flex items-center gap-2
                          rounded-full px-3 py-1.5
                          text-xs font-medium

                          ${
                            item.status === "Active"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }
                        `}
                      >

                        <span
                          className={`
                            h-2 w-2 rounded-full
                            ${
                              item.status === "Active"
                                ? "bg-green-500"
                                : "bg-red-500"
                            }
                          `}
                        />

                        {item.status}

                      </span>

                    </td>

                    {/* ================= ACTIONS ================= */}

                    <td className="px-5 py-4">

                      <div className="flex items-center justify-center gap-2">

                        {/* Status Toggle */}

                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.status === "Active"}
                          aria-label={`Change status of ${item.fullName}`}
                          onClick={() =>
                            handleToggleStatus(item.id)
                          }
                          title={
                            item.status === "Active"
                              ? "Deactivate Faculty"
                              : "Activate Faculty"
                          }
                          className={`
                            relative h-6 w-11 cursor-pointer
                            rounded-full transition-colors
                            duration-300

                            ${
                              item.status === "Active"
                                ? "bg-green-500"
                                : "bg-gray-300"
                            }
                          `}
                        >

                          <span
                            className={`
                              absolute left-0.5 top-0.5
                              h-5 w-5 rounded-full
                              bg-white shadow-sm
                              transition-transform duration-300

                              ${
                                item.status === "Active"
                                  ? "translate-x-5"
                                  : "translate-x-0"
                              }
                            `}
                          />

                        </button>

                        {/* Edit Button */}

                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit Faculty"
                          aria-label={`Edit ${item.fullName}`}
                          className="
                            flex h-9 w-9 cursor-pointer
                            items-center justify-center
                            rounded-lg border border-gray-200
                            text-[#AD4719]
                            transition-all
                            hover:border-[#EACDBB]
                            hover:bg-[#FFF3EB]
                          "
                        >
                          <FiEdit2 size={15} />
                        </button>

                        {/* Delete Button */}

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Delete Faculty"
                          aria-label={`Delete ${item.fullName}`}
                          className="
                            flex h-9 w-9 cursor-pointer
                            items-center justify-center
                            rounded-lg border border-gray-200
                            text-red-500 transition-all
                            hover:border-red-200
                            hover:bg-red-50
                          "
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
                          mb-4 flex h-16 w-16
                          items-center justify-center
                          rounded-2xl bg-[#FFF3EB]
                          text-[#AD4719]
                        "
                      >
                        <FiUsers size={30} />
                      </div>

                      <h3 className="text-base font-semibold text-gray-800">
                        No Faculty Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-400">
                        No faculty members match your search.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setSearch("");
                          setDepartmentFilter("All");
                          setStatusFilter("All");
                        }}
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
            Showing {filteredFaculty.length} of{" "}
            {faculty.length} faculty members
          </p>

        </div>

      </section>

      {/* ================= ADD / EDIT MODAL ================= */}

      {showModal && (

        <div
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-black/20 backdrop-blur-[2px] p-4
          "
          onClick={handleCloseModal}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="faculty-modal-title"
            className="
              w-full max-w-[650px]
              max-h-[90vh] overflow-y-auto hide-scrollbar
              rounded-2xl border border-gray-200
              bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="faculty-modal-title"
                  className="text-xl font-bold text-gray-800"
                >
                  {editingId !== null
                    ? "Edit Faculty"
                    : "Add Faculty"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter the faculty member's details.
                </p>

              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close popup"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-700
                "
              >
                <FiX size={23} />
              </button>

            </div>

            {/* ================= FACULTY FORM ================= */}

            <form onSubmit={handleSubmit} className="space-y-5 p-6">

              {error && (

                <div
                  role="alert"
                  className="
                    rounded-lg border border-red-200
                    bg-red-50 p-3 text-xs text-red-600
                  "
                >
                  {error}
                </div>

              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Faculty ID */}

                <div>

                  <label htmlFor="facultyId" className={labelStyle}>
                    Faculty ID <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="facultyId"
                    type="text"
                    name="facultyId"
                    value={formData.facultyId}
                    onChange={handleChange}
                    placeholder="e.g. FAC004"
                    className={inputStyle}
                    maxLength={20}
                    required
                  />

                </div>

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
                    placeholder="Enter full name"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* Email */}

                <div>

                  <label htmlFor="email" className={labelStyle}>
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="faculty@example.com"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* Phone Number */}

                <div>

                  <label htmlFor="phone" className={labelStyle}>
                    Phone Number <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    className={inputStyle}
                    maxLength={10}
                    required
                  />

                </div>

                {/* Department */}

                <div>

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

                    <option value="">Select Department</option>

                    {departments.map((item) => (

                      <option key={item.code} value={item.code}>
                        {item.name} ({item.code})
                      </option>

                    ))}

                  </select>

                </div>

                {/* Designation */}

                <div>

                  <label htmlFor="designation" className={labelStyle}>
                    Designation <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="designation"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className={`${inputStyle} cursor-pointer`}
                    required
                  >
                    <option value="">Select Designation</option>
                    <option value="Assistant Professor">
                      Assistant Professor
                    </option>
                    <option value="Associate Professor">
                      Associate Professor
                    </option>
                    <option value="Professor">
                      Professor
                    </option>
                    <option value="Lecturer">
                      Lecturer
                    </option>
                    <option value="Head of Department">
                      Head of Department
                    </option>
                    <option value="Technical Trainer">
                      Technical Trainer
                    </option>
                  </select>

                </div>

                {/* Password - New Faculty Only */}

                {editingId === null && (

                  <div>

                    <label htmlFor="password" className={labelStyle}>
                      Password <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="password"
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Minimum 8 characters"
                      autoComplete="new-password"
                      className={inputStyle}
                      minLength={8}
                      required
                    />

                    <p className="mt-2 text-[11px] text-gray-400">
                      Demo field. Login setup requires backend integration.
                    </p>

                  </div>

                )}

                {/* Status */}

                <div>

                  <label htmlFor="status" className={labelStyle}>
                    Account Status
                  </label>

                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={`${inputStyle} cursor-pointer`}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>

                </div>

              </div>

              {/* ================= FORM BUTTONS ================= */}

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="
                    cursor-pointer rounded-lg
                    border border-gray-200
                    bg-white px-5 py-2.5
                    text-sm font-medium text-gray-600
                    hover:bg-gray-50
                  "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={primaryButton}
                >
                  {editingId !== null
                    ? "Update Faculty"
                    : "Add Faculty"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}

      {showDeleteModal && (

        <div
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-black/20 backdrop-blur-[2px] p-4
          "
          onClick={cancelDelete}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-faculty-title"
            className="
              w-full max-w-[430px]
              rounded-2xl border border-gray-200
              bg-white p-6 shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            <div
              className="
                mb-4 flex h-14 w-14
                items-center justify-center
                rounded-xl bg-red-50 text-red-500
              "
            >
              <FiAlertTriangle size={28} />
            </div>

            <h2
              id="delete-faculty-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Faculty
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to delete{" "}

              <strong className="text-gray-800">
                {selectedFaculty?.fullName}
              </strong>

              ? This action cannot be undone.

            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={cancelDelete}
                className="
                  cursor-pointer rounded-lg
                  border border-gray-200
                  px-5 py-2.5 text-sm
                  font-medium text-gray-600
                  hover:bg-gray-50
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="
                  cursor-pointer rounded-lg
                  bg-red-600 px-5 py-2.5
                  text-sm font-semibold text-white
                  hover:bg-red-700
                "
              >
                Delete Faculty
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManageFaculty;