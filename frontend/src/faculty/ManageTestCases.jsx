import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCode,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiLayers,
  FiSearch,
  FiX,
  FiChevronRight,
  FiSave,
  FiAlertTriangle,
  FiClock,
  FiCpu,
  FiInfo,
  FiBookOpen,
  FiTarget,
} from "react-icons/fi";

// ================= APPROVED QUESTIONS =================

const approvedQuestions = [
  {
    id: "QUE004",
    title: "Implement Binary Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Medium",
    marks: 20,
    problemStatement:
      "Given a sorted array of distinct integers and a target value, implement binary search to find the zero-based index of the target. Print -1 if the target is unavailable.",
    inputFormat:
      "The first line contains N. The second line contains N sorted integers. The third line contains the target.",
    outputFormat:
      "Print the zero-based index or -1.",
    constraints:
      "1 <= N <= 100000\nArray elements are distinct and sorted.",
  },
  {
    id: "QUE006",
    title: "Check Balanced Parentheses",
    language: "Java",
    topic: "Collections Framework",
    difficulty: "Hard",
    marks: 25,
    problemStatement:
      "Given a string containing brackets, determine whether all brackets are correctly balanced.",
    inputFormat:
      "A single line containing parentheses, square brackets and curly braces.",
    outputFormat:
      "Print Valid or Invalid.",
    constraints:
      "1 <= String Length <= 10000",
  },
  {
    id: "QUE007",
    title: "Find Maximum Array Element",
    language: "C",
    topic: "Arrays and Strings",
    difficulty: "Easy",
    marks: 15,
    problemStatement:
      "Given an integer array, find its maximum element.",
    inputFormat:
      "The first line contains N. The second line contains N integers.",
    outputFormat:
      "Print the maximum element.",
    constraints:
      "1 <= N <= 1000\n-10000 <= arr[i] <= 10000",
  },
];

// ================= DUMMY TEST CASES =================

const initialTestCases = [
  {
    id: "TC001",
    questionId: "QUE004",
    name: "Basic Search",
    input: "5\n10 20 30 40 50\n40",
    expectedOutput: "3",
    explanation: "The target is located at index 3.",
    visibility: "Public",
    marks: 5,
    timeLimit: 2,
    memoryLimit: 128,
    status: "Active",
  },
  {
    id: "TC002",
    questionId: "QUE004",
    name: "Target Not Found",
    input: "5\n10 20 30 40 50\n70",
    expectedOutput: "-1",
    explanation: "The target is not available.",
    visibility: "Hidden",
    marks: 5,
    timeLimit: 2,
    memoryLimit: 128,
    status: "Active",
  },
  {
    id: "TC003",
    questionId: "QUE004",
    name: "Single Element",
    input: "1\n25\n25",
    expectedOutput: "0",
    explanation: "The only element matches the target.",
    visibility: "Hidden",
    marks: 5,
    timeLimit: 2,
    memoryLimit: 128,
    status: "Active",
  },
  {
    id: "TC004",
    questionId: "QUE004",
    name: "Negative Numbers",
    input: "5\n-50 -30 -10 0 20\n-30",
    expectedOutput: "1",
    explanation: "The target is located at index 1.",
    visibility: "Hidden",
    marks: 5,
    timeLimit: 2,
    memoryLimit: 128,
    status: "Active",
  },
  {
    id: "TC005",
    questionId: "QUE006",
    name: "Balanced Brackets",
    input: "([])",
    expectedOutput: "Valid",
    explanation: "All brackets are correctly balanced.",
    visibility: "Public",
    marks: 5,
    timeLimit: 3,
    memoryLimit: 256,
    status: "Active",
  },
  {
    id: "TC006",
    questionId: "QUE006",
    name: "Incorrect Nesting",
    input: "([)]",
    expectedOutput: "Invalid",
    explanation: "The brackets are incorrectly nested.",
    visibility: "Hidden",
    marks: 10,
    timeLimit: 3,
    memoryLimit: 256,
    status: "Active",
  },
  {
    id: "TC007",
    questionId: "QUE007",
    name: "Positive Numbers",
    input: "5\n10 20 30 40 50",
    expectedOutput: "50",
    explanation: "50 is the maximum element.",
    visibility: "Public",
    marks: 5,
    timeLimit: 2,
    memoryLimit: 128,
    status: "Active",
  },
  {
    id: "TC008",
    questionId: "QUE007",
    name: "Negative Numbers",
    input: "4\n-10 -20 -30 -40",
    expectedOutput: "-10",
    explanation: "-10 is the maximum element.",
    visibility: "Hidden",
    marks: 5,
    timeLimit: 2,
    memoryLimit: 128,
    status: "Inactive",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  name: "",
  input: "",
  expectedOutput: "",
  explanation: "",
  visibility: "Public",
  marks: 5,
  timeLimit: 2,
  memoryLimit: 128,
  status: "Active",
};

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-800
  placeholder:text-gray-400 outline-none
  focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
  transition-all
`;

const labelStyle =
  "mb-2 block text-sm font-medium text-gray-700";

const primaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-[#AD4719] px-5 py-3
  text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
  disabled:opacity-50 disabled:cursor-not-allowed
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg border border-gray-200 bg-white
  px-4 py-2.5 text-sm font-medium text-gray-600
  hover:bg-gray-50 transition-all
`;

const actionButton = `
  flex h-9 w-9 cursor-pointer items-center
  justify-center rounded-lg border border-gray-200
  transition-all
`;

const modalOverlay = `
  fixed inset-0 z-[9999] flex items-center
  justify-center bg-black/20
  backdrop-blur-[2px] p-4
`;

const difficultyStyles = {
  Easy: "bg-green-50 text-green-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-red-50 text-red-600",
};

// ================= MAIN COMPONENT =================

const ManageTestCases = () => {
  const [testCases, setTestCases] =
    useState(initialTestCases);

  const [selectedQuestionId, setSelectedQuestionId] =
    useState("QUE004");

  const [search, setSearch] = useState("");

  const [visibilityFilter, setVisibilityFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showFormModal, setShowFormModal] =
    useState(false);

  const [showQuestionModal, setShowQuestionModal] =
    useState(false);

  const [editingId, setEditingId] =
    useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  const [selectedTestCase, setSelectedTestCase] =
    useState(null);

  const [deleteTestCase, setDeleteTestCase] =
    useState(null);

  // ================= SELECTED QUESTION =================

  const selectedQuestion = approvedQuestions.find(
    (item) => item.id === selectedQuestionId
  );

  const questionTestCases = testCases.filter(
    (item) => item.questionId === selectedQuestionId
  );

  const activeTestCases = questionTestCases.filter(
    (item) => item.status === "Active"
  );

  // ================= MARKS CALCULATION =================

  const allocatedMarks = activeTestCases.reduce(
    (sum, item) => sum + item.marks,
    0
  );

  const remainingMarks =
    selectedQuestion.marks - allocatedMarks;

  const marksPercentage = Math.min(
    100,
    (allocatedMarks / selectedQuestion.marks) * 100
  );

  const isConfigurationComplete =
    allocatedMarks === selectedQuestion.marks &&
    activeTestCases.length > 0;

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Total Test Cases",
      value: questionTestCases.length,
      icon: FiLayers,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Public Test Cases",
      value: questionTestCases.filter(
        (item) => item.visibility === "Public"
      ).length,
      icon: FiEye,
      background: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Hidden Test Cases",
      value: questionTestCases.filter(
        (item) => item.visibility === "Hidden"
      ).length,
      icon: FiEyeOff,
      background: "bg-purple-50",
      color: "text-purple-600",
    },
    {
      title: "Active Test Cases",
      value: activeTestCases.length,
      icon: FiCheckCircle,
      background: "bg-green-50",
      color: "text-green-600",
    },
  ];

  // ================= CHANGE QUESTION =================

  const handleQuestionChange = (e) => {
    setSelectedQuestionId(e.target.value);
    setSearch("");
    setVisibilityFilter("All");
    setStatusFilter("All");
  };

  // ================= ADD TEST CASE =================

  const handleAdd = () => {
    setEditingId(null);

    setFormData({
      ...initialForm,
      marks: Math.min(5, Math.max(1, remainingMarks)),
      status: remainingMarks > 0 ? "Active" : "Inactive",
    });

    setShowFormModal(true);
  };

  // ================= EDIT TEST CASE =================

  const handleEdit = (item) => {
    setEditingId(item.id);

    setFormData({
      name: item.name,
      input: item.input,
      expectedOutput: item.expectedOutput,
      explanation: item.explanation,
      visibility: item.visibility,
      marks: item.marks,
      timeLimit: item.timeLimit,
      memoryLimit: item.memoryLimit,
      status: item.status,
    });

    setSelectedTestCase(null);
    setShowFormModal(true);
  };

  // ================= FORM INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= CLOSE FORM =================

  const closeFormModal = () => {
    setShowFormModal(false);
    setEditingId(null);
    setFormData({ ...initialForm });
  };

  // ================= SAVE TEST CASE =================

  const handleSubmit = (e) => {
    e.preventDefault();

    const marks = Number(formData.marks);
    const timeLimit = Number(formData.timeLimit);
    const memoryLimit = Number(formData.memoryLimit);

    if (
      !formData.name.trim() ||
      !formData.input.trim() ||
      !formData.expectedOutput.trim()
    ) {
      toast.error(
        "Enter test case name, input and expected output."
      );
      return;
    }

    if (
      !Number.isInteger(marks) ||
      marks < 1 ||
      marks > selectedQuestion.marks
    ) {
      toast.error(
        `Marks must be between 1 and ${selectedQuestion.marks}.`
      );
      return;
    }

    if (
      !Number.isFinite(timeLimit) ||
      timeLimit < 0.5 ||
      timeLimit > 10
    ) {
      toast.error(
        "Time limit must be between 0.5 and 10 seconds."
      );
      return;
    }

    if (
      !Number.isInteger(memoryLimit) ||
      memoryLimit < 16 ||
      memoryLimit > 1024
    ) {
      toast.error(
        "Memory limit must be between 16 and 1024 MB."
      );
      return;
    }

    // Check duplicate test case name

    const duplicateName = questionTestCases.some(
      (item) =>
        item.id !== editingId &&
        item.name.trim().toLowerCase() ===
          formData.name.trim().toLowerCase()
    );

    if (duplicateName) {
      toast.warning("A test case with this name already exists.");
      return;
    }

    // Check duplicate test case input

    const duplicateInput = questionTestCases.some(
      (item) =>
        item.id !== editingId &&
        item.input.trim() === formData.input.trim()
    );

    if (duplicateInput) {
      toast.warning("A test case with this input already exists.");
      return;
    }

    // Calculate marks excluding the currently edited case

    const otherActiveMarks = questionTestCases
      .filter(
        (item) =>
          item.id !== editingId &&
          item.status === "Active"
      )
      .reduce(
        (sum, item) => sum + item.marks,
        0
      );

    const updatedTotalMarks =
      otherActiveMarks +
      (formData.status === "Active" ? marks : 0);

    if (updatedTotalMarks > selectedQuestion.marks) {
      toast.error(
        `Total active test case marks cannot exceed ${selectedQuestion.marks}.`
      );
      return;
    }

    const testCaseData = {
      ...formData,
      name: formData.name.trim(),
      questionId: selectedQuestionId,
      marks,
      timeLimit,
      memoryLimit,
    };

    if (editingId) {
      setTestCases((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...testCaseData }
            : item
        )
      );

      toast.success("Test case updated successfully.");

    } else {
      setTestCases((prev) => [
        ...prev,
        {
          id: `TC-${crypto.randomUUID().slice(0, 8)}`,
          ...testCaseData,
        },
      ]);

      toast.success("Test case added successfully.");
    }

    closeFormModal();
  };

  // ================= CHANGE STATUS =================

  const handleToggleStatus = (item) => {
    const newStatus =
      item.status === "Active" ? "Inactive" : "Active";

    if (
      newStatus === "Active" &&
      allocatedMarks + item.marks > selectedQuestion.marks
    ) {
      toast.error(
        "Cannot activate this test case. Maximum marks exceeded."
      );
      return;
    }

    setTestCases((prev) =>
      prev.map((testCase) =>
        testCase.id === item.id
          ? { ...testCase, status: newStatus }
          : testCase
      )
    );

    if (newStatus === "Active") {
      toast.success("Test case activated successfully.");
    } else {
      toast.info("Test case deactivated successfully.");
    }
  };

  // ================= DELETE TEST CASE =================

  const confirmDelete = () => {
    if (!deleteTestCase) return;

    setTestCases((prev) =>
      prev.filter(
        (item) => item.id !== deleteTestCase.id
      )
    );

    setDeleteTestCase(null);

    toast.success("Test case deleted successfully.");
  };

  // ================= SEARCH AND FILTER =================

  const filteredTestCases = questionTestCases.filter(
    (item) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch = [
        item.name,
        item.id,
        item.input,
        item.expectedOutput,
      ].some((value) =>
        value.toLowerCase().includes(keyword)
      );

      return (
        matchesSearch &&
        (
          visibilityFilter === "All" ||
          item.visibility === visibilityFilter
        ) &&
        (
          statusFilter === "All" ||
          item.status === statusFilter
        )
      );
    }
  );

  const clearFilters = () => {
    setSearch("");
    setVisibilityFilter("All");
    setStatusFilter("All");
  };

  // ================= CONFIGURATION VALIDATION =================

  const handleValidateConfiguration = () => {
    if (!activeTestCases.length) {
      toast.error("At least one active test case is required.");
      return;
    }

    if (allocatedMarks !== selectedQuestion.marks) {
      toast.warning(
        `Allocate exactly ${selectedQuestion.marks} marks to active test cases.`
      );
      return;
    }

    const publicCases = activeTestCases.filter(
      (item) => item.visibility === "Public"
    );

    const hiddenCases = activeTestCases.filter(
      (item) => item.visibility === "Hidden"
    );

    if (!publicCases.length) {
      toast.warning(
        "Add at least one active public test case."
      );
      return;
    }

    if (!hiddenCases.length) {
      toast.warning(
        "Add at least one active hidden test case."
      );
      return;
    }

    toast.success(
      "Test case configuration validated successfully."
    );
  };

  // ================= RENDER COMPONENT =================

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= TOAST CONTAINER ================= */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        <span>Faculty</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Manage Test Cases
        </span>
      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Test Cases
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Configure public and hidden test cases for approved coding questions.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={primaryButton}
        >
          <FiPlus size={18} />
          Add Test Case
        </button>
      </div>

      {/* ================= QUESTION SELECTION ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
            <FiBookOpen size={23} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Select Approved Question
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Choose a coding question to manage its test cases.
            </p>
          </div>
        </div>

        <label
          htmlFor="selectedQuestion"
          className={labelStyle}
        >
          Approved Coding Question
        </label>

        <select
          id="selectedQuestion"
          value={selectedQuestionId}
          onChange={handleQuestionChange}
          className={inputStyle}
        >
          {approvedQuestions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.id} - {item.title} ({item.language})
            </option>
          ))}
        </select>

        {/* Selected Question Details */}

        <div className="mt-5 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <FiCode size={25} />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#AD4719]">
                  {selectedQuestion.id}
                </p>

                <h3 className="mt-2 text-lg font-bold text-gray-800">
                  {selectedQuestion.title}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                  {selectedQuestion.language} |{" "}
                  {selectedQuestion.topic}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${difficultyStyles[selectedQuestion.difficulty]}`}>
                    {selectedQuestion.difficulty}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#AD4719]">
                    {selectedQuestion.marks} Marks
                  </span>

                  <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                    Approved
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowQuestionModal(true)}
              className={secondaryButton}
            >
              <FiEye size={16} />
              View Question
            </button>

          </div>
        </div>
      </section>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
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

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.background} ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* ================= MARKS ALLOCATION ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
              <FiTarget size={23} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Test Case Marks Allocation
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Distribute question marks across active test cases.
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={handleValidateConfiguration}
            className={secondaryButton}
          >
            <FiCheckCircle size={16} />
            Validate Configuration
          </button>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {[
            {
              label: "Question Total Marks",
              value: selectedQuestion.marks,
              color: "text-[#AD4719]",
            },
            {
              label: "Allocated Marks",
              value: allocatedMarks,
              color: "text-green-600",
            },
            {
              label: "Remaining Marks",
              value: remainingMarks,
              color: "text-amber-600",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 p-4"
            >
              <p className="text-xs text-gray-500">
                {item.label}
              </p>

              <h3 className={`mt-3 text-2xl font-bold ${item.color}`}>
                {item.value}
              </h3>
            </div>
          ))}

        </div>

        {/* Marks Progress */}

        <div className="mt-6">

          <div className="mb-3 flex items-center justify-between text-sm">

            <span className="font-medium text-gray-700">
              Marks Allocation Progress
            </span>

            <span className="font-bold text-[#AD4719]">
              {allocatedMarks}/{selectedQuestion.marks}
            </span>

          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-100">

            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isConfigurationComplete
                  ? "bg-green-500"
                  : "bg-[#AD4719]"
              }`}
              style={{ width: `${marksPercentage}%` }}
            />

          </div>

          <div className="mt-4 flex items-center gap-2 text-xs">

            {isConfigurationComplete ? (
              <>
                <FiCheckCircle className="text-green-600" />
                <span className="text-green-700">
                  All question marks have been allocated.
                </span>
              </>
            ) : (
              <>
                <FiAlertTriangle className="text-amber-600" />
                <span className="text-amber-700">
                  {remainingMarks} marks remain unallocated.
                </span>
              </>
            )}

          </div>

        </div>

      </section>

      {/* ================= TEST CASE INFORMATION ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-start gap-3">

            <FiEye
              size={23}
              className="shrink-0 text-blue-600"
            />

            <div>
              <h3 className="text-sm font-semibold text-blue-700">
                Public Test Cases
              </h3>

              <p className="mt-2 text-xs leading-6 text-blue-700">
                Public test cases provide example inputs and expected
                outputs that students can use to understand and test
                their solutions.
              </p>
            </div>

          </div>
        </div>

        <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
          <div className="flex items-start gap-3">

            <FiEyeOff
              size={23}
              className="shrink-0 text-purple-600"
            />

            <div>
              <h3 className="text-sm font-semibold text-purple-700">
                Hidden Test Cases
              </h3>

              <p className="mt-2 text-xs leading-6 text-purple-700">
                Hidden test cases are intended for automatic evaluation,
                including boundary conditions, edge cases and additional
                input combinations.
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* ================= TEST CASES TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Configured Test Cases
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Manage test cases for {selectedQuestion.title}.
          </p>

          {/* Search and Filters */}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            <div className="relative min-w-[200px] flex-1">

              <FiSearch
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search test cases..."
                aria-label="Search test cases"
                className={`${inputStyle} pl-10`}
              />

            </div>

            <select
              value={visibilityFilter}
              onChange={(e) =>
                setVisibilityFilter(e.target.value)
              }
              aria-label="Filter visibility"
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 outline-none"
            >
              <option value="All">All Visibility</option>
              <option value="Public">Public</option>
              <option value="Hidden">Hidden</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              aria-label="Filter status"
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 outline-none"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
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

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200">
              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Test Case",
                  "Visibility",
                  "Marks",
                  "Time Limit",
                  "Memory Limit",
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

              {filteredTestCases.map((item, index) => (

                <tr
                  key={item.id}
                  className="border-b border-gray-100 transition-colors hover:bg-[#FFFBF8]"
                >

                  <td className="px-5 py-4 text-gray-500">
                    {index + 1}
                  </td>

                  {/* Test Case Name */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
                        <FiCode size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.name}
                        </p>

                        <p className="mt-1 text-[11px] text-gray-500">
                          {item.id}
                        </p>
                      </div>

                    </div>

                  </td>

                  {/* Visibility */}

                  <td className="px-5 py-4">

                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                      item.visibility === "Public"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-purple-50 text-purple-700"
                    }`}>

                      {item.visibility === "Public"
                        ? <FiEye size={14} />
                        : <FiEyeOff size={14} />}

                      {item.visibility}

                    </span>

                  </td>

                  {/* Marks */}

                  <td className="px-5 py-4 font-semibold text-gray-800">
                    {item.marks}
                  </td>

                  {/* Time Limit */}

                  <td className="px-5 py-4 text-xs text-gray-600">
                    <span className="flex items-center gap-2">
                      <FiClock
                        size={14}
                        className="text-[#AD4719]"
                      />
                      {item.timeLimit} sec
                    </span>
                  </td>

                  {/* Memory Limit */}

                  <td className="px-5 py-4 text-xs text-gray-600">
                    <span className="flex items-center gap-2">
                      <FiCpu
                        size={14}
                        className="text-[#AD4719]"
                      />
                      {item.memoryLimit} MB
                    </span>
                  </td>

                  {/* Status */}

                  <td className="px-5 py-4">

                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      item.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}>
                      {item.status}
                    </span>

                  </td>

                  {/* Actions */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      {/* Status Toggle */}

                      <button
                        type="button"
                        role="switch"
                        aria-checked={item.status === "Active"}
                        aria-label={`Change status of ${item.name}`}
                        onClick={() => handleToggleStatus(item)}
                        className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
                          item.status === "Active"
                            ? "bg-green-500"
                            : "bg-gray-300"
                        }`}
                      >
                        <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                          item.status === "Active"
                            ? "translate-x-5"
                            : "translate-x-0"
                        }`} />
                      </button>

                      {/* View */}

                      <button
                        type="button"
                        title="View Test Case"
                        aria-label={`View ${item.name}`}
                        onClick={() => setSelectedTestCase(item)}
                        className={`${actionButton} text-[#AD4719] hover:bg-[#FFF3EB]`}
                      >
                        <FiEye size={17} />
                      </button>

                      {/* Edit */}

                      <button
                        type="button"
                        title="Edit Test Case"
                        aria-label={`Edit ${item.name}`}
                        onClick={() => handleEdit(item)}
                        className={`${actionButton} text-blue-600 hover:bg-blue-50`}
                      >
                        <FiEdit2 size={15} />
                      </button>

                      {/* Delete */}

                      <button
                        type="button"
                        title="Delete Test Case"
                        aria-label={`Delete ${item.name}`}
                        onClick={() => setDeleteTestCase(item)}
                        className={`${actionButton} text-red-500 hover:bg-red-50`}
                      >
                        <FiTrash2 size={16} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {/* Empty State */}

              {filteredTestCases.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">

                    <FiCode
                      size={40}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Test Cases Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Add a test case or change the selected filters.
                    </p>

                    <button
                      type="button"
                      onClick={
                        questionTestCases.length
                          ? clearFilters
                          : handleAdd
                      }
                      className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719] hover:underline"
                    >
                      {questionTestCases.length
                        ? "Clear Filters"
                        : "Add Test Case"}
                    </button>

                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
          Showing {filteredTestCases.length} of{" "}
          {questionTestCases.length} test cases
        </div>

      </section>

      {/* ================= ADD / EDIT TEST CASE MODAL ================= */}

      {showFormModal && (

        <div className={modalOverlay} onClick={closeFormModal}>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="test-case-form-title"
            className="max-h-[90vh] w-full max-w-[800px] overflow-y-auto hide-scrollbar rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>
                <h2
                  id="test-case-form-title"
                  className="text-xl font-bold text-gray-800"
                >
                  {editingId ? "Edit Test Case" : "Add Test Case"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Configure inputs, expected outputs and evaluation settings.
                </p>
              </div>

              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Close test case form"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <FiX size={23} />
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 p-6"
            >

              {/* Question Reference */}

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

                <p className="text-xs text-gray-500">
                  Selected Question
                </p>

                <h3 className="mt-2 font-semibold text-[#AD4719]">
                  {selectedQuestion.title}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                  {selectedQuestion.language} |{" "}
                  {selectedQuestion.marks} Total Marks
                </p>

              </div>

              {/* Test Case Name */}

              <div>
                <label htmlFor="caseName" className={labelStyle}>
                  Test Case Name *
                </label>

                <input
                  id="caseName"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Boundary Condition"
                  className={inputStyle}
                />
              </div>

              {/* Visibility and Marks */}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <div>
                  <label
                    htmlFor="caseVisibility"
                    className={labelStyle}
                  >
                    Test Case Visibility *
                  </label>

                  <select
                    id="caseVisibility"
                    name="visibility"
                    value={formData.visibility}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="Public">
                      Public Test Case
                    </option>

                    <option value="Hidden">
                      Hidden Test Case
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="caseMarks" className={labelStyle}>
                    Allocated Marks *
                  </label>

                  <input
                    id="caseMarks"
                    type="number"
                    name="marks"
                    min="1"
                    max={selectedQuestion.marks}
                    value={formData.marks}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

              </div>

              {/* Input and Expected Output */}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <div>
                  <label htmlFor="caseInput" className={labelStyle}>
                    Test Case Input *
                  </label>

                  <textarea
                    id="caseInput"
                    name="input"
                    rows={7}
                    value={formData.input}
                    onChange={handleChange}
                    placeholder={"5\n10 20 30 40 50\n40"}
                    className={`${inputStyle} resize-y font-mono`}
                  />
                </div>

                <div>
                  <label htmlFor="caseOutput" className={labelStyle}>
                    Expected Output *
                  </label>

                  <textarea
                    id="caseOutput"
                    name="expectedOutput"
                    rows={7}
                    value={formData.expectedOutput}
                    onChange={handleChange}
                    placeholder="3"
                    className={`${inputStyle} resize-y font-mono`}
                  />
                </div>

              </div>

              {/* Explanation */}

              <div>
                <label
                  htmlFor="caseExplanation"
                  className={labelStyle}
                >
                  Explanation (Optional)
                </label>

                <textarea
                  id="caseExplanation"
                  name="explanation"
                  rows={3}
                  value={formData.explanation}
                  onChange={handleChange}
                  placeholder="Explain why this input produces the expected output."
                  className={inputStyle}
                />
              </div>

              {/* Execution Limits */}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <div>
                  <label
                    htmlFor="caseTimeLimit"
                    className={labelStyle}
                  >
                    Time Limit (Seconds) *
                  </label>

                  <input
                    id="caseTimeLimit"
                    type="number"
                    name="timeLimit"
                    min="0.5"
                    max="10"
                    step="0.5"
                    value={formData.timeLimit}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label
                    htmlFor="caseMemoryLimit"
                    className={labelStyle}
                  >
                    Memory Limit (MB) *
                  </label>

                  <input
                    id="caseMemoryLimit"
                    type="number"
                    name="memoryLimit"
                    min="16"
                    max="1024"
                    value={formData.memoryLimit}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

              </div>

              {/* Status */}

              <div>
                <label htmlFor="caseStatus" className={labelStyle}>
                  Test Case Status
                </label>

                <select
                  id="caseStatus"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* Visibility Information */}

              <div className="flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

                <FiInfo
                  size={20}
                  className="mt-0.5 shrink-0 text-[#AD4719]"
                />

                <p className="text-xs leading-6 text-gray-600">
                  {formData.visibility === "Public"
                    ? "This test case is intended to be visible to students during coding practice."
                    : "This test case is intended for private server-side evaluation and must not be exposed to students."}
                </p>

              </div>

              {/* Form Buttons */}

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeFormModal}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={primaryButton}
                >
                  <FiSave size={17} />

                  {editingId
                    ? "Update Test Case"
                    : "Save Test Case"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= VIEW TEST CASE MODAL ================= */}

      {selectedTestCase && (

        <div className={modalOverlay} onClick={() => setSelectedTestCase(null)}>

          <div
          onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="test-case-details-title"
            className="max-h-[90vh] w-full max-w-[750px] overflow-y-auto hide-scrollbar rounded-2xl bg-white shadow-xl"
          >

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>
                <h2
                  id="test-case-details-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Test Case Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedTestCase.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTestCase(null)}
                aria-label="Close test case details"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <FiX size={23} />
              </button>

            </div>

            <div className="space-y-6 p-6">

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                <h3 className="text-lg font-bold text-gray-800">
                  {selectedTestCase.name}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                  {selectedQuestion.title}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#AD4719]">
                    {selectedTestCase.visibility}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#AD4719]">
                    {selectedTestCase.marks} Marks
                  </span>

                  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                    selectedTestCase.status === "Active"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}>
                    {selectedTestCase.status}
                  </span>

                </div>

              </div>

              {/* Input and Output */}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <div className="rounded-xl border border-gray-200 p-4">

                  <h3 className="mb-3 text-sm font-semibold text-gray-800">
                    Test Case Input
                  </h3>

                  <pre className="whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 font-mono text-sm text-gray-700">
                    {selectedTestCase.input}
                  </pre>

                </div>

                <div className="rounded-xl border border-gray-200 p-4">

                  <h3 className="mb-3 text-sm font-semibold text-gray-800">
                    Expected Output
                  </h3>

                  <pre className="whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 font-mono text-sm text-green-700">
                    {selectedTestCase.expectedOutput}
                  </pre>

                </div>

              </div>

              {/* Explanation */}

              <div className="rounded-xl border border-gray-200 p-5">
                <h3 className="text-sm font-semibold text-gray-800">
                  Explanation
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {selectedTestCase.explanation ||
                    "No explanation provided."}
                </p>
              </div>

              {/* Execution Configuration */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="rounded-xl border border-gray-200 p-4">
                  <FiClock
                    size={22}
                    className="mb-3 text-[#AD4719]"
                  />

                  <p className="text-xs text-gray-500">
                    Time Limit
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-gray-800">
                    {selectedTestCase.timeLimit} Seconds
                  </h4>
                </div>

                <div className="rounded-xl border border-gray-200 p-4">
                  <FiCpu
                    size={22}
                    className="mb-3 text-[#AD4719]"
                  />

                  <p className="text-xs text-gray-500">
                    Memory Limit
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-gray-800">
                    {selectedTestCase.memoryLimit} MB
                  </h4>
                </div>

              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => setSelectedTestCase(null)}
                  className={secondaryButton}
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => handleEdit(selectedTestCase)}
                  className={primaryButton}
                >
                  <FiEdit2 size={16} />
                  Edit Test Case
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= VIEW QUESTION MODAL ================= */}

      {showQuestionModal && (

        <div className={modalOverlay}  onClick={() => setShowQuestionModal(false)}>

          <div
          onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="approved-question-title"
            className="max-h-[90vh] w-full max-w-[750px] overflow-y-auto hide-scrollbar rounded-2xl bg-white shadow-xl"
          >

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <h2
                id="approved-question-title"
                className="text-xl font-bold text-gray-800"
              >
                Approved Question Details
              </h2>

              <button
                type="button"
                onClick={() => setShowQuestionModal(false)}
                aria-label="Close question details"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <FiX size={23} />
              </button>

            </div>

            <div className="space-y-6 p-6">

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                <p className="text-xs font-semibold text-[#AD4719]">
                  {selectedQuestion.id}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-800">
                  {selectedQuestion.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {selectedQuestion.language} |{" "}
                  {selectedQuestion.difficulty} |{" "}
                  {selectedQuestion.marks} Marks
                </p>

              </div>

              {[
                ["Problem Statement", "problemStatement"],
                ["Input Format", "inputFormat"],
                ["Output Format", "outputFormat"],
                ["Constraints", "constraints"],
              ].map(([label, key]) => (

                <div key={key}>

                  <h3 className="mb-3 font-semibold text-gray-800">
                    {label}
                  </h3>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
                    {selectedQuestion[key]}
                  </p>

                </div>

              ))}

              <div className="flex justify-end border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => setShowQuestionModal(false)}
                  className={primaryButton}
                >
                  Close Details
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}

      {deleteTestCase && (

        <div className={modalOverlay} onClick={() => setDeleteTestCase(null)}>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-test-case-title"
            className="w-full max-w-[430px] rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto hide-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <FiAlertTriangle size={28} />
            </div>

            <h2
              id="delete-test-case-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Test Case
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}

              <strong className="text-gray-800">
                {deleteTestCase.name}
              </strong>

              ?
            </p>

            <p className="mt-2 text-xs leading-6 text-gray-500">
              Deleting an active test case may affect the
              question's allocated marks.
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setDeleteTestCase(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="cursor-pointer rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete Test Case
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManageTestCases;