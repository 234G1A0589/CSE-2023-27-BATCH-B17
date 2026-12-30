import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiPlus,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiX,
  FiBookOpen,
  FiCode,
  FiCheckCircle,
  FiXCircle,
  FiChevronRight,
  FiAlertTriangle,
} from "react-icons/fi";

// ================= DUMMY LANGUAGES =================

const languages = [
  { id: 1, name: "Python", code: "PYTHON" },
  { id: 2, name: "Java", code: "JAVA" },
  { id: 3, name: "C", code: "C" },
];

// ================= DUMMY TOPICS =================

const initialTopics = [
  {
    id: 1,
    topicName: "Variables and Data Types",
    language: "PYTHON",
    difficulty: "Easy",
    description: "Python variables and fundamental data types.",
    status: "Active",
    createdAt: "10/11/2026",
  },
  {
    id: 2,
    topicName: "Loops and Conditions",
    language: "PYTHON",
    difficulty: "Easy",
    description: "Conditional statements and looping concepts.",
    status: "Active",
    createdAt: "12/11/2026",
  },
  {
    id: 3,
    topicName: "Searching and Sorting",
    language: "PYTHON",
    difficulty: "Medium",
    description: "Searching algorithms and sorting techniques.",
    status: "Active",
    createdAt: "15/11/2026",
  },
  {
    id: 4,
    topicName: "Object-Oriented Programming",
    language: "JAVA",
    difficulty: "Medium",
    description: "Classes, objects, inheritance and polymorphism.",
    status: "Active",
    createdAt: "18/11/2026",
  },
  {
    id: 5,
    topicName: "Collections Framework",
    language: "JAVA",
    difficulty: "Hard",
    description: "Lists, sets, maps and collection operations.",
    status: "Active",
    createdAt: "20/11/2026",
  },
  {
    id: 6,
    topicName: "Arrays and Strings",
    language: "C",
    difficulty: "Easy",
    description: "Array operations and string manipulation.",
    status: "Active",
    createdAt: "22/11/2026",
  },
  {
    id: 7,
    topicName: "Pointers and Memory Management",
    language: "C",
    difficulty: "Hard",
    description: "Pointers, addresses and dynamic memory allocation.",
    status: "Inactive",
    createdAt: "25/11/2026",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  topicName: "",
  language: "",
  difficulty: "Easy",
  description: "",
  status: "Active",
};

// ================= COMPONENT =================

const ManageTopics = () => {

  // ================= STATES =================

  const [topics, setTopics] = useState(initialTopics);

  const [search, setSearch] = useState("");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [difficultyFilter, setDifficultyFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [editingId, setEditingId] =
    useState(null);

  const [selectedTopic, setSelectedTopic] =
    useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  // ================= STATISTICS =================

  const totalTopics = topics.length;

  const activeTopics = topics.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveTopics = topics.filter(
    (item) => item.status === "Inactive"
  ).length;

  const coveredLanguages = new Set(
    topics.map((item) => item.language)
  ).size;

  const stats = [
    {
      title: "Total Topics",
      value: totalTopics,
      icon: FiBookOpen,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Languages Covered",
      value: coveredLanguages,
      icon: FiCode,
      background: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Active Topics",
      value: activeTopics,
      icon: FiCheckCircle,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Inactive Topics",
      value: inactiveTopics,
      icon: FiXCircle,
      background: "bg-red-50",
      color: "text-red-500",
    },
  ];

  // ================= GET LANGUAGE NAME =================

  const getLanguageName = (code) => {
    return (
      languages.find((item) => item.code === code)?.name ||
      code
    );
  };

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= ADD TOPIC =================

  const handleAdd = () => {

    setEditingId(null);

    setFormData(initialForm);

    setShowModal(true);
  };

  // ================= EDIT TOPIC =================

  const handleEdit = (item) => {

    setEditingId(item.id);

    setFormData({
      topicName: item.topicName,
      language: item.language,
      difficulty: item.difficulty,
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

  // ================= ADD / UPDATE TOPIC =================

  const handleSubmit = (e) => {

    e.preventDefault();

    const topicName = formData.topicName.trim();

    const description = formData.description.trim();

    // Required Field Validation

    if (
      !topicName ||
      !formData.language ||
      !formData.difficulty
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    // Duplicate Topic Validation

    const duplicate = topics.some(
      (item) =>
        item.topicName.toLowerCase() ===
          topicName.toLowerCase() &&
        item.language === formData.language &&
        item.id !== editingId
    );

    if (duplicate) {

      toast.warning(
        "This topic already exists for the selected language."
      );

      return;
    }

    const topicData = {
      topicName,
      language: formData.language,
      difficulty: formData.difficulty,
      description,
      status: formData.status,
    };

    if (editingId !== null) {

      // Update Existing Topic

      setTopics((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...topicData }
            : item
        )
      );

      toast.success("Topic updated successfully.");

    } else {

      // Add New Topic

      const newTopic = {
        id: crypto.randomUUID(),
        ...topicData,
        createdAt: new Date().toLocaleDateString("en-IN"),
      };

      setTopics((prev) => [
        ...prev,
        newTopic,
      ]);

      toast.success("Topic added successfully.");
    }

    handleCloseModal();
  };

  // ================= ACTIVATE / DEACTIVATE =================

  const handleToggleStatus = (item) => {

    const newStatus =
      item.status === "Active"
        ? "Inactive"
        : "Active";

    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === item.id
          ? {
              ...topic,
              status: newStatus,
            }
          : topic
      )
    );

    if (newStatus === "Active") {

      toast.success("Topic activated successfully.");

    } else {

      toast.info("Topic deactivated successfully.");
    }
  };

  // ================= DELETE TOPIC =================

  const handleDelete = (item) => {

    setSelectedTopic(item);

    setShowDeleteModal(true);
  };

  const confirmDelete = () => {

    if (!selectedTopic) return;

    setTopics((prev) =>
      prev.filter(
        (item) => item.id !== selectedTopic.id
      )
    );

    toast.success("Topic deleted successfully.");

    setSelectedTopic(null);

    setShowDeleteModal(false);
  };

  const cancelDelete = () => {

    setSelectedTopic(null);

    setShowDeleteModal(false);
  };

  // ================= SEARCH AND FILTER =================

  const filteredTopics = topics.filter((item) => {

    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      item.topicName.toLowerCase().includes(searchValue) ||
      item.description.toLowerCase().includes(searchValue) ||
      getLanguageName(item.language)
        .toLowerCase()
        .includes(searchValue);

    const matchesLanguage =
      languageFilter === "All" ||
      item.language === languageFilter;

    const matchesDifficulty =
      difficultyFilter === "All" ||
      item.difficulty === difficultyFilter;

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return (
      matchesSearch &&
      matchesLanguage &&
      matchesDifficulty &&
      matchesStatus
    );
  });

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");

    setLanguageFilter("All");

    setDifficultyFilter("All");

    setStatusFilter("All");
  };

  // ================= DIFFICULTY STYLES =================

  const difficultyStyles = {
    Easy: "bg-green-50 text-green-700",
    Medium: "bg-amber-50 text-amber-700",
    Hard: "bg-red-50 text-red-600",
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
          Manage Topics
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Manage Topics
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Organize programming topics and difficulty levels
            for coding assessments.
          </p>

        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={primaryButton}
        >
          <FiPlus size={18} />

          Add Topic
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

                  <p className="text-sm text-gray-500">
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

      {/* ================= LANGUAGE WISE SUMMARY ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

        {languages.map((language) => {

          const languageTopics = topics.filter(
            (item) => item.language === language.code
          );

          const activeCount = languageTopics.filter(
            (item) => item.status === "Active"
          ).length;

          return (

            <button
              type="button"
              key={language.id}
              onClick={() => {
                clearFilters();
                setLanguageFilter(language.code);
              }}
              className={`
                cursor-pointer rounded-xl border
                p-4 text-left transition-all

                ${
                  languageFilter === language.code
                    ? "border-[#EACDBB] bg-[#FFF8F3]"
                    : "border-gray-200 bg-white hover:border-[#EACDBB]"
                }
              `}
            >

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div
                    className="
                      flex h-10 w-10 items-center
                      justify-center rounded-lg
                      bg-[#FFF3EB] text-[#AD4719]
                    "
                  >
                    <FiCode size={19} />
                  </div>

                  <div>

                    <h3 className="text-sm font-semibold text-gray-800">
                      {language.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {activeCount} active topics
                    </p>

                  </div>

                </div>

                <span className="text-2xl font-bold text-[#AD4719]">
                  {languageTopics.length}
                </span>

              </div>

            </button>

          );
        })}

      </div>

      {/* ================= TOPICS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* ================= TABLE HEADER ================= */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Programming Topics
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Manage available topics for question generation
            and assessments.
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
                placeholder="Search programming topics..."
                aria-label="Search programming topics"
                className={`${inputStyle} pl-10`}
              />

            </div>

            {/* Language Filter */}

            <select
              value={languageFilter}
              onChange={(e) =>
                setLanguageFilter(e.target.value)
              }
              aria-label="Filter language"
              className={filterStyle}
            >

              <option value="All">
                All Languages
              </option>

              {languages.map((item) => (
                <option key={item.id} value={item.code}>
                  {item.name}
                </option>
              ))}

            </select>

            {/* Difficulty Filter */}

            <select
              value={difficultyFilter}
              onChange={(e) =>
                setDifficultyFilter(e.target.value)
              }
              aria-label="Filter difficulty"
              className={filterStyle}
            >

              <option value="All">All Difficulty</option>

              <option value="Easy">Easy</option>

              <option value="Medium">Medium</option>

              <option value="Hard">Hard</option>

            </select>

            {/* Status Filter */}

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              aria-label="Filter status"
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

                {[
                  "S.No",
                  "Topic Name",
                  "Language",
                  "Difficulty",
                  "Created Date",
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

              {filteredTopics.length > 0 ? (

                filteredTopics.map((item, index) => (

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

                    {/* Topic Name */}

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
                          <FiBookOpen size={19} />
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.topicName}
                          </p>

                          <p
                            title={item.description}
                            className="
                              mt-1 max-w-[240px] truncate
                              text-[11px] text-gray-500
                            "
                          >
                            {item.description || "No description"}
                          </p>

                        </div>

                      </div>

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
                        {getLanguageName(item.language)}
                      </span>

                    </td>

                    {/* Difficulty */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${difficultyStyles[item.difficulty]}
                        `}
                      >
                        {item.difficulty}
                      </span>

                    </td>

                    {/* Created Date */}

                    <td className="px-5 py-4 text-xs text-gray-600">
                      {item.createdAt}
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

                        {/* Status Toggle */}

                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.status === "Active"}
                          aria-label={`Change status of ${item.topicName}`}
                          onClick={() =>
                            handleToggleStatus(item)
                          }
                          title={
                            item.status === "Active"
                              ? "Deactivate Topic"
                              : "Activate Topic"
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
                              h-5 w-5 rounded-full
                              bg-white shadow-sm
                              transition-transform

                              ${
                                item.status === "Active"
                                  ? "translate-x-5"
                                  : "translate-x-0"
                              }
                            `}
                          />

                        </button>

                        {/* Edit Topic */}

                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit Topic"
                          aria-label={`Edit ${item.topicName}`}
                          className={`
                            ${actionButton}
                            text-[#AD4719]
                            hover:border-[#EACDBB]
                            hover:bg-[#FFF3EB]
                          `}
                        >
                          <FiEdit2 size={15} />
                        </button>

                        {/* Delete Topic */}

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Delete Topic"
                          aria-label={`Delete ${item.topicName}`}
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
                        <FiBookOpen size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Topics Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">

                        {topics.length === 0
                          ? "Add your first programming topic."
                          : "No topics match your search or filters."}

                      </p>

                      <button
                        type="button"
                        onClick={
                          topics.length === 0
                            ? handleAdd
                            : clearFilters
                        }
                        className="
                          mt-4 cursor-pointer text-sm
                          font-medium text-[#AD4719]
                          hover:underline
                        "
                      >

                        {topics.length === 0
                          ? "Add Topic"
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

            Showing {filteredTopics.length} of{" "}
            {topics.length} topics

          </p>

        </div>

      </section>

      {/* ================= ADD / EDIT MODAL ================= */}

      {showModal && (

       <div
  className={modalOverlay}
  onClick={handleCloseModal}
>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="topic-modal-title"
            className="
              w-full max-w-[600px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="topic-modal-title"
                  className="text-xl font-bold text-gray-800"
                >

                  {editingId !== null
                    ? "Edit Programming Topic"
                    : "Add Programming Topic"}

                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter programming topic configuration details.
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

            {/* ================= TOPIC FORM ================= */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 p-6"
            >

              {/* Topic Name */}

              <div>

                <label
                  htmlFor="topicName"
                  className={labelStyle}
                >
                  Topic Name
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <input
                  id="topicName"
                  type="text"
                  name="topicName"
                  value={formData.topicName}
                  onChange={handleChange}
                  placeholder="e.g. Searching and Sorting"
                  className={inputStyle}
                  required
                />

              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* Programming Language */}

                <div>

                  <label
                    htmlFor="language"
                    className={labelStyle}
                  >
                    Programming Language
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <select
                    id="language"
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
                    className={`${inputStyle} cursor-pointer`}
                    required
                  >

                    <option value="">
                      Select Language
                    </option>

                    {languages.map((item) => (

                      <option
                        key={item.id}
                        value={item.code}
                      >
                        {item.name}
                      </option>

                    ))}

                  </select>

                </div>

                {/* Difficulty Level */}

                <div>

                  <label
                    htmlFor="difficulty"
                    className={labelStyle}
                  >
                    Difficulty Level
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <select
                    id="difficulty"
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleChange}
                    className={`${inputStyle} cursor-pointer`}
                    required
                  >

                    <option value="Easy">
                      Easy
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="Hard">
                      Hard
                    </option>

                  </select>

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
                  placeholder="Enter topic description"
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
                  Topic Status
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
                    ? "Update Topic"
                    : "Add Topic"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}

      {showDeleteModal && selectedTopic && (

        <div
          className={modalOverlay}
          onClick={cancelDelete}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-topic-title"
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
              id="delete-topic-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Topic
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to delete{" "}

              <strong className="text-gray-800">
                {selectedTopic.topicName}
              </strong>

              {" "}from{" "}

              <strong className="text-gray-800">
                {getLanguageName(selectedTopic.language)}
              </strong>

              ?

            </p>

            <p className="mt-2 text-xs text-gray-500">
              This will remove the topic from the programming
              topics list.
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
                Delete Topic
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManageTopics;