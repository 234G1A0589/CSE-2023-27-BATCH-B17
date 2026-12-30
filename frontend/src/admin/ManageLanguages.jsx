import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCode,
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiCheckCircle,
  FiXCircle,
  FiChevronRight,
  FiAlertTriangle,
  FiInfo,
} from "react-icons/fi";

import {
  SiPython,
  SiC,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";

// ================= CONSTANTS =================

const MAX_LANGUAGES = 3;

// ================= DUMMY DATA =================

const initialLanguages = [
  {
    id: 1,
    languageName: "Python",
    languageCode: "PYTHON",
    extension: ".py",
    version: "3.11",
    description: "General-purpose programming language.",
    status: "Active",
    createdAt: "10/11/2026",
  },
  {
    id: 2,
    languageName: "Java",
    languageCode: "JAVA",
    extension: ".java",
    version: "17",
    description: "Object-oriented programming language.",
    status: "Active",
    createdAt: "12/11/2026",
  },
  {
    id: 3,
    languageName: "C",
    languageCode: "C",
    extension: ".c",
    version: "C17",
    description: "Procedural and system programming language.",
    status: "Active",
    createdAt: "15/11/2026",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  languageName: "",
  languageCode: "",
  extension: "",
  version: "",
  description: "",
  status: "Active",
};

// ================= LANGUAGE ICONS =================

const languageIcons = {
  PYTHON: {
    icon: SiPython,
    color: "text-[#3776AB]",
    background: "bg-blue-50",
  },
  JAVA: {
    icon: FaJava,
    color: "text-[#E76F00]",
    background: "bg-orange-50",
  },
  C: {
    icon: SiC,
    color: "text-[#00599C]",
    background: "bg-blue-50",
  },
};

// ================= MAIN COMPONENT =================

const ManageLanguages = () => {

  // ================= STATES =================

  const [languages, setLanguages] =
    useState(initialLanguages);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [editingId, setEditingId] =
    useState(null);

  const [selectedLanguage, setSelectedLanguage] =
    useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  // ================= STATISTICS =================

  const totalLanguages = languages.length;

  const activeLanguages = languages.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveLanguages = languages.filter(
    (item) => item.status === "Inactive"
  ).length;

  const stats = [
    {
      title: "Total Languages",
      value: `${totalLanguages} / ${MAX_LANGUAGES}`,
      icon: FiCode,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Active Languages",
      value: activeLanguages,
      icon: FiCheckCircle,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Inactive Languages",
      value: inactiveLanguages,
      icon: FiXCircle,
      background: "bg-red-50",
      color: "text-red-500",
    },
  ];

  // ================= GET LANGUAGE ICON =================

  const getLanguageIcon = (code) => {
    return (
      languageIcons[code.toUpperCase()] || {
        icon: FiCode,
        color: "text-[#AD4719]",
        background: "bg-[#FFF3EB]",
      }
    );
  };

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "languageCode"
          ? value.toUpperCase()
          : value,
    }));
  };

  // ================= ADD LANGUAGE =================

  const handleAdd = () => {

    if (languages.length >= MAX_LANGUAGES) {

      toast.warning(
        "Maximum of three programming languages allowed."
      );

      return;
    }

    setEditingId(null);

    setFormData(initialForm);

    setShowModal(true);
  };

  // ================= EDIT LANGUAGE =================

  const handleEdit = (item) => {

    setEditingId(item.id);

    setFormData({
      languageName: item.languageName,
      languageCode: item.languageCode,
      extension: item.extension,
      version: item.version,
      description: item.description,
      status: item.status,
    });

    setShowModal(true);
  };

  // ================= CLOSE MODAL =================

  const handleCloseModal = () => {

    setShowModal(false);

    setEditingId(null);

    setFormData(initialForm);
  };

  // ================= ADD / UPDATE LANGUAGE =================

  const handleSubmit = (e) => {

    e.preventDefault();

    const languageName =
      formData.languageName.trim();

    const languageCode =
      formData.languageCode.trim().toUpperCase();

    const extension =
      formData.extension.trim().toLowerCase();

    const version =
      formData.version.trim();

    const description =
      formData.description.trim();

    // Required Field Validation

    if (
      !languageName ||
      !languageCode ||
      !extension ||
      !version
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    // Language Code Validation

    if (!/^[A-Z][A-Z0-9_+#-]*$/.test(languageCode)) {

      toast.error("Enter a valid language code.");

      return;
    }

    // File Extension Validation

    if (!/^\.[a-z0-9]+$/.test(extension)) {

      toast.error(
        "Enter a valid extension such as .py, .java or .c."
      );

      return;
    }

    // Maximum Language Validation

    if (
      editingId === null &&
      languages.length >= MAX_LANGUAGES
    ) {

      toast.warning(
        "Maximum programming language limit reached."
      );

      return;
    }

    // Duplicate Language Name

    const duplicateName = languages.some(
      (item) =>
        item.languageName.toLowerCase() ===
          languageName.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicateName) {

      toast.warning(
        "Programming language already exists."
      );

      return;
    }

    // Duplicate Language Code

    const duplicateCode = languages.some(
      (item) =>
        item.languageCode.toUpperCase() ===
          languageCode &&
        item.id !== editingId
    );

    if (duplicateCode) {

      toast.warning(
        "Language code already exists."
      );

      return;
    }

    const languageData = {
      languageName,
      languageCode,
      extension,
      version,
      description,
      status: formData.status,
    };

    if (editingId !== null) {

      // Update Existing Language

      setLanguages((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...languageData }
            : item
        )
      );

      toast.success(
        "Programming language updated successfully."
      );

    } else {

      // Add New Language

      setLanguages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          ...languageData,
          createdAt:
            new Date().toLocaleDateString("en-IN"),
        },
      ]);

      toast.success(
        "Programming language added successfully."
      );
    }

    handleCloseModal();
  };

  // ================= CHANGE LANGUAGE STATUS =================

  const handleToggleStatus = (item) => {

    const newStatus =
      item.status === "Active"
        ? "Inactive"
        : "Active";

    setLanguages((prev) =>
      prev.map((language) =>
        language.id === item.id
          ? {
              ...language,
              status: newStatus,
            }
          : language
      )
    );

    if (newStatus === "Active") {

      toast.success(
        `${item.languageName} activated successfully.`
      );

    } else {

      toast.info(
        `${item.languageName} deactivated successfully.`
      );
    }
  };

  // ================= DELETE LANGUAGE =================

  const handleDelete = (item) => {

    setSelectedLanguage(item);

    setShowDeleteModal(true);
  };

  const confirmDelete = () => {

    if (!selectedLanguage) return;

    setLanguages((prev) =>
      prev.filter(
        (item) => item.id !== selectedLanguage.id
      )
    );

    toast.success(
      `${selectedLanguage.languageName} deleted successfully.`
    );

    setSelectedLanguage(null);

    setShowDeleteModal(false);
  };

  const cancelDelete = () => {

    setSelectedLanguage(null);

    setShowDeleteModal(false);
  };

  // ================= SEARCH AND FILTER =================

  const filteredLanguages = languages.filter((item) => {

    const searchValue =
      search.trim().toLowerCase();

    const matchesSearch =
      item.languageName.toLowerCase().includes(searchValue) ||
      item.languageCode.toLowerCase().includes(searchValue) ||
      item.extension.toLowerCase().includes(searchValue) ||
      item.version.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const clearFilters = () => {

    setSearch("");

    setStatusFilter("All");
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
          Programming Languages
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Programming Languages
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage programming languages supported by CODEDEX.
          </p>

        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={primaryButton}
        >
          <FiPlus size={18} />

          Add Language

        </button>

      </div>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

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

      {/* ================= LANGUAGE LIMIT INFORMATION ================= */}

      <div
        className="
          mb-7 flex items-start gap-3
          rounded-xl border border-[#EACDBB]
          bg-[#FFF8F3] p-4
        "
      >

        <FiInfo
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div className="flex-1">

          <h3 className="text-sm font-semibold text-[#AD4719]">
            Programming Language Limit
          </h3>

          <p className="mt-1 text-xs leading-5 text-gray-600">
            CODEDEX supports a maximum of three programming
            languages. You can manage their versions and
            availability for coding assessments.
          </p>

          {/* Progress Bar */}

          <div className="mt-3 flex items-center gap-3">

            <div className="h-2 max-w-[300px] flex-1 overflow-hidden rounded-full bg-[#F1DFD3]">

              <div
                className="
                  h-full rounded-full bg-[#AD4719]
                  transition-all duration-300
                "
                style={{
                  width: `${
                    (totalLanguages / MAX_LANGUAGES) * 100
                  }%`,
                }}
              />

            </div>

            <span className="text-xs font-semibold text-[#AD4719]">
              {totalLanguages}/{MAX_LANGUAGES}
            </span>

          </div>

        </div>

      </div>

      {/* ================= LANGUAGES TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* Table Header */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Supported Programming Languages
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Configure language details and availability.
          </p>

          {/* Search and Filters */}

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
                placeholder="Search programming languages..."
                aria-label="Search programming languages"
                className={`${inputStyle} pl-10`}
              />

            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="
                min-w-[150px] cursor-pointer
                rounded-lg border border-gray-200
                bg-white px-4 py-3 text-sm
                text-gray-600 outline-none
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

                {[
                  "S.No",
                  "Language",
                  "Code",
                  "Extension",
                  "Version",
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

              {filteredLanguages.length > 0 ? (

                filteredLanguages.map((item, index) => {

                  const languageStyle =
                    getLanguageIcon(item.languageCode);

                  const LanguageIcon =
                    languageStyle.icon;

                  return (
                    <tr
                      key={item.id}
                      className="
                        border-b border-gray-100
                        transition-colors
                        hover:bg-[#FFFBF8]
                      "
                    >

                      {/* Serial Number */}

                      <td className="px-5 py-4 text-gray-500">
                        {index + 1}
                      </td>

                      {/* Language Name */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div
                            className={`
                              flex h-12 w-12 shrink-0
                              items-center justify-center
                              rounded-xl
                              ${languageStyle.background}
                              ${languageStyle.color}
                            `}
                          >
                            <LanguageIcon size={27} />
                          </div>

                          <div>

                            <p className="font-semibold text-gray-800">
                              {item.languageName}
                            </p>

                            <p
                              title={item.description}
                              className="
                                mt-1 max-w-[220px] truncate
                                text-[11px] text-gray-500
                              "
                            >
                              {item.description || "No description"}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* Language Code */}

                      <td className="px-5 py-4">

                        <span
                          className="
                            rounded-md border border-[#EACDBB]
                            bg-[#FFF3EB] px-3 py-1.5
                            text-xs font-semibold text-[#AD4719]
                          "
                        >
                          {item.languageCode}
                        </span>

                      </td>

                      {/* File Extension */}

                      <td className="px-5 py-4">

                        <code
                          className="
                            rounded-md bg-gray-100
                            px-3 py-1.5 text-xs
                            text-gray-700
                          "
                        >
                          {item.extension}
                        </code>

                      </td>

                      {/* Language Version */}

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {item.version}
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

                        <div className="flex items-center gap-2">

                          {/* Activate / Deactivate */}

                          <button
                            type="button"
                            role="switch"
                            aria-checked={item.status === "Active"}
                            aria-label={`Change status of ${item.languageName}`}
                            onClick={() => handleToggleStatus(item)}
                            title={
                              item.status === "Active"
                                ? "Deactivate Language"
                                : "Activate Language"
                            }
                            className={`
                              relative h-6 w-11 cursor-pointer
                              rounded-full transition-colors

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
                                h-5 w-5 rounded-full bg-white
                                shadow-sm transition-transform

                                ${
                                  item.status === "Active"
                                    ? "translate-x-5"
                                    : "translate-x-0"
                                }
                              `}
                            />

                          </button>

                          {/* Edit */}

                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            title="Edit Language"
                            aria-label={`Edit ${item.languageName}`}
                            className={`
                              ${actionButton}
                              text-[#AD4719]
                              hover:border-[#EACDBB]
                              hover:bg-[#FFF3EB]
                            `}
                          >
                            <FiEdit2 size={15} />
                          </button>

                          {/* Delete */}

                          <button
                            type="button"
                            onClick={() => handleDelete(item)}
                            title="Delete Language"
                            aria-label={`Delete ${item.languageName}`}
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
                  );
                })

              ) : (

                /* ================= EMPTY STATE ================= */

                <tr>

                  <td colSpan={7} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16 items-center
                          justify-center rounded-2xl
                          bg-[#FFF3EB] text-[#AD4719]
                        "
                      >
                        <FiCode size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Languages Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">

                        {languages.length === 0
                          ? "Add a programming language to get started."
                          : "No languages match your search or filter."}

                      </p>

                      <button
                        type="button"
                        onClick={
                          languages.length === 0
                            ? handleAdd
                            : clearFilters
                        }
                        className="
                          mt-4 cursor-pointer text-sm
                          font-medium text-[#AD4719]
                          hover:underline
                        "
                      >

                        {languages.length === 0
                          ? "Add Language"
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

            Showing {filteredLanguages.length} of{" "}
            {languages.length} programming languages

          </p>

        </div>

      </section>

      {/* ================= ADD / EDIT LANGUAGE MODAL ================= */}

      {showModal && (

        <div className={modalOverlay} onClick={handleCloseModal}>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-modal-title"
            className="
              w-full max-w-[600px] max-h-[90vh]
             overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200
              bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="language-modal-title"
                  className="text-xl font-bold text-gray-800"
                >

                  {editingId !== null
                    ? "Edit Programming Language"
                    : "Add Programming Language"}

                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter programming language configuration details.
                </p>

              </div>

              <button
                type="button"
                onClick={handleCloseModal}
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

            {/* ================= LANGUAGE FORM ================= */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 p-6"
            >

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Language Name */}

                <div>

                  <label
                    htmlFor="languageName"
                    className={labelStyle}
                  >
                    Language Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="languageName"
                    type="text"
                    name="languageName"
                    value={formData.languageName}
                    onChange={handleChange}
                    placeholder="e.g. Python"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* Language Code */}

                <div>

                  <label
                    htmlFor="languageCode"
                    className={labelStyle}
                  >
                    Language Code <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="languageCode"
                    type="text"
                    name="languageCode"
                    value={formData.languageCode}
                    onChange={handleChange}
                    placeholder="e.g. PYTHON"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* File Extension */}

                <div>

                  <label
                    htmlFor="extension"
                    className={labelStyle}
                  >
                    File Extension <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="extension"
                    type="text"
                    name="extension"
                    value={formData.extension}
                    onChange={handleChange}
                    placeholder="e.g. .py"
                    className={inputStyle}
                    required
                  />

                </div>

                {/* Language Version */}

                <div>

                  <label
                    htmlFor="version"
                    className={labelStyle}
                  >
                    Version <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="version"
                    type="text"
                    name="version"
                    value={formData.version}
                    onChange={handleChange}
                    placeholder="e.g. 3.11"
                    className={inputStyle}
                    required
                  />

                </div>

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
                  placeholder="Enter programming language description"
                  rows={4}
                  className={`${inputStyle} resize-none`}
                />

              </div>

              {/* Status */}

              <div>

                <label
                  htmlFor="status"
                  className={labelStyle}
                >
                  Language Status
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
                  className={cancelButton}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={primaryButton}
                >

                  {editingId !== null
                    ? "Update Language"
                    : "Add Language"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}

        {showDeleteModal && selectedLanguage && (

          <div
            className={modalOverlay}
            onClick={cancelDelete}
          >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-language-title"
            className="
              w-full max-w-[430px]
              max-h-[90vh] overflow-y-auto hide-scrollbar
              rounded-2xl border border-gray-200
              bg-white p-6 shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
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
              id="delete-language-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Programming Language
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to delete{" "}

              <strong className="text-gray-800">
                {selectedLanguage.languageName}
              </strong>

              ?

            </p>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              This will remove the language from the supported
              programming languages list.
            </p>

            {/* Delete Buttons */}

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={cancelDelete}
                className={cancelButton}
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
                Delete Language
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManageLanguages;