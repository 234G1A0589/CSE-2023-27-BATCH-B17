
import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiClipboard,
  FiPlus,
  FiSearch,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiX,
  FiClock,
  FiCheckCircle,
  FiFileText,
  FiChevronRight,
  FiAlertTriangle,
  FiCode,
  FiCheckSquare,
  FiInfo,
} from "react-icons/fi";

// ================= APPROVED QUESTIONS =================

const approvedQuestions = [
  {
    id: "QUE004",
    title: "Binary Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Medium",
    marks: 20,
    testCasesReady: true,
  },
  {
    id: "QUE006",
    title: "Balanced Brackets",
    language: "Java",
    topic: "Collections Framework",
    difficulty: "Hard",
    marks: 25,
    testCasesReady: false,
  },
  {
    id: "QUE007",
    title: "Maximum Element in Array",
    language: "C",
    topic: "Arrays and Strings",
    difficulty: "Easy",
    marks: 15,
    testCasesReady: false,
  },
  {
    id: "QUE008",
    title: "Linear Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Easy",
    marks: 20,
    testCasesReady: true,
  },
  {
    id: "QUE009",
    title: "Array Sum",
    language: "Python",
    topic: "Lists and Dictionaries",
    difficulty: "Easy",
    marks: 10,
    testCasesReady: true,
  },
  {
    id: "QUE010",
    title: "Student Class Implementation",
    language: "Java",
    topic: "Object-Oriented Programming",
    difficulty: "Medium",
    marks: 20,
    testCasesReady: true,
  },
  {
    id: "QUE011",
    title: "Reverse a String",
    language: "C",
    topic: "Arrays and Strings",
    difficulty: "Easy",
    marks: 15,
    testCasesReady: true,
  },
  {
    id: "QUE012",
    title: "Even or Odd Number",
    language: "Python",
    topic: "Loops and Conditions",
    difficulty: "Easy",
    marks: 10,
    testCasesReady: true,
  },
];

// ================= DUMMY ASSESSMENTS =================

const initialAssessments = [
  {
    id: "ASM006",
    title: "Python Data Structures",
    description: "Evaluate fundamental Python programming skills.",
    language: "Python",
    difficulty: "Medium",
    duration: 60,
    questionIds: ["QUE004", "QUE008", "QUE009"],
    instructions: "Attempt all questions. Read the input and output formats carefully.",
    status: "Ready",
    createdAt: "01/12/2026",
  },
  {
    id: "ASM007",
    title: "Searching and Sorting Practice",
    description: "Assess student understanding of searching algorithms.",
    language: "Python",
    difficulty: "Medium",
    duration: 45,
    questionIds: ["QUE004", "QUE008"],
    instructions: "Submit your solutions within the given duration.",
    status: "Draft",
    createdAt: "01/12/2026",
  },
  {
    id: "ASM008",
    title: "Java OOP Practice",
    description: "Evaluate object-oriented programming concepts.",
    language: "Java",
    difficulty: "Medium",
    duration: 30,
    questionIds: ["QUE010"],
    instructions: "Follow the specified class structure.",
    status: "Draft",
    createdAt: "01/12/2026",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  title: "",
  description: "",
  language: "",
  difficulty: "Easy",
  duration: "60",
  questionIds: [],
  instructions: "",
};

// ================= MAIN COMPONENT =================

const CreateAssessment = () => {

  // ================= STATES =================

  const [assessments, setAssessments] =
    useState(initialAssessments);

  const [search, setSearch] = useState("");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showFormModal, setShowFormModal] =
    useState(false);

  const [editingId, setEditingId] =
    useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  const [questionSearch, setQuestionSearch] =
    useState("");

  const [questionDifficulty, setQuestionDifficulty] =
    useState("All");

  const [selectedAssessment, setSelectedAssessment] =
    useState(null);

  const [deleteAssessment, setDeleteAssessment] =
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

  // ================= GET QUESTION DETAILS =================

  const getQuestions = (questionIds) => {
    return approvedQuestions.filter((question) =>
      questionIds.includes(question.id)
    );
  };

  // ================= CALCULATE TOTAL MARKS =================

  const getTotalMarks = (questionIds) => {
    return getQuestions(questionIds).reduce(
      (total, question) => total + question.marks,
      0
    );
  };

  const selectedQuestions =
    getQuestions(formData.questionIds);

  const totalMarks =
    getTotalMarks(formData.questionIds);

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Total Assessments",
      value: assessments.length,
      icon: FiClipboard,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Draft Assessments",
      value: assessments.filter(
        (item) => item.status === "Draft"
      ).length,
      icon: FiFileText,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Ready for Assignment",
      value: assessments.filter(
        (item) => item.status === "Ready"
      ).length,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Available Questions",
      value: approvedQuestions.filter(
        (question) => question.testCasesReady
      ).length,
      icon: FiCode,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
  ];

  // ================= BADGE STYLES =================

  const getDifficultyStyle = (difficulty) => {

    if (difficulty === "Easy") {
      return "bg-green-50 text-green-700";
    }

    if (difficulty === "Medium") {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-red-50 text-red-600";
  };

  const getStatusStyle = (status) => {
    return status === "Ready"
      ? "bg-green-50 text-green-700"
      : "bg-amber-50 text-amber-700";
  };

  // ================= OPEN CREATE MODAL =================

  const handleCreate = () => {

    setEditingId(null);

    setFormData({
      ...initialForm,
      questionIds: [],
    });

    setQuestionSearch("");

    setQuestionDifficulty("All");

    setShowFormModal(true);
  };

  // ================= OPEN EDIT MODAL =================

  const handleEdit = (assessment) => {

    setEditingId(assessment.id);

    setFormData({
      title: assessment.title,
      description: assessment.description,
      language: assessment.language,
      difficulty: assessment.difficulty,
      duration: String(assessment.duration),
      questionIds: [...assessment.questionIds],
      instructions: assessment.instructions,
    });

    setQuestionSearch("");

    setQuestionDifficulty("All");

    setShowFormModal(true);
  };

  // ================= CLOSE FORM MODAL =================

  const closeFormModal = () => {

    setShowFormModal(false);

    setEditingId(null);

    setFormData({
      ...initialForm,
      questionIds: [],
    });

    setQuestionSearch("");

    setQuestionDifficulty("All");
  };

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {

    const { name, value } = e.target;

    if (name === "language") {

      if (value === formData.language) return;

      if (formData.questionIds.length > 0) {
        toast.info(
          "Question selection cleared because the language changed."
        );
      }

      setFormData((prev) => ({
        ...prev,
        language: value,
        questionIds: [],
      }));

      setQuestionSearch("");

      setQuestionDifficulty("All");

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= SELECT QUESTION =================

  const toggleQuestion = (question) => {

    if (!question.testCasesReady) {

      toast.warning(
        "Complete the test case configuration before selecting this question."
      );

      return;
    }

    if (question.language !== formData.language) {

      toast.warning(
        "Select a question matching the assessment language."
      );

      return;
    }

    setFormData((prev) => ({
      ...prev,
      questionIds: prev.questionIds.includes(question.id)
        ? prev.questionIds.filter(
            (id) => id !== question.id
          )
        : [...prev.questionIds, question.id],
    }));
  };

  // ================= FILTER AVAILABLE QUESTIONS =================

  const filteredQuestions = approvedQuestions.filter(
    (question) => {

      const searchValue =
        questionSearch.trim().toLowerCase();

      const matchesLanguage =
        question.language === formData.language;

      const matchesDifficulty =
        questionDifficulty === "All" ||
        question.difficulty === questionDifficulty;

      const matchesSearch =
        question.title.toLowerCase().includes(searchValue) ||
        question.topic.toLowerCase().includes(searchValue) ||
        question.id.toLowerCase().includes(searchValue);

      return (
        matchesLanguage &&
        matchesDifficulty &&
        matchesSearch
      );
    }
  );

  // ================= SELECT ALL QUESTIONS =================

  const selectAllQuestions = () => {

    const availableIds = filteredQuestions
      .filter((question) => question.testCasesReady)
      .map((question) => question.id);

    if (availableIds.length === 0) {

      toast.warning("No eligible questions available.");

      return;
    }

    setFormData((prev) => ({
      ...prev,
      questionIds: [
        ...new Set([
          ...prev.questionIds,
          ...availableIds,
        ]),
      ],
    }));
  };

  // ================= CLEAR SELECTED QUESTIONS =================

  const clearSelectedQuestions = () => {

    setFormData((prev) => ({
      ...prev,
      questionIds: [],
    }));
  };

  // ================= SAVE ASSESSMENT =================

  const handleSave = (status) => {

    const title = formData.title.trim();

    const description =
      formData.description.trim();

    const instructions =
      formData.instructions.trim();

    const duration =
      Number(formData.duration);

    if (!title || !formData.language) {

      toast.error(
        "Enter the assessment title and select a language."
      );

      return;
    }

    if (!description) {

      toast.error(
        "Enter the assessment description."
      );

      return;
    }

    if (
      !Number.isInteger(duration) ||
      duration < 10 ||
      duration > 180
    ) {

      toast.error(
        "Duration must be between 10 and 180 minutes."
      );

      return;
    }

    const duplicateTitle = assessments.some(
      (item) =>
        item.title.toLowerCase() ===
          title.toLowerCase() &&
        item.id !== editingId
    );

    if (duplicateTitle) {

      toast.warning(
        "An assessment with this title already exists."
      );

      return;
    }

    const validQuestions = getQuestions(
      formData.questionIds
    );

    const invalidSelection =
      validQuestions.length !==
        formData.questionIds.length ||
      validQuestions.some(
        (question) =>
          !question.testCasesReady ||
          question.language !== formData.language
      );

    if (invalidSelection) {

      toast.error(
        "Remove unavailable or invalid questions."
      );

      return;
    }

    // Ready assessment validation

    if (status === "Ready") {

      if (validQuestions.length === 0) {

        toast.error(
          "Select at least one approved question."
        );

        return;
      }

      if (!instructions) {

        toast.error(
          "Enter the assessment instructions."
        );

        return;
      }
    }

    const assessmentData = {
      title,
      description,
      language: formData.language,
      difficulty: formData.difficulty,
      duration,
      questionIds: [...formData.questionIds],
      instructions,
      status,
    };

    if (editingId !== null) {

      setAssessments((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...assessmentData }
            : item
        )
      );

      toast.success(
        "Assessment updated successfully."
      );

    } else {

      setAssessments((prev) => {

        const maxId = Math.max(
          8,
          ...prev.map(
            (item) =>
              Number(item.id.replace("ASM", "")) || 0
          )
        );

        return [
          ...prev,
          {
            id: `ASM${String(maxId + 1).padStart(3, "0")}`,
            ...assessmentData,
            createdAt:
              new Date().toLocaleDateString("en-GB"),
          },
        ];
      });

      toast.success(
        status === "Ready"
          ? "Assessment created and ready for assignment."
          : "Assessment saved as draft."
      );
    }

    closeFormModal();
  };

  // ================= DELETE ASSESSMENT =================

  const confirmDelete = () => {

    if (!deleteAssessment) return;

    setAssessments((prev) =>
      prev.filter(
        (item) => item.id !== deleteAssessment.id
      )
    );

    toast.success(
      "Assessment deleted successfully."
    );

    setDeleteAssessment(null);
  };

  // ================= SEARCH AND FILTER =================

  const filteredAssessments = assessments.filter(
    (item) => {

      const searchValue =
        search.trim().toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchValue) ||
        item.id.toLowerCase().includes(searchValue) ||
        item.language.toLowerCase().includes(searchValue);

      const matchesLanguage =
        languageFilter === "All" ||
        item.language === languageFilter;

      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

      return (
        matchesSearch &&
        matchesLanguage &&
        matchesStatus
      );
    }
  );

  const clearFilters = () => {

    setSearch("");

    setLanguageFilter("All");

    setStatusFilter("All");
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
          Create Assessment
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Create Assessment
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create and manage coding assessments using approved questions.
          </p>

        </div>

        <button
          type="button"
          onClick={handleCreate}
          className={primaryButton}
        >

          <FiPlus size={18} />

          Create Assessment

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
                    flex h-12 w-12 shrink-0
                    items-center justify-center rounded-xl
                    ${item.color} ${item.background}
                  `}
                >
                  <Icon size={23} />
                </div>

              </div>

            </div>

          );

        })}

      </div>

      {/* ================= INFORMATION ================= */}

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
            Assessment Creation Guidelines
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Select approved questions with completed test case
            configurations. Total marks are calculated automatically.
            Save incomplete assessments as drafts or mark completed
            assessments as ready for student assignment.
          </p>

        </div>

      </div>

      {/* ================= ASSESSMENTS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Manage Assessments
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            View, update and manage your coding assessments.
          </p>

          {/* ================= SEARCH AND FILTERS ================= */}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            <div className="relative min-w-[220px] flex-1">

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

            <select
              value={languageFilter}
              onChange={(e) =>
                setLanguageFilter(e.target.value)
              }
              aria-label="Filter by language"
              className="
                min-w-[150px] cursor-pointer rounded-lg
                border border-gray-200 bg-white
                px-4 py-3 text-sm text-gray-600 outline-none
                focus:border-[#AD4719]
              "
            >

              <option value="All">All Languages</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="C">C</option>

            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              aria-label="Filter by status"
              className="
                min-w-[150px] cursor-pointer rounded-lg
                border border-gray-200 bg-white
                px-4 py-3 text-sm text-gray-600 outline-none
                focus:border-[#AD4719]
              "
            >

              <option value="All">All Status</option>
              <option value="Draft">Draft</option>
              <option value="Ready">Ready</option>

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

        {/* ================= TABLE ================= */}

        <div className="overflow-x-auto codedex-sidebar-scroll">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Assessment",
                  "Language",
                  "Difficulty",
                  "Questions",
                  "Marks",
                  "Duration",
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

                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4">

                      <p className="font-semibold text-gray-800">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {item.id}
                      </p>

                    </td>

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

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${getDifficultyStyle(item.difficulty)}
                        `}
                      >
                        {item.difficulty}
                      </span>

                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.questionIds.length}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-700">
                      {getTotalMarks(item.questionIds)}
                    </td>

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2 text-gray-600">

                        <FiClock size={15} />

                        {item.duration} min

                      </div>

                    </td>

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${getStatusStyle(item.status)}
                        `}
                      >
                        {item.status}
                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          onClick={() =>
                            setSelectedAssessment(item)
                          }
                          title="View Assessment"
                          aria-label={`View ${item.title}`}
                          className={`
                            ${actionButton}
                            text-blue-600 hover:bg-blue-50
                            hover:border-blue-200
                          `}
                        >
                          <FiEye size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit Assessment"
                          aria-label={`Edit ${item.title}`}
                          className={`
                            ${actionButton}
                            text-[#AD4719] hover:bg-[#FFF3EB]
                            hover:border-[#EACDBB]
                          `}
                        >
                          <FiEdit2 size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setDeleteAssessment(item)
                          }
                          title="Delete Assessment"
                          aria-label={`Delete ${item.title}`}
                          className={`
                            ${actionButton}
                            text-red-500 hover:bg-red-50
                            hover:border-red-200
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

                  <td colSpan={9} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16 items-center
                          justify-center rounded-2xl
                          bg-[#FFF3EB] text-[#AD4719]
                        "
                      >
                        <FiClipboard size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Assessments Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Create a new assessment or change your filters.
                      </p>

                      <button
                        type="button"
                        onClick={
                          assessments.length === 0
                            ? handleCreate
                            : clearFilters
                        }
                        className="
                          mt-4 cursor-pointer text-sm
                          font-semibold text-[#AD4719]
                          hover:underline
                        "
                      >
                        {assessments.length === 0
                          ? "Create Assessment"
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
            Showing {filteredAssessments.length} of{" "}
            {assessments.length} assessments
          </p>

        </div>

      </section>

      {/* ================= CREATE / EDIT ASSESSMENT MODAL ================= */}

      {showFormModal && (

        <div
          className={modalOverlay}
          onClick={closeFormModal}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="assessment-form-title"
            className="
              w-full max-w-[1000px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="assessment-form-title"
                  className="text-xl font-bold text-gray-800"
                >

                  {editingId
                    ? "Edit Assessment"
                    : "Create New Assessment"}

                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Configure assessment details and select coding questions.
                </p>

              </div>

              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Close assessment form"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>

            </div>

            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                handleSave("Ready");
              }}
              className="space-y-6 p-6"
            >

              {/* ================= BASIC INFORMATION ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  1. Basic Assessment Information
                </h3>

                <div className="space-y-5">

                  <div>

                    <label htmlFor="assessmentTitle" className={labelStyle}>
                      Assessment Title
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <input
                      id="assessmentTitle"
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter assessment title"
                      className={inputStyle}
                      maxLength={120}
                      required
                    />

                  </div>

                  <div>

                    <label htmlFor="assessmentDescription" className={labelStyle}>
                      Description
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <textarea
                      id="assessmentDescription"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Enter assessment description"
                      rows={3}
                      className={`${inputStyle} resize-none`}
                      required
                    />

                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

                    <div>

                      <label htmlFor="assessmentLanguage" className={labelStyle}>
                        Programming Language
                        <span className="ml-1 text-red-500">*</span>
                      </label>

                      <select
                        id="assessmentLanguage"
                        name="language"
                        value={formData.language}
                        onChange={handleChange}
                        className={`${inputStyle} cursor-pointer`}
                        required
                      >

                        <option value="">Select Language</option>
                        <option value="Python">Python</option>
                        <option value="Java">Java</option>
                        <option value="C">C</option>

                      </select>

                    </div>

                    <div>

                      <label htmlFor="assessmentDifficulty" className={labelStyle}>
                        Assessment Difficulty
                      </label>

                      <select
                        id="assessmentDifficulty"
                        name="difficulty"
                        value={formData.difficulty}
                        onChange={handleChange}
                        className={`${inputStyle} cursor-pointer`}
                      >

                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>

                      </select>

                    </div>

                    <div>

                      <label htmlFor="assessmentDuration" className={labelStyle}>
                        Duration (Minutes)
                        <span className="ml-1 text-red-500">*</span>
                      </label>

                      <input
                        id="assessmentDuration"
                        type="number"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        min={10}
                        max={180}
                        step={1}
                        className={inputStyle}
                        required
                      />

                    </div>

                  </div>

                </div>

              </section>

              {/* ================= QUESTION SELECTION ================= */}

              <section className="border-t border-gray-100 pt-6">

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  2. Select Coding Questions
                </h3>

                {!formData.language ? (

                  <div
                    className="
                      rounded-xl border border-dashed
                      border-gray-300 bg-gray-50
                      px-5 py-10 text-center
                    "
                  >

                    <FiCode
                      size={28}
                      className="mx-auto mb-3 text-gray-400"
                    />

                    <p className="text-sm font-medium text-gray-600">
                      Select a programming language first.
                    </p>

                  </div>

                ) : (

                  <div className="overflow-hidden rounded-xl border border-gray-200">

                    {/* Question Filters */}

                    <div className="flex flex-wrap gap-3 border-b border-gray-100 p-4">

                      <div className="relative min-w-[180px] flex-1">

                        <FiSearch
                          size={17}
                          className="
                            absolute left-3 top-1/2
                            -translate-y-1/2 text-gray-400
                          "
                        />

                        <input
                          type="text"
                          value={questionSearch}
                          onChange={(e) =>
                            setQuestionSearch(e.target.value)
                          }
                          placeholder="Search questions..."
                          aria-label="Search available questions"
                          className={`${inputStyle} pl-10`}
                        />

                      </div>

                      <select
                        value={questionDifficulty}
                        onChange={(e) =>
                          setQuestionDifficulty(e.target.value)
                        }
                        aria-label="Filter questions by difficulty"
                        className="
                          cursor-pointer rounded-lg
                          border border-gray-200 bg-white
                          px-3 py-2 text-sm text-gray-600
                          outline-none focus:border-[#AD4719]
                        "
                      >

                        <option value="All">All Difficulties</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>

                      </select>

                    </div>

                    {/* Selection Controls */}

                    <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFF8F3] px-4 py-3">

                      <p className="text-xs font-semibold text-[#AD4719]">
                        {formData.questionIds.length} questions selected
                      </p>

                      <div className="flex items-center gap-4">

                        <button
                          type="button"
                          onClick={selectAllQuestions}
                          className="
                            cursor-pointer text-xs font-semibold
                            text-[#AD4719] hover:underline
                          "
                        >
                          Select All
                        </button>

                        <button
                          type="button"
                          onClick={clearSelectedQuestions}
                          className="
                            cursor-pointer text-xs font-medium
                            text-gray-500 hover:text-red-600
                          "
                        >
                          Clear Selection
                        </button>

                      </div>

                    </div>

                    {/* ================= QUESTION LIST ================= */}

                    <div className="max-h-[330px] overflow-y-auto hide-scrollbar">

                      {filteredQuestions.length > 0 ? (

                        filteredQuestions.map((question) => {

                          const isSelected =
                            formData.questionIds.includes(question.id);

                          return (

                            <div
                              key={question.id}
                              className={`
                                flex flex-wrap items-center gap-4
                                border-b border-gray-100 p-4
                                transition-colors
                                ${isSelected ? "bg-[#FFF8F3]" : "bg-white"}
                              `}
                            >

                              <input
                                type="checkbox"
                                checked={isSelected}
                                disabled={!question.testCasesReady}
                                onChange={() => toggleQuestion(question)}
                                aria-label={`Select ${question.title}`}
                                className="
                                  h-4 w-4 cursor-pointer
                                  accent-[#AD4719]
                                  disabled:cursor-not-allowed
                                "
                              />

                              <div className="min-w-[180px] flex-1">

                                <p className="text-sm font-semibold text-gray-800">
                                  {question.title}
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                  {question.id} · {question.topic}
                                </p>

                                {!question.testCasesReady && (

                                  <p className="mt-1 text-[11px] text-amber-600">
                                    Test case configuration incomplete
                                  </p>

                                )}

                              </div>

                              <span
                                className={`
                                  rounded-full px-3 py-1
                                  text-[11px] font-medium
                                  ${getDifficultyStyle(question.difficulty)}
                                `}
                              >
                                {question.difficulty}
                              </span>

                              <span className="text-xs font-semibold text-gray-700">
                                {question.marks} Marks
                              </span>

                              {question.testCasesReady ? (

                                <FiCheckCircle
                                  size={18}
                                  className="text-green-600"
                                  title="Test cases configured"
                                />

                              ) : (

                                <FiAlertTriangle
                                  size={18}
                                  className="text-amber-500"
                                  title="Test cases incomplete"
                                />

                              )}

                            </div>

                          );

                        })

                      ) : (

                        <div className="px-5 py-10 text-center text-sm text-gray-500">
                          No matching questions found.
                        </div>

                      )}

                    </div>

                  </div>

                )}

              </section>

              {/* ================= ASSESSMENT SUMMARY ================= */}

              <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                <div className="mb-4 flex items-center gap-2">

                  <FiCheckSquare
                    size={18}
                    className="text-[#AD4719]"
                  />

                  <h3 className="text-sm font-semibold text-[#AD4719]">
                    Assessment Summary
                  </h3>

                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                  <div className="rounded-lg border border-[#F1DFD3] bg-white p-4">

                    <p className="text-xs text-gray-500">
                      Selected Questions
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                      {selectedQuestions.length}
                    </h3>

                  </div>

                  <div className="rounded-lg border border-[#F1DFD3] bg-white p-4">

                    <p className="text-xs text-gray-500">
                      Total Marks
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                      {totalMarks}
                    </h3>

                  </div>

                  <div className="rounded-lg border border-[#F1DFD3] bg-white p-4">

                    <p className="text-xs text-gray-500">
                      Total Duration
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                      {formData.duration || 0}
                      <span className="ml-1 text-sm font-medium">
                        min
                      </span>
                    </h3>

                  </div>

                </div>

              </section>

              {/* ================= INSTRUCTIONS ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  3. Assessment Instructions
                </h3>

                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  placeholder="Enter instructions students must follow during the assessment..."
                  aria-label="Assessment instructions"
                  rows={5}
                  className={`${inputStyle} resize-none`}
                />

                <p className="mt-2 text-xs text-gray-500">
                  Instructions are required before marking the
                  assessment as ready for assignment.
                </p>

              </section>

              {/* ================= FORM BUTTONS ================= */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeFormModal}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => handleSave("Draft")}
                  className={`
                    ${secondaryButton}
                    border-[#EACDBB] text-[#AD4719]
                    hover:bg-[#FFF3EB]
                  `}
                >

                  <FiFileText size={16} />

                  Save as Draft

                </button>

                <button
                  type="submit"
                  className={primaryButton}
                >

                  <FiCheckCircle size={17} />

                  {editingId
                    ? "Save & Mark Ready"
                    : "Create & Mark Ready"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= VIEW ASSESSMENT MODAL ================= */}

      {selectedAssessment && (

        <div
          className={modalOverlay}
          onClick={() => setSelectedAssessment(null)}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="assessment-details-title"
            className="
              w-full max-w-[850px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="assessment-details-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Assessment Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedAssessment.id}
                </p>

              </div>

              <button
                type="button"
                onClick={() => setSelectedAssessment(null)}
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

              {/* Assessment Heading */}

              <div
                className="
                  rounded-xl border border-[#EACDBB]
                  bg-[#FFF8F3] p-5
                "
              >

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <h3 className="text-xl font-bold text-gray-800">
                    {selectedAssessment.title}
                  </h3>

                  <span
                    className={`
                      rounded-full px-3 py-1.5
                      text-xs font-semibold
                      ${getStatusStyle(selectedAssessment.status)}
                    `}
                  >
                    {selectedAssessment.status}
                  </span>

                </div>

                <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">
                  {selectedAssessment.description}
                </p>

              </div>

              {/* Basic Details */}

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                {[
                  {
                    label: "Programming Language",
                    value: selectedAssessment.language,
                  },
                  {
                    label: "Difficulty",
                    value: selectedAssessment.difficulty,
                  },
                  {
                    label: "Duration",
                    value: `${selectedAssessment.duration} Minutes`,
                  },
                  {
                    label: "Total Questions",
                    value: selectedAssessment.questionIds.length,
                  },
                  {
                    label: "Total Marks",
                    value: getTotalMarks(
                      selectedAssessment.questionIds
                    ),
                  },
                  {
                    label: "Created Date",
                    value: selectedAssessment.createdAt,
                  },
                ].map((detail) => (

                  <div
                    key={detail.label}
                    className="rounded-lg border border-gray-200 bg-white p-4"
                  >

                    <p className="text-xs text-gray-500">
                      {detail.label}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-gray-800">
                      {detail.value}
                    </p>

                  </div>

                ))}

              </div>

              {/* Selected Questions */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Selected Coding Questions
                </h3>

                <div className="overflow-hidden rounded-xl border border-gray-200">

                  {getQuestions(
                    selectedAssessment.questionIds
                  ).length > 0 ? (

                    getQuestions(
                      selectedAssessment.questionIds
                    ).map((question, index) => (

                      <div
                        key={question.id}
                        className="
                          flex flex-wrap items-center
                          gap-3 border-b border-gray-100
                          p-4 last:border-b-0
                        "
                      >

                        <div
                          className="
                            flex h-9 w-9 shrink-0 items-center
                            justify-center rounded-lg
                            bg-[#FFF3EB] text-xs font-bold
                            text-[#AD4719]
                          "
                        >
                          {index + 1}
                        </div>

                        <div className="min-w-[150px] flex-1">

                          <p className="text-sm font-semibold text-gray-800">
                            {question.title}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {question.topic}
                          </p>

                        </div>

                        <span
                          className={`
                            rounded-full px-3 py-1
                            text-xs font-medium
                            ${getDifficultyStyle(question.difficulty)}
                          `}
                        >
                          {question.difficulty}
                        </span>

                        <span className="text-sm font-semibold text-[#AD4719]">
                          {question.marks} Marks
                        </span>

                      </div>

                    ))

                  ) : (

                    <p className="p-6 text-center text-sm text-gray-500">
                      No questions selected.
                    </p>

                  )}

                </div>

              </section>

              {/* Assessment Instructions */}

              <section>

                <h3 className="mb-3 text-sm font-semibold text-gray-800">
                  Assessment Instructions
                </h3>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">

                  <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">

                    {selectedAssessment.instructions ||
                      "No instructions provided."}

                  </p>

                </div>

              </section>

              {/* Footer */}

              <div className="flex justify-end border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => setSelectedAssessment(null)}
                  className={secondaryButton}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}

      {deleteAssessment && (

        <div
          className={modalOverlay}
          onClick={() => setDeleteAssessment(null)}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-assessment-title"
            className="
              w-full max-w-[430px] max-h-[90vh]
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
              id="delete-assessment-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Assessment
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to delete{" "}

              <strong className="text-gray-800">
                {deleteAssessment.title}
              </strong>

              ?

            </p>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              This assessment will be removed from the assessment list.
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setDeleteAssessment(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="
                  cursor-pointer rounded-lg bg-red-600
                  px-5 py-2.5 text-sm font-semibold
                  text-white transition-all hover:bg-red-700
                "
              >
                Delete Assessment
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
};

export default CreateAssessment;
