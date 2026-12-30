import { useState } from "react";

import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiLayers,
  FiBookOpen,
  FiCheckCircle,
  FiXCircle,
  FiChevronRight,
  FiAlertTriangle,
} from "react-icons/fi";

// ================= DUMMY DEPARTMENTS =================

const departments = [
  {
    id: 1,
    name: "Computer Science and Engineering",
    code: "CSE",
  },
  {
    id: 2,
    name: "Electronics and Communication",
    code: "ECE",
  },
  {
    id: 3,
    name: "Information Technology",
    code: "IT",
  },
];

// ================= DUMMY YEARS AND SECTIONS =================

const initialData = [
  {
    id: 1,
    department: "CSE",
    year: "1",
    section: "A",
    academicYear: "2026-2027",
    status: "Active",
  },
  {
    id: 2,
    department: "CSE",
    year: "1",
    section: "B",
    academicYear: "2026-2027",
    status: "Active",
  },
  {
    id: 3,
    department: "CSE",
    year: "2",
    section: "A",
    academicYear: "2026-2027",
    status: "Active",
  },
  {
    id: 4,
    department: "ECE",
    year: "3",
    section: "A",
    academicYear: "2026-2027",
    status: "Active",
  },
  {
    id: 5,
    department: "ECE",
    year: "4",
    section: "B",
    academicYear: "2026-2027",
    status: "Active",
  },
  {
    id: 6,
    department: "IT",
    year: "2",
    section: "A",
    academicYear: "2026-2027",
    status: "Inactive",
  },
  {
    id: 7,
    department: "IT",
    year: "3",
    section: "B",
    academicYear: "2026-2027",
    status: "Inactive",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  department: "",
  year: "",
  section: "",
  academicYear: "2026-2027",
  status: "Active",
};

// ================= YEAR LABELS =================

const yearLabels = {
  1: "1st Year",
  2: "2nd Year",
  3: "3rd Year",
  4: "4th Year",
};

// ================= COMPONENT =================

const ManageYearsSections = () => {

  // ================= STATES =================

  const [records, setRecords] = useState(initialData);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [yearFilter, setYearFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [editingId, setEditingId] = useState(null);

  const [selectedRecord, setSelectedRecord] =
    useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  // ================= STATISTICS =================

  const totalSections = records.length;

  const activeSections = records.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveSections = records.filter(
    (item) => item.status === "Inactive"
  ).length;

  const totalDepartments = new Set(
    records.map((item) => item.department)
  ).size;

  const stats = [
    {
      title: "Total Sections",
      value: totalSections,
      icon: FiLayers,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Departments Covered",
      value: totalDepartments,
      icon: FiBookOpen,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Active Sections",
      value: activeSections,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Inactive Sections",
      value: inactiveSections,
      icon: FiXCircle,
      color: "text-red-500",
      background: "bg-red-50",
    },
  ];

  // ================= GET DEPARTMENT NAME =================

  const getDepartmentName = (code) => {

    const department = departments.find(
      (item) => item.code === code
    );

    return department ? department.name : code;
  };

  // ================= HANDLE FORM INPUT =================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "section"
          ? value.toUpperCase()
          : value,
    }));

    setError("");
  };

  // ================= ADD YEAR AND SECTION =================

  const handleAdd = () => {

    setEditingId(null);

    setFormData(initialForm);

    setError("");

    setMessage("");

    setShowModal(true);
  };

  // ================= EDIT YEAR AND SECTION =================

  const handleEdit = (item) => {

    setEditingId(item.id);

    setFormData({
      department: item.department,
      year: item.year,
      section: item.section,
      academicYear: item.academicYear,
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

  // ================= ADD / UPDATE RECORD =================

  const handleSubmit = (e) => {

    e.preventDefault();

    const section = formData.section
      .trim()
      .toUpperCase();

    const academicYear = formData.academicYear.trim();

    // Required Fields Validation

    if (
      !formData.department ||
      !formData.year ||
      !section ||
      !academicYear
    ) {
      setError("Please fill all required fields.");
      return;
    }

    // Section Validation

    if (!/^[A-Z0-9]+$/.test(section)) {
      setError(
        "Section must contain only letters or numbers."
      );
      return;
    }

    // Academic Year Format Validation

    const academicYearPattern = /^\d{4}-\d{4}$/;

    if (!academicYearPattern.test(academicYear)) {

      setError(
        "Enter academic year in YYYY-YYYY format."
      );

      return;
    }

    // Academic Year Range Validation

    const [startYear, endYear] = academicYear
      .split("-")
      .map(Number);

    if (endYear !== startYear + 1) {

      setError(
        "Academic year must contain two consecutive years."
      );

      return;
    }

    // Duplicate Section Validation

    const duplicate = records.some(
      (item) =>
        item.department === formData.department &&
        item.year === formData.year &&
        item.section.toUpperCase() === section &&
        item.academicYear === academicYear &&
        item.id !== editingId
    );

    if (duplicate) {

      setError(
        "This department, year and section combination already exists."
      );

      return;
    }

    const recordData = {
      ...formData,
      section,
      academicYear,
    };

    if (editingId !== null) {

      // Update Existing Record

      setRecords((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...recordData,
              }
            : item
        )
      );

      setMessage(
        "Year and section updated successfully."
      );

    } else {

      // Add New Record

      const newRecord = {
        id: crypto.randomUUID(),
        ...recordData,
      };

      setRecords((prev) => [
        ...prev,
        newRecord,
      ]);

      setMessage(
        "Year and section added successfully."
      );
    }

    handleCloseModal();
  };

  // ================= ACTIVATE / DEACTIVATE =================

  const handleToggleStatus = (id) => {

    setRecords((prev) =>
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

    setMessage(
      "Section status updated successfully."
    );
  };

  // ================= DELETE RECORD =================

  const handleDelete = (item) => {

    setSelectedRecord(item);

    setShowDeleteModal(true);
  };

  const confirmDelete = () => {

    if (!selectedRecord) return;

    setRecords((prev) =>
      prev.filter(
        (item) => item.id !== selectedRecord.id
      )
    );

    setShowDeleteModal(false);

    setSelectedRecord(null);

    setMessage(
      "Year and section deleted successfully."
    );
  };

  const cancelDelete = () => {

    setShowDeleteModal(false);

    setSelectedRecord(null);
  };

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");

    setDepartmentFilter("All");

    setYearFilter("All");

    setStatusFilter("All");
  };

  // ================= SEARCH AND FILTER =================

  const filteredRecords = records.filter((item) => {

    const searchValue = search
      .trim()
      .toLowerCase();

    const matchesSearch =
      item.department.toLowerCase().includes(searchValue) ||
      getDepartmentName(item.department)
        .toLowerCase()
        .includes(searchValue) ||
      item.section.toLowerCase().includes(searchValue) ||
      yearLabels[item.year]
        .toLowerCase()
        .includes(searchValue) ||
      item.academicYear.includes(searchValue);

    const matchesDepartment =
      departmentFilter === "All" ||
      item.department === departmentFilter;

    const matchesYear =
      yearFilter === "All" ||
      item.year === yearFilter;

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesYear &&
      matchesStatus
    );
  });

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

  const filterStyle = `
    min-w-[130px] cursor-pointer
    rounded-lg border border-gray-200
    bg-white px-3 py-3 text-sm text-gray-600
    outline-none focus:border-[#AD4719]
  `;

  const primaryButton = `
    flex cursor-pointer items-center justify-center
    gap-2 rounded-lg bg-[#AD4719]
    px-5 py-3 text-sm font-semibold text-white
    transition-all duration-200
    hover:bg-[#913A15] active:scale-[0.98]
  `;

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">

        <span>Admin</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Manage Years & Sections
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Manage Years & Sections
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Organize academic years and sections across departments.
          </p>

        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={primaryButton}
        >
          <FiPlus size={18} />

          Add Year & Section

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

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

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
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl
                    ${item.background}
                    ${item.color}
                  `}
                >
                  <Icon size={22} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* ================= TABLE SECTION ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* ================= TABLE HEADER ================= */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Academic Years & Sections
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View and manage department-wise academic sections.
          </p>

          {/* ================= FILTERS ================= */}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            {/* Search Input */}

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
                placeholder="Search years and sections..."
                aria-label="Search years and sections"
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

                <option
                  key={item.id}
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
              aria-label="Filter by year"
              className={filterStyle}
            >

              <option value="All">
                All Years
              </option>

              <option value="1">1st Year</option>

              <option value="2">2nd Year</option>

              <option value="3">3rd Year</option>

              <option value="4">4th Year</option>

            </select>

            {/* Status Filter */}

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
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
                  Department
                </th>

                <th className="px-5 py-4 font-semibold">
                  Year
                </th>

                <th className="px-5 py-4 font-semibold">
                  Section
                </th>

                <th className="px-5 py-4 font-semibold">
                  Academic Year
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

              {filteredRecords.length > 0 ? (

                filteredRecords.map((item, index) => (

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

                    {/* Department */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-lg bg-[#FFF3EB]
                            text-[#AD4719]
                          "
                        >
                          <FiLayers size={18} />
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.department}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-500">
                            {getDepartmentName(item.department)}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Year */}

                    <td className="px-5 py-4 text-gray-700">
                      {yearLabels[item.year]}
                    </td>

                    {/* Section */}

                    <td className="px-5 py-4">

                      <span
                        className="
                          rounded-md border border-[#EACDBB]
                          bg-[#FFF3EB] px-3 py-1.5
                          text-xs font-semibold text-[#AD4719]
                        "
                      >
                        Section {item.section}
                      </span>

                    </td>

                    {/* Academic Year */}

                    <td className="px-5 py-4 text-gray-600">
                      {item.academicYear}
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

                    {/* ================= ACTION BUTTONS ================= */}

                    <td className="px-5 py-4">

                      <div className="flex items-center justify-center gap-2">

                        {/* Activate / Deactivate */}

                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.status === "Active"}
                          aria-label={`Change status of ${item.department} section ${item.section}`}
                          onClick={() =>
                            handleToggleStatus(item.id)
                          }
                          title={
                            item.status === "Active"
                              ? "Deactivate Section"
                              : "Activate Section"
                          }
                          className={`
                            relative h-6 w-11
                            cursor-pointer rounded-full
                            transition-colors duration-300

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
                          title="Edit Section"
                          aria-label="Edit Section"
                          className="
                            flex h-9 w-9 cursor-pointer
                            items-center justify-center
                            rounded-lg border border-gray-200
                            text-[#AD4719] transition-all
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
                          title="Delete Section"
                          aria-label="Delete Section"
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

                  <td colSpan={7} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16
                          items-center justify-center
                          rounded-2xl bg-[#FFF3EB]
                          text-[#AD4719]
                        "
                      >
                        <FiBookOpen size={28} />
                      </div>

                      <h3 className="text-base font-semibold text-gray-800">
                        No Records Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">

                        {records.length === 0
                          ? "Add your first academic section."
                          : "No sections match your search or filters."}

                      </p>

                      {records.length === 0 ? (

                        <button
                          type="button"
                          onClick={handleAdd}
                          className="mt-4 cursor-pointer text-sm font-medium text-[#AD4719] hover:underline"
                        >
                          Add Year & Section
                        </button>

                      ) : (

                        <button
                          type="button"
                          onClick={clearFilters}
                          className="mt-4 cursor-pointer text-sm font-medium text-[#AD4719] hover:underline"
                        >
                          Clear Filters
                        </button>

                      )}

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

            Showing {filteredRecords.length} of{" "}
            {records.length} sections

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
            aria-labelledby="section-modal-title"
            className="
              w-full max-w-[520px]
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
                  id="section-modal-title"
                  className="text-xl font-bold text-gray-800"
                >

                  {editingId !== null
                    ? "Edit Year & Section"
                    : "Add Year & Section"}

                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter academic year and section details.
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

            {/* ================= FORM ================= */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-6"
            >

              {/* Error Message */}

              {error && (

                <div
                  role="alert"
                  className="
                    rounded-lg border border-red-200
                    bg-red-50 p-3
                    text-xs text-red-600
                  "
                >
                  {error}
                </div>

              )}

              {/* Department */}

              <div>

                <label
                  htmlFor="department"
                  className={labelStyle}
                >

                  Department

                  <span className="ml-1 text-red-500">
                    *
                  </span>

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
                      key={item.id}
                      value={item.code}
                    >
                      {item.name} ({item.code})
                    </option>

                  ))}

                </select>

              </div>

              {/* Year and Section */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {/* Year */}

                <div>

                  <label
                    htmlFor="year"
                    className={labelStyle}
                  >

                    Year

                    <span className="ml-1 text-red-500">
                      *
                    </span>

                  </label>

                  <select
                    id="year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className={`${inputStyle} cursor-pointer`}
                    required
                  >

                    <option value="">Select Year</option>

                    <option value="1">1st Year</option>

                    <option value="2">2nd Year</option>

                    <option value="3">3rd Year</option>

                    <option value="4">4th Year</option>

                  </select>

                </div>

                {/* Section */}

                <div>

                  <label
                    htmlFor="section"
                    className={labelStyle}
                  >

                    Section

                    <span className="ml-1 text-red-500">
                      *
                    </span>

                  </label>

                  <input
                    id="section"
                    type="text"
                    name="section"
                    value={formData.section}
                    onChange={handleChange}
                    placeholder="e.g. A"
                    className={inputStyle}
                    maxLength={10}
                    required
                  />

                </div>

              </div>

              {/* Academic Year */}

              <div>

                <label
                  htmlFor="academicYear"
                  className={labelStyle}
                >

                  Academic Year

                  <span className="ml-1 text-red-500">
                    *
                  </span>

                </label>

                <input
                  id="academicYear"
                  type="text"
                  name="academicYear"
                  value={formData.academicYear}
                  onChange={handleChange}
                  placeholder="e.g. 2026-2027"
                  className={inputStyle}
                  maxLength={9}
                  required
                />

              </div>

              {/* Status */}

              <div>

                <label
                  htmlFor="status"
                  className={labelStyle}
                >
                  Status
                </label>

                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={`${inputStyle} cursor-pointer`}
                >

                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>

                </select>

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
                    ? "Update Details"
                    : "Add Year & Section"}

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
          onClick={() => {
  setShowDeleteModal(false);
  setSelectedRecord(null);
}}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-section-title"
            className="
              w-full max-w-[430px]
              rounded-2xl border border-gray-200
              bg-white p-6 shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* Warning Icon */}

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
              id="delete-section-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Year & Section
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to delete{" "}

              <strong className="text-gray-800">

                {selectedRecord?.department} -{" "}

                {yearLabels[selectedRecord?.year]} -{" "}

                Section {selectedRecord?.section}

              </strong>

              ? This action cannot be undone.

            </p>

            {/* Delete Modal Buttons */}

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
                  transition-all hover:bg-red-700
                "
              >
                Delete Section
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManageYearsSections;