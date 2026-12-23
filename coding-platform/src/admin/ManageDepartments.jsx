import { useState } from "react";

import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiLayers,
  FiCheckCircle,
  FiXCircle,
  FiChevronRight,
  FiAlertTriangle,
} from "react-icons/fi";

// ================= DUMMY DATA =================

const initialDepartments = [
  {
    id: 1,
    departmentName: "Computer Science and Engineering",
    departmentCode: "CSE",
    description: "Computer science and software development.",
    status: "Active",
    createdAt: "10/11/2026",
  },
  {
    id: 2,
    departmentName: "Electronics and Communication",
    departmentCode: "ECE",
    description: "Electronics and communication systems.",
    status: "Active",
    createdAt: "12/11/2026",
  },
  {
    id: 3,
    departmentName: "Information Technology",
    departmentCode: "IT",
    description: "Information systems and application development.",
    status: "Inactive",
    createdAt: "15/11/2026",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  departmentName: "",
  departmentCode: "",
  description: "",
  status: "Active",
};

const ManageDepartments = () => {

  // ================= STATES =================

  const [departments, setDepartments] = useState(initialDepartments);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const [formData, setFormData] = useState(initialForm);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ================= STATISTICS =================

  const totalDepartments = departments.length;

  const activeDepartments = departments.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveDepartments = departments.filter(
    (item) => item.status === "Inactive"
  ).length;

  const stats = [
    {
      title: "Total Departments",
      value: totalDepartments,
      icon: FiLayers,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Active Departments",
      value: activeDepartments,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Inactive Departments",
      value: inactiveDepartments,
      icon: FiXCircle,
      color: "text-red-500",
      background: "bg-red-50",
    },
  ];

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "departmentCode"
        ? value.toUpperCase()
        : value,
    }));

    setError("");
  };

  // ================= ADD DEPARTMENT =================

  const handleAdd = () => {
    setFormData(initialForm);
    setEditingId(null);
    setError("");
    setMessage("");
    setShowModal(true);
  };

  // ================= EDIT DEPARTMENT =================

  const handleEdit = (department) => {
    setEditingId(department.id);

    setFormData({
      departmentName: department.departmentName,
      departmentCode: department.departmentCode,
      description: department.description,
      status: department.status,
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

  // ================= ADD / UPDATE =================

  const handleSubmit = (e) => {
    e.preventDefault();

    const departmentName = formData.departmentName.trim();

    const departmentCode = formData.departmentCode
      .trim()
      .toUpperCase();

    const description = formData.description.trim();

    // Required Field Validation

    if (!departmentName || !departmentCode) {
      setError("Department name and code are required.");
      return;
    }

    // Duplicate Code Validation

    const duplicateCode = departments.some(
      (item) =>
        item.departmentCode.toUpperCase() === departmentCode &&
        item.id !== editingId
    );

    if (duplicateCode) {
      setError("Department code already exists.");
      return;
    }

    // Duplicate Name Validation

    const duplicateName = departments.some(
      (item) =>
        item.departmentName.toLowerCase() ===
          departmentName.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicateName) {
      setError("Department name already exists.");
      return;
    }

    const departmentData = {
      departmentName,
      departmentCode,
      description,
      status: formData.status,
    };

    if (editingId !== null) {

      // Update Existing Department

      setDepartments((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...departmentData }
            : item
        )
      );

      setMessage("Department updated successfully.");

    } else {

      // Create New Department

      const newDepartment = {
        id: crypto.randomUUID(),
        ...departmentData,
        createdAt: new Date().toLocaleDateString("en-IN"),
      };

      setDepartments((prev) => [
        ...prev,
        newDepartment,
      ]);

      setMessage("Department added successfully.");
    }

    handleCloseModal();
  };

  // ================= STATUS TOGGLE =================

  const handleToggleStatus = (id) => {
    setDepartments((prev) =>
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

    setMessage("Department status updated successfully.");
  };

  // ================= DELETE DEPARTMENT =================

  const handleDeleteClick = (department) => {
    setSelectedDepartment(department);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!selectedDepartment) return;

    setDepartments((prev) =>
      prev.filter(
        (item) => item.id !== selectedDepartment.id
      )
    );

    setShowDeleteModal(false);
    setSelectedDepartment(null);

    setMessage("Department deleted successfully.");
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setSelectedDepartment(null);
  };

  // ================= SEARCH AND FILTER =================

  const filteredDepartments = departments.filter((item) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      item.departmentName.toLowerCase().includes(searchValue) ||
      item.departmentCode.toLowerCase().includes(searchValue) ||
      item.description.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return matchesSearch && matchesStatus;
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
          Manage Departments
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Manage Departments
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create and manage academic departments.
          </p>

        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={primaryButton}
        >
          <FiPlus size={18} />

          Add Department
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

      {/* ================= DEPARTMENTS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Table Header */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-[#222222]">
            All Departments
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View and manage registered academic departments.
          </p>

          {/* ================= SEARCH AND FILTER ================= */}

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
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search departments..."
                aria-label="Search departments"
                className={`${inputStyle} pl-10`}
              />

            </div>

            {/* Status Filter */}

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="
                min-w-[150px] cursor-pointer
                rounded-lg border border-gray-200
                bg-white px-4 py-3
                text-sm text-gray-600 outline-none
                focus:border-[#AD4719]
              "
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
                  Department Name
                </th>

                <th className="px-5 py-4 font-semibold">
                  Code
                </th>

                <th className="px-5 py-4 font-semibold">
                  Description
                </th>

                <th className="px-5 py-4 font-semibold">
                  Created Date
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

              {filteredDepartments.length > 0 ? (

                filteredDepartments.map((item, index) => (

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

                    {/* Department Name */}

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

                        <span className="font-semibold text-gray-800">
                          {item.departmentName}
                        </span>

                      </div>

                    </td>

                    {/* Department Code */}

                    <td className="px-5 py-4">

                      <span
                        className="
                          rounded-md border border-[#EACDBB]
                          bg-[#FFF3EB] px-3 py-1.5
                          text-xs font-semibold text-[#AD4719]
                        "
                      >
                        {item.departmentCode}
                      </span>

                    </td>

                    {/* Description */}

                    <td
                      title={item.description}
                      className="
                        max-w-[200px] truncate
                        px-5 py-4 text-gray-500
                      "
                    >
                      {item.description || "—"}
                    </td>

                    {/* Created Date */}

                    <td className="px-5 py-4 text-gray-500">
                      {item.createdAt}
                    </td>

                    {/* Department Status */}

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

                        {/* Activate / Deactivate Toggle */}

                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.status === "Active"}
                          aria-label={`Change status of ${item.departmentName}`}
                          onClick={() => handleToggleStatus(item.id)}
                          title={
                            item.status === "Active"
                              ? "Deactivate Department"
                              : "Activate Department"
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
                          title="Edit Department"
                          aria-label={`Edit ${item.departmentName}`}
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
                          onClick={() => handleDeleteClick(item)}
                          title="Delete Department"
                          aria-label={`Delete ${item.departmentName}`}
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
                        <FiLayers size={30} />
                      </div>

                      <h3 className="text-base font-semibold text-gray-800">
                        No Departments Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-400">

                        {departments.length === 0
                          ? "Add your first department to get started."
                          : "No departments match your search or filter."}

                      </p>

                      {departments.length === 0 ? (

                        <button
                          type="button"
                          onClick={handleAdd}
                          className="
                            mt-5 flex cursor-pointer
                            items-center gap-2 rounded-lg
                            border border-[#EACDBB]
                            bg-[#FFF3EB] px-4 py-2.5
                            text-xs font-semibold
                            text-[#AD4719]
                            hover:bg-[#FFE8D9]
                          "
                        >
                          <FiPlus size={16} />

                          Add Department
                        </button>

                      ) : (

                        <button
                          type="button"
                          onClick={() => {
                            setSearch("");
                            setStatusFilter("All");
                          }}
                          className="
                            mt-4 cursor-pointer
                            text-sm font-medium
                            text-[#AD4719] hover:underline
                          "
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

            Showing {filteredDepartments.length} of{" "}
            {departments.length} departments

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
            aria-labelledby="department-modal-title"
            className="
              w-full max-w-[500px]
              max-h-[90vh] overflow-y-auto
              rounded-2xl border border-gray-200
              bg-white shadow-xl
              max-h-[90vh] overflow-y-auto hide-scrollbar
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="department-modal-title"
                  className="text-xl font-bold text-gray-800"
                >

                  {editingId !== null
                    ? "Edit Department"
                    : "Add Department"}

                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter academic department details.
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

            {/* ================= DEPARTMENT FORM ================= */}

            <form onSubmit={handleSubmit} className="space-y-5 p-6">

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

              {/* Department Name */}

              <div>

                <label
                  htmlFor="departmentName"
                  className={labelStyle}
                >

                  Department Name

                  <span className="ml-1 text-red-500">*</span>

                </label>

                <input
                  id="departmentName"
                  type="text"
                  name="departmentName"
                  value={formData.departmentName}
                  onChange={handleChange}
                  placeholder="Enter department name"
                  className={inputStyle}
                  required
                />

              </div>

              {/* Department Code */}

              <div>

                <label
                  htmlFor="departmentCode"
                  className={labelStyle}
                >

                  Department Code

                  <span className="ml-1 text-red-500">*</span>

                </label>

                <input
                  id="departmentCode"
                  type="text"
                  name="departmentCode"
                  value={formData.departmentCode}
                  onChange={handleChange}
                  placeholder="e.g. CSE"
                  className={inputStyle}
                  maxLength={15}
                  required
                />

              </div>

              {/* Description */}

              <div>

                <label
                  htmlFor="description"
                  className={labelStyle}
                >
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter department description"
                  rows={4}
                  className={`${inputStyle} resize-none`}
                />

              </div>

              {/* Department Status */}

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
                    ? "Update Department"
                    : "Add Department"}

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
            aria-labelledby="delete-department-title"
            className="
              w-full max-w-[420px]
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
              id="delete-department-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Department
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to delete{" "}

              <strong className="text-gray-800">
                {selectedDepartment?.departmentName}
              </strong>

              ? This action cannot be undone.

            </p>

            <div className="mt-6 flex justify-end gap-3">

              {/* Cancel */}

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

              {/* Confirm Delete */}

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
                Delete Department
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManageDepartments;