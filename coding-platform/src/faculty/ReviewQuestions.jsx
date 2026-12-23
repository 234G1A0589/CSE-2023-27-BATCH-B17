import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCode,
  FiBookOpen,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiSearch,
  FiEye,
  FiEdit2,
  FiX,
  FiChevronRight,
  FiSave,
  FiRefreshCw,
  FiCpu,
  FiPlus,
  FiTrash2,
  FiAlertTriangle,
  FiLayers,
} from "react-icons/fi";

// ================= DUMMY QUESTIONS =================

const initialQuestions = [
  {
    id: "QUE001",
    title: "Implement Linear Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Easy",
    marks: 20,
    source: "AI",
    status: "Pending Review",
    problemStatement:
      "Given an array of integers and a target value, find the first occurrence of the target. Print its zero-based index or -1 if the target is not found.",
    inputFormat:
      "The first line contains N. The second line contains N integers. The third line contains the target.",
    outputFormat:
      "Print the index of the target or -1.",
    constraints:
      "1 <= N <= 10000\n-100000 <= arr[i] <= 100000",
    sampleTestCases: [
      {
        id: 1,
        input: "5\n10 20 30 40 50\n30",
        output: "2",
        explanation: "30 is located at index 2.",
      },
      {
        id: 2,
        input: "4\n10 20 30 40\n90",
        output: "-1",
        explanation: "The target is not available.",
      },
    ],
    remarks: "",
    createdAt: "01/12/2026",
    reviewedAt: "",
  },
  {
    id: "QUE002",
    title: "Student Class Implementation",
    language: "Java",
    topic: "Object-Oriented Programming",
    difficulty: "Easy",
    marks: 20,
    source: "Manual",
    status: "Pending Review",
    problemStatement:
      "Create a Student class containing a student name and marks. Initialize the object using a constructor and display its details.",
    inputFormat:
      "The first line contains the student name. The second line contains marks.",
    outputFormat:
      "Print the student name and marks on separate lines.",
    constraints: "0 <= Marks <= 100",
    sampleTestCases: [
      {
        id: 1,
        input: "Rahul Kumar\n85",
        output: "Rahul Kumar\n85",
        explanation: "Display the values stored in the Student object.",
      },
    ],
    remarks: "",
    createdAt: "01/12/2026",
    reviewedAt: "",
  },
  {
    id: "QUE003",
    title: "Reverse a String",
    language: "C",
    topic: "Arrays and Strings",
    difficulty: "Easy",
    marks: 15,
    source: "AI",
    status: "Pending Review",
    problemStatement:
      "Given a string S, reverse its characters and print the resulting string.",
    inputFormat: "A single line containing a string S.",
    outputFormat: "Print the reversed string.",
    constraints: "1 <= String Length <= 1000",
    sampleTestCases: [
      {
        id: 1,
        input: "hello",
        output: "olleh",
        explanation: "Reverse the characters of the input string.",
      },
      {
        id: 2,
        input: "codedex",
        output: "xed edoc".replace(" ", ""),
        explanation: "Print the characters in reverse order.",
      },
    ],
    remarks: "",
    createdAt: "30/11/2026",
    reviewedAt: "",
  },
  {
    id: "QUE004",
    title: "Implement Binary Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Medium",
    marks: 20,
    source: "AI",
    status: "Approved",
    problemStatement:
      "Given a sorted array of distinct integers and a target value, implement binary search to find the target index.",
    inputFormat:
      "The first line contains N. The second line contains N sorted integers. The third line contains the target.",
    outputFormat:
      "Print the zero-based index or -1 if the target is unavailable.",
    constraints:
      "1 <= N <= 100000\nExpected time complexity: O(log N)",
    sampleTestCases: [
      {
        id: 1,
        input: "5\n10 20 30 40 50\n40",
        output: "3",
        explanation: "40 is located at index 3.",
      },
    ],
    remarks: "Question reviewed and approved.",
    createdAt: "28/11/2026",
    reviewedAt: "29/11/2026",
  },
  {
    id: "QUE005",
    title: "Find Maximum Array Element",
    language: "C",
    topic: "Arrays and Strings",
    difficulty: "Easy",
    marks: 15,
    source: "Manual",
    status: "Rejected",
    problemStatement:
      "Find the maximum element in an integer array.",
    inputFormat: "Enter N followed by N integers.",
    outputFormat: "Print the maximum element.",
    constraints: "1 <= N <= 1000",
    sampleTestCases: [
      {
        id: 1,
        input: "5\n10 20 30 40 50",
        output: "50",
        explanation: "50 is the maximum element.",
      },
    ],
    remarks:
      "Add element value constraints and additional sample cases containing negative numbers.",
    createdAt: "27/11/2026",
    reviewedAt: "28/11/2026",
  },
  {
    id: "QUE006",
    title: "Check Balanced Parentheses",
    language: "Java",
    topic: "Collections Framework",
    difficulty: "Hard",
    marks: 25,
    source: "AI",
    status: "Approved",
    problemStatement:
      "Given a string containing parentheses, square brackets and curly braces, determine whether all brackets are correctly balanced.",
    inputFormat: "A single line containing bracket characters.",
    outputFormat: "Print Valid or Invalid.",
    constraints: "1 <= String Length <= 10000",
    sampleTestCases: [
      {
        id: 1,
        input: "([])",
        output: "Valid",
        explanation: "Every opening bracket is correctly matched.",
      },
      {
        id: 2,
        input: "([)]",
        output: "Invalid",
        explanation: "The brackets are incorrectly nested.",
      },
    ],
    remarks: "Approved for coding assessments.",
    createdAt: "26/11/2026",
    reviewedAt: "27/11/2026",
  },
];

// ================= CONSTANTS =================

const languages = ["Python", "Java", "C"];

const difficulties = ["Easy", "Medium", "Hard"];

const topics = {
  Python: [
    "Variables and Data Types",
    "Loops and Conditions",
    "Searching and Sorting",
    "Functions",
    "Lists and Dictionaries",
  ],
  Java: [
    "Object-Oriented Programming",
    "Collections Framework",
    "Arrays and Strings",
    "Exception Handling",
    "Loops and Conditions",
  ],
  C: [
    "Arrays and Strings",
    "Loops and Conditions",
    "Functions",
    "Pointers and Memory Management",
    "Structures",
  ],
};

const statuses = [
  "All",
  "Pending Review",
  "Approved",
  "Rejected",
];

const statusStyles = {
  "Pending Review": "bg-amber-50 text-amber-700",
  Approved: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-600",
};

const difficultyStyles = {
  Easy: "bg-green-50 text-green-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-red-50 text-red-600",
};

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-800
  outline-none focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
`;

const labelStyle =
  "mb-2 block text-sm font-medium text-gray-700";

const primaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-[#AD4719] px-5 py-3
  text-sm font-semibold text-white
  hover:bg-[#913A15] transition-all
  disabled:opacity-50 disabled:cursor-not-allowed
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg border border-gray-200 bg-white
  px-4 py-2.5 text-sm font-medium text-gray-600
  hover:bg-gray-50 transition-all
`;

const approveButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-green-600 px-5 py-3
  text-sm font-semibold text-white hover:bg-green-700
`;

const rejectButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-red-600 px-5 py-3
  text-sm font-semibold text-white hover:bg-red-700
`;

const modalOverlay = `
  fixed inset-0 z-[9999] flex items-center
  justify-center bg-black/20
  backdrop-blur-[2px] p-4
`;

const actionButton = `
  flex h-9 w-9 cursor-pointer items-center
  justify-center rounded-lg border border-gray-200
  transition-all
`;

const getCurrentDate = () =>
  new Date().toLocaleDateString("en-IN");

// ================= MAIN COMPONENT =================

const ReviewQuestions = () => {

  const [questions, setQuestions] =
    useState(initialQuestions);

  const [search, setSearch] = useState("");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [difficultyFilter, setDifficultyFilter] =
    useState("All");

  const [sourceFilter, setSourceFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [selectedIds, setSelectedIds] =
    useState([]);

  const [selectedQuestion, setSelectedQuestion] =
    useState(null);

  const [editForm, setEditForm] =
    useState(null);

  const [reviewModal, setReviewModal] =
    useState(null);

  const [remarks, setRemarks] =
    useState("");

  // ================= STATISTICS =================

  const stats = [
    {
      label: "Total Questions",
      value: questions.length,
      icon: FiLayers,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
      status: "All",
    },
    {
      label: "Pending Review",
      value: questions.filter(
        (q) => q.status === "Pending Review"
      ).length,
      icon: FiClock,
      color: "text-amber-600",
      background: "bg-amber-50",
      status: "Pending Review",
    },
    {
      label: "Approved Questions",
      value: questions.filter(
        (q) => q.status === "Approved"
      ).length,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
      status: "Approved",
    },
    {
      label: "Rejected Questions",
      value: questions.filter(
        (q) => q.status === "Rejected"
      ).length,
      icon: FiXCircle,
      color: "text-red-500",
      background: "bg-red-50",
      status: "Rejected",
    },
  ];

  // ================= SEARCH AND FILTER =================

  const filteredQuestions = questions.filter((item) => {

    const keyword = search.trim().toLowerCase();

    const matchesSearch = [
      item.id,
      item.title,
      item.topic,
      item.language,
      item.problemStatement,
    ].some((value) =>
      value.toLowerCase().includes(keyword)
    );

    return (
      matchesSearch &&
      (
        languageFilter === "All" ||
        item.language === languageFilter
      ) &&
      (
        difficultyFilter === "All" ||
        item.difficulty === difficultyFilter
      ) &&
      (
        sourceFilter === "All" ||
        item.source === sourceFilter
      ) &&
      (
        statusFilter === "All" ||
        item.status === statusFilter
      )
    );
  });

  const clearFilters = () => {
    setSearch("");
    setLanguageFilter("All");
    setDifficultyFilter("All");
    setSourceFilter("All");
    setStatusFilter("All");
    setSelectedIds([]);
  };

  // ================= QUESTION SELECTION =================

  const pendingVisibleIds = filteredQuestions
    .filter((item) => item.status === "Pending Review")
    .map((item) => item.id);

  const allSelected =
    pendingVisibleIds.length > 0 &&
    pendingVisibleIds.every(
      (id) => selectedIds.includes(id)
    );

  const handleSelectQuestion = (id) => {

    const question = questions.find(
      (item) => item.id === id
    );

    if (question?.status !== "Pending Review") {
      return;
    }

    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {

    if (allSelected) {

      setSelectedIds((prev) =>
        prev.filter(
          (id) => !pendingVisibleIds.includes(id)
        )
      );

    } else {

      setSelectedIds((prev) => [
        ...new Set([...prev, ...pendingVisibleIds]),
      ]);
    }
  };

  // ================= REVIEW MODAL =================

  const openReviewModal = (item, action) => {

    if (item.status !== "Pending Review") {
      toast.warning("Only pending questions can be reviewed.");
      return;
    }

    setSelectedQuestion(null);
    setRemarks("");

    setReviewModal({
      action,
      ids: [item.id],
      title: item.title,
    });
  };

  // ================= BULK APPROVAL =================

  const handleBulkApprove = () => {

    const validIds = selectedIds.filter((id) =>
      questions.some(
        (item) =>
          item.id === id &&
          item.status === "Pending Review"
      )
    );

    if (!validIds.length) {
      toast.warning("Select at least one pending question.");
      return;
    }

    setRemarks("");

    setReviewModal({
      action: "Approve",
      ids: validIds,
      title: `${validIds.length} selected questions`,
    });
  };

  // ================= CONFIRM REVIEW =================

  const confirmReview = () => {

    if (!reviewModal) return;

    const isReject =
      reviewModal.action === "Reject";

    if (isReject && !remarks.trim()) {
      toast.error("Please provide rejection remarks.");
      return;
    }

    const validIds = reviewModal.ids.filter((id) =>
      questions.some(
        (item) =>
          item.id === id &&
          item.status === "Pending Review"
      )
    );

    if (!validIds.length) {
      toast.warning("No pending questions available.");
      setReviewModal(null);
      return;
    }

    const status = isReject
      ? "Rejected"
      : "Approved";

    setQuestions((prev) =>
      prev.map((item) =>
        validIds.includes(item.id)
          ? {
              ...item,
              status,
              remarks:
                remarks.trim() ||
                "Question reviewed and approved.",
              reviewedAt: getCurrentDate(),
            }
          : item
      )
    );

    setSelectedIds((prev) =>
      prev.filter(
        (id) => !validIds.includes(id)
      )
    );

    toast.success(
      `${validIds.length} question(s) ${status.toLowerCase()} successfully.`
    );

    setReviewModal(null);
    setRemarks("");
  };

  // ================= EDIT QUESTION =================

  const handleEdit = (item) => {

    if (item.status === "Approved") {
      toast.warning(
        "Approved questions are read-only in this module."
      );
      return;
    }

    setEditForm({
      ...item,
      sampleTestCases: item.sampleTestCases.map(
        (test) => ({ ...test })
      ),
    });

    setSelectedQuestion(null);
  };

  const handleEditChange = (e) => {

    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "language" ? { topic: "" } : {}),
    }));
  };

  // ================= SAMPLE TEST CASE MANAGEMENT =================

  const handleAddTestCase = () => {

    if (editForm.sampleTestCases.length >= 10) {
      toast.warning("Maximum 10 sample test cases allowed.");
      return;
    }

    setEditForm((prev) => ({
      ...prev,
      sampleTestCases: [
        ...prev.sampleTestCases,
        {
          id: crypto.randomUUID(),
          input: "",
          output: "",
          explanation: "",
        },
      ],
    }));
  };

  const handleTestCaseChange = (id, field, value) => {

    setEditForm((prev) => ({
      ...prev,
      sampleTestCases: prev.sampleTestCases.map(
        (item) =>
          item.id === id
            ? { ...item, [field]: value }
            : item
      ),
    }));
  };

  const handleRemoveTestCase = (id) => {

    if (editForm.sampleTestCases.length <= 1) {
      toast.warning(
        "At least one sample test case is required."
      );
      return;
    }

    setEditForm((prev) => ({
      ...prev,
      sampleTestCases: prev.sampleTestCases.filter(
        (item) => item.id !== id
      ),
    }));
  };

  // ================= SAVE EDITED QUESTION =================

  const handleSaveQuestion = (e) => {

    e.preventDefault();

    const requiredFields = [
      "title",
      "language",
      "topic",
      "difficulty",
      "problemStatement",
      "inputFormat",
      "outputFormat",
      "constraints",
    ];

    if (
      requiredFields.some(
        (field) => !String(editForm[field]).trim()
      )
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    const marks = Number(editForm.marks);

    if (
      !Number.isInteger(marks) ||
      marks < 1 ||
      marks > 100
    ) {
      toast.error("Marks must be between 1 and 100.");
      return;
    }

    if (
      editForm.sampleTestCases.some(
        (item) =>
          !item.input.trim() ||
          !item.output.trim()
      )
    ) {
      toast.error(
        "Complete all sample inputs and expected outputs."
      );
      return;
    }

    const duplicate = questions.some(
      (item) =>
        item.id !== editForm.id &&
        item.language === editForm.language &&
        item.title.trim().toLowerCase() ===
          editForm.title.trim().toLowerCase()
    );

    if (duplicate) {
      toast.warning("A question with this title already exists.");
      return;
    }

    setQuestions((prev) =>
      prev.map((item) =>
        item.id === editForm.id
          ? {
              ...editForm,
              title: editForm.title.trim(),
              marks,
              status: "Pending Review",
              remarks: "",
              reviewedAt: "",
            }
          : item
      )
    );

    toast.success(
      "Question updated and submitted for review."
    );

    setEditForm(null);
  };

  // ================= RESUBMIT REJECTED QUESTION =================

  const handleResubmit = (item) => {

    if (item.status !== "Rejected") {
      toast.warning("Only rejected questions can be resubmitted.");
      return;
    }

    handleEdit(item);

    toast.info(
      "Update the question based on the rejection remarks."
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
          Review Questions
        </span>
      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Review & Approve Questions
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Review coding questions before using them in assessments.
          </p>
        </div>

        <button
          type="button"
          onClick={handleBulkApprove}
          disabled={!selectedIds.length}
          className={primaryButton}
        >
          <FiCheckCircle size={18} />

          Approve Selected ({selectedIds.length})
        </button>

      </div>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {

          const Icon = item.icon;

          return (
            <button
              type="button"
              key={item.label}
              onClick={() => {
                clearFilters();
                setStatusFilter(item.status);
              }}
              className={`cursor-pointer rounded-xl border bg-white p-5 text-left transition-all ${
                statusFilter === item.status
                  ? "border-[#EACDBB]"
                  : "border-gray-200 hover:border-[#EACDBB]"
              }`}
            >
              <div className="flex items-center justify-between gap-3">

                <div>
                  <p className="text-xs text-gray-500">
                    {item.label}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h2>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.background} ${item.color}`}>
                  <Icon size={22} />
                </div>

              </div>
            </button>
          );
        })}

      </div>

      {/* ================= REVIEW GUIDELINES ================= */}

      <section className="mb-7 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
            <FiBookOpen size={24} />
          </div>

          <div>
            <h2 className="font-semibold text-[#AD4719]">
              Question Review Guidelines
            </h2>

            <p className="mt-2 text-xs leading-6 text-gray-600">
              Verify the problem statement, input and output formats,
              constraints, difficulty level and sample test cases
              before approving a coding question.
            </p>

            <div className="mt-3 flex flex-wrap gap-3">

              {[
                "Clear Problem Statement",
                "Valid Test Cases",
                "Correct Expected Output",
                "Appropriate Difficulty",
              ].map((item) => (

                <span
                  key={item}
                  className="flex items-center gap-1.5 text-xs text-gray-600"
                >
                  <FiCheckCircle
                    size={14}
                    className="text-[#AD4719]"
                  />

                  {item}
                </span>

              ))}

            </div>
          </div>

        </div>

      </section>

      {/* ================= QUESTION BANK TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Question Bank
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review, approve and manage submitted coding questions.
          </p>

          {/* ================= STATUS TABS ================= */}

          <div className="mt-5 flex flex-wrap gap-2">

            {statuses.map((status) => (

              <button
                type="button"
                key={status}
                onClick={() => {
                  setStatusFilter(status);
                  setSelectedIds([]);
                }}
                className={`cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-medium ${
                  statusFilter === status
                    ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                    : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                }`}
              >
                {status === "All"
                  ? "All Questions"
                  : status}
              </button>

            ))}

          </div>

          {/* ================= SEARCH AND FILTERS ================= */}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            <div className="relative min-w-[200px] flex-1">

              <FiSearch
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIds([]);
                }}
                placeholder="Search coding questions..."
                aria-label="Search coding questions"
                className={`${inputStyle} pl-10`}
              />

            </div>

            <select
              value={languageFilter}
              onChange={(e) => {
                setLanguageFilter(e.target.value);
                setSelectedIds([]);
              }}
              aria-label="Filter programming language"
              className={`${inputStyle} w-auto min-w-[130px]`}
            >
              <option value="All">All Languages</option>

              {languages.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value);
                setSelectedIds([]);
              }}
              aria-label="Filter difficulty"
              className={`${inputStyle} w-auto min-w-[130px]`}
            >
              <option value="All">All Difficulty</option>

              {difficulties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setSelectedIds([]);
              }}
              aria-label="Filter question source"
              className={`${inputStyle} w-auto min-w-[130px]`}
            >
              <option value="All">All Sources</option>
              <option value="AI">AI Generated</option>
              <option value="Manual">Manual</option>
            </select>

            <button
              type="button"
              onClick={clearFilters}
              className={secondaryButton}
            >
              <FiRefreshCw size={15} />
              Reset
            </button>

          </div>

        </div>

        {/* ================= TABLE CONTENT ================= */}

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200">

              <tr className="text-xs text-gray-500">

                <th className="px-5 py-4">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    disabled={!pendingVisibleIds.length}
                    onChange={handleSelectAll}
                    aria-label="Select all pending questions"
                    className="h-4 w-4 cursor-pointer accent-[#AD4719]"
                  />
                </th>

                {[
                  "Question",
                  "Language",
                  "Difficulty",
                  "Marks",
                  "Source",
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

              {filteredQuestions.map((item) => (

                <tr
                  key={item.id}
                  className={`border-b border-gray-100 transition-colors ${
                    selectedIds.includes(item.id)
                      ? "bg-[#FFF8F3]"
                      : "hover:bg-[#FFFBF8]"
                  }`}
                >

                  {/* Selection */}

                  <td className="px-5 py-4">

                    <input
                      type="checkbox"
                      checked={selectedIds.includes(item.id)}
                      disabled={item.status !== "Pending Review"}
                      onChange={() =>
                        handleSelectQuestion(item.id)
                      }
                      aria-label={`Select ${item.title}`}
                      className="h-4 w-4 cursor-pointer accent-[#AD4719] disabled:cursor-not-allowed disabled:opacity-40"
                    />

                  </td>

                  {/* Question */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
                        <FiCode size={20} />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.title}
                        </p>

                        <p className="mt-1 text-[11px] text-gray-500">
                          {item.id} | {item.topic}
                        </p>
                      </div>

                    </div>

                  </td>

                  {/* Language */}

                  <td className="px-5 py-4">
                    <span className="rounded-md bg-[#FFF3EB] px-3 py-1.5 text-xs font-semibold text-[#AD4719]">
                      {item.language}
                    </span>
                  </td>

                  {/* Difficulty */}

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${difficultyStyles[item.difficulty]}`}>
                      {item.difficulty}
                    </span>
                  </td>

                  {/* Marks */}

                  <td className="px-5 py-4 font-semibold text-gray-800">
                    {item.marks}
                  </td>

                  {/* Source */}

                  <td className="px-5 py-4">

                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                      item.source === "AI"
                        ? "bg-purple-50 text-purple-700"
                        : "bg-blue-50 text-blue-700"
                    }`}>

                      {item.source === "AI"
                        ? <FiCpu size={13} />
                        : <FiEdit2 size={13} />}

                      {item.source}

                    </span>

                  </td>

                  {/* Status */}

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[item.status]}`}>
                      {item.status}
                    </span>
                  </td>

                  {/* Actions */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        title="Preview Question"
                        aria-label={`Preview ${item.title}`}
                        onClick={() =>
                          setSelectedQuestion(item)
                        }
                        className={`${actionButton} text-[#AD4719] hover:bg-[#FFF3EB]`}
                      >
                        <FiEye size={17} />
                      </button>

                      {item.status !== "Approved" && (

                        <button
                          type="button"
                          title="Edit Question"
                          aria-label={`Edit ${item.title}`}
                          onClick={() => handleEdit(item)}
                          className={`${actionButton} text-blue-600 hover:bg-blue-50`}
                        >
                          <FiEdit2 size={15} />
                        </button>

                      )}

                      {item.status === "Pending Review" && (

                        <>
                          <button
                            type="button"
                            title="Approve Question"
                            aria-label={`Approve ${item.title}`}
                            onClick={() =>
                              openReviewModal(item, "Approve")
                            }
                            className={`${actionButton} text-green-600 hover:bg-green-50`}
                          >
                            <FiCheckCircle size={17} />
                          </button>

                          <button
                            type="button"
                            title="Reject Question"
                            aria-label={`Reject ${item.title}`}
                            onClick={() =>
                              openReviewModal(item, "Reject")
                            }
                            className={`${actionButton} text-red-500 hover:bg-red-50`}
                          >
                            <FiXCircle size={17} />
                          </button>
                        </>

                      )}

                      {item.status === "Rejected" && (

                        <button
                          type="button"
                          title="Revise and Resubmit"
                          aria-label={`Resubmit ${item.title}`}
                          onClick={() =>
                            handleResubmit(item)
                          }
                          className={`${actionButton} text-[#AD4719] hover:bg-[#FFF3EB]`}
                        >
                          <FiRefreshCw size={16} />
                        </button>

                      )}

                    </div>

                  </td>

                </tr>

              ))}

              {filteredQuestions.length === 0 && (

                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-16 text-center"
                  >

                    <FiBookOpen
                      size={36}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Questions Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      No questions match your search or filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 cursor-pointer text-sm font-medium text-[#AD4719] hover:underline"
                    >
                      Clear Filters
                    </button>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-gray-100 px-5 py-4 text-xs text-gray-500">

          <span>
            Showing {filteredQuestions.length} of{" "}
            {questions.length} questions
          </span>

          <span>
            {selectedIds.length} questions selected
          </span>

        </div>

      </section>

      {/* ================= QUESTION PREVIEW MODAL ================= */}

      {selectedQuestion && (

        <div className={modalOverlay}
         onClick={() => setSelectedQuestion(null)}
         >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="question-preview-title"
            className="max-h-[90vh] w-full max-w-[850px] overflow-y-auto hide-scrollbar rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>
                <h2
                  id="question-preview-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Question Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Review the complete question specification.
                </p>
              </div>

              <button
                type="button"
                aria-label="Close question preview"
                onClick={() => setSelectedQuestion(null)}
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <FiX size={23} />
              </button>

            </div>

            <div className="space-y-6 p-6">

              {/* Question Information */}

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                <p className="text-xs font-semibold text-[#AD4719]">
                  {selectedQuestion.id}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-800">
                  {selectedQuestion.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {selectedQuestion.language} |{" "}
                  {selectedQuestion.topic}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">

                  <span className={`rounded-full px-3 py-1.5 text-xs ${difficultyStyles[selectedQuestion.difficulty]}`}>
                    {selectedQuestion.difficulty}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#AD4719]">
                    {selectedQuestion.marks} Marks
                  </span>

                  <span className={`rounded-full px-3 py-1.5 text-xs ${statusStyles[selectedQuestion.status]}`}>
                    {selectedQuestion.status}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs text-gray-600">
                    {selectedQuestion.source === "AI"
                      ? "AI Generated"
                      : "Manual"}
                  </span>

                </div>

              </div>

              {/* Problem Specification */}

              {[
                ["Problem Statement", "problemStatement"],
                ["Input Format", "inputFormat"],
                ["Output Format", "outputFormat"],
                ["Constraints", "constraints"],
              ].map(([label, key]) => (

                <section key={key}>

                  <h3 className="mb-3 font-semibold text-gray-800">
                    {label}
                  </h3>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
                    {selectedQuestion[key]}
                  </p>

                </section>

              ))}

              {/* Sample Test Cases */}

              <section>

                <h3 className="mb-4 font-semibold text-gray-800">
                  Sample Test Cases
                </h3>

                <div className="space-y-4">

                  {selectedQuestion.sampleTestCases.map(
                    (item, index) => (

                      <div
                        key={item.id}
                        className="rounded-xl border border-gray-200 p-4"
                      >

                        <h4 className="mb-4 text-sm font-semibold text-[#AD4719]">
                          Sample Case {index + 1}
                        </h4>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                          <div>
                            <p className="mb-2 text-xs font-medium text-gray-500">
                              Input
                            </p>

                            <pre className="whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 font-mono text-xs">
                              {item.input}
                            </pre>
                          </div>

                          <div>
                            <p className="mb-2 text-xs font-medium text-gray-500">
                              Expected Output
                            </p>

                            <pre className="whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 font-mono text-xs">
                              {item.output}
                            </pre>
                          </div>

                        </div>

                        {item.explanation && (
                          <p className="mt-4 text-xs leading-6 text-gray-600">
                            <strong>Explanation: </strong>
                            {item.explanation}
                          </p>
                        )}

                      </div>
                    )
                  )}

                </div>

              </section>

              {/* Review Remarks */}

              {selectedQuestion.remarks && (

                <section className={`rounded-xl border p-5 ${
                  selectedQuestion.status === "Rejected"
                    ? "border-red-200 bg-red-50"
                    : "border-green-200 bg-green-50"
                }`}>

                  <h3 className="text-sm font-semibold text-gray-800">
                    Review Remarks
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {selectedQuestion.remarks}
                  </p>

                  <p className="mt-3 text-xs text-gray-500">
                    Reviewed on: {selectedQuestion.reviewedAt}
                  </p>

                </section>

              )}

              <p className="text-xs text-gray-500">
                Created on: {selectedQuestion.createdAt}
              </p>

              {/* Modal Actions */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => setSelectedQuestion(null)}
                  className={secondaryButton}
                >
                  Close
                </button>

                {selectedQuestion.status !== "Approved" && (

                  <button
                    type="button"
                    onClick={() => handleEdit(selectedQuestion)}
                    className={secondaryButton}
                  >
                    <FiEdit2 size={16} />
                    Edit Question
                  </button>

                )}

                {selectedQuestion.status === "Pending Review" && (

                  <>
                    <button
                      type="button"
                      onClick={() =>
                        openReviewModal(selectedQuestion, "Reject")
                      }
                      className={rejectButton}
                    >
                      <FiXCircle size={16} />
                      Reject
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openReviewModal(selectedQuestion, "Approve")
                      }
                      className={approveButton}
                    >
                      <FiCheckCircle size={16} />
                      Approve
                    </button>
                  </>

                )}

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= EDIT QUESTION MODAL ================= */}

      {editForm && (

        <div className={modalOverlay}
        onClick={() => setEditForm(null)}>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-question-title"
            className="max-h-[90vh] w-full max-w-[900px] overflow-y-auto hide-scrollbar rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>
                <h2
                  id="edit-question-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Edit Coding Question
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Update question details and submit for review.
                </p>
              </div>

              <button
                type="button"
                aria-label="Close question editor"
                onClick={() => setEditForm(null)}
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <FiX size={23} />
              </button>

            </div>

            <form
              onSubmit={handleSaveQuestion}
              noValidate
              className="space-y-5 p-6"
            >

              {/* Rejection Remarks */}

              {editForm.status === "Rejected" && (

                <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">

                  <FiAlertTriangle
                    size={21}
                    className="mt-0.5 shrink-0 text-red-500"
                  />

                  <div>
                    <h3 className="text-sm font-semibold text-red-700">
                      Previous Rejection Remarks
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-red-600">
                      {editForm.remarks}
                    </p>
                  </div>

                </div>

              )}

              {/* Question Title */}

              <div>
                <label htmlFor="editTitle" className={labelStyle}>
                  Question Title *
                </label>

                <input
                  id="editTitle"
                  name="title"
                  value={editForm.title}
                  onChange={handleEditChange}
                  className={inputStyle}
                />
              </div>

              {/* Question Configuration */}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <div>
                  <label htmlFor="editLanguage" className={labelStyle}>
                    Programming Language *
                  </label>

                  <select
                    id="editLanguage"
                    name="language"
                    value={editForm.language}
                    onChange={handleEditChange}
                    className={inputStyle}
                  >
                    {languages.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="editTopic" className={labelStyle}>
                    Programming Topic *
                  </label>

                  <select
                    id="editTopic"
                    name="topic"
                    value={editForm.topic}
                    onChange={handleEditChange}
                    className={inputStyle}
                  >
                    <option value="">Select Topic</option>

                    {topics[editForm.language].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="editDifficulty" className={labelStyle}>
                    Difficulty Level *
                  </label>

                  <select
                    id="editDifficulty"
                    name="difficulty"
                    value={editForm.difficulty}
                    onChange={handleEditChange}
                    className={inputStyle}
                  >
                    {difficulties.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="editMarks" className={labelStyle}>
                    Total Marks *
                  </label>

                  <input
                    id="editMarks"
                    type="number"
                    name="marks"
                    min="1"
                    max="100"
                    value={editForm.marks}
                    onChange={handleEditChange}
                    className={inputStyle}
                  />
                </div>

              </div>

              {/* Question Specification */}

              {[
                ["Problem Statement", "problemStatement", 5],
                ["Input Format", "inputFormat", 3],
                ["Output Format", "outputFormat", 3],
                ["Constraints", "constraints", 3],
              ].map(([label, name, rows]) => (

                <div key={name}>

                  <label
                    htmlFor={`edit-${name}`}
                    className={labelStyle}
                  >
                    {label} *
                  </label>

                  <textarea
                    id={`edit-${name}`}
                    name={name}
                    rows={rows}
                    value={editForm[name]}
                    onChange={handleEditChange}
                    className={`${inputStyle} resize-y`}
                  />

                </div>

              ))}

              {/* Sample Test Cases */}

              <section className="rounded-xl border border-gray-200 p-5">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                  <h3 className="font-semibold text-gray-800">
                    Sample Test Cases
                  </h3>

                  <button
                    type="button"
                    onClick={handleAddTestCase}
                    className={secondaryButton}
                  >
                    <FiPlus size={16} />
                    Add Test Case
                  </button>

                </div>

                <div className="space-y-4">

                  {editForm.sampleTestCases.map(
                    (item, index) => (

                      <div
                        key={item.id}
                        className="rounded-xl border border-[#EACDBB] bg-[#FFFBF8] p-4"
                      >

                        <div className="mb-4 flex items-center justify-between">

                          <h4 className="text-sm font-semibold text-[#AD4719]">
                            Sample Test Case {index + 1}
                          </h4>

                          <button
                            type="button"
                            aria-label={`Remove case ${index + 1}`}
                            onClick={() =>
                              handleRemoveTestCase(item.id)
                            }
                            className="cursor-pointer rounded-lg p-2 text-red-500 hover:bg-red-50"
                          >
                            <FiTrash2 size={17} />
                          </button>

                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                          <div>
                            <label className={labelStyle}>
                              Sample Input *
                            </label>

                            <textarea
                              aria-label={`Sample input ${index + 1}`}
                              rows={4}
                              value={item.input}
                              onChange={(e) =>
                                handleTestCaseChange(
                                  item.id,
                                  "input",
                                  e.target.value
                                )
                              }
                              className={`${inputStyle} font-mono`}
                            />
                          </div>

                          <div>
                            <label className={labelStyle}>
                              Expected Output *
                            </label>

                            <textarea
                              aria-label={`Expected output ${index + 1}`}
                              rows={4}
                              value={item.output}
                              onChange={(e) =>
                                handleTestCaseChange(
                                  item.id,
                                  "output",
                                  e.target.value
                                )
                              }
                              className={`${inputStyle} font-mono`}
                            />
                          </div>

                        </div>

                        <div className="mt-4">

                          <label className={labelStyle}>
                            Explanation
                          </label>

                          <textarea
                            aria-label={`Explanation ${index + 1}`}
                            rows={2}
                            value={item.explanation}
                            onChange={(e) =>
                              handleTestCaseChange(
                                item.id,
                                "explanation",
                                e.target.value
                              )
                            }
                            className={inputStyle}
                          />

                        </div>

                      </div>

                    )
                  )}

                </div>

              </section>

              {/* Form Actions */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => setEditForm(null)}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={primaryButton}
                >
                  <FiSave size={17} />

                  Save & Submit for Review
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= APPROVE / REJECT MODAL ================= */}

      {reviewModal && (

        <div className={modalOverlay}  onClick={() => {
    setReviewModal(null);
    setRemarks("");
  }}>

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-confirmation-title"
            className="w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto hide-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >

            <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${
              reviewModal.action === "Reject"
                ? "bg-red-50 text-red-500"
                : "bg-green-50 text-green-600"
            }`}>

              {reviewModal.action === "Reject"
                ? <FiXCircle size={28} />
                : <FiCheckCircle size={28} />}

            </div>

            <h2
              id="review-confirmation-title"
              className="text-xl font-bold text-gray-800"
            >
              {reviewModal.action} Question
              {reviewModal.ids.length > 1 ? "s" : ""}
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to{" "}
              {reviewModal.action.toLowerCase()}{" "}

              <strong className="text-gray-800">
                {reviewModal.title}
              </strong>
              ?

            </p>

            <div className="mt-5">

              <label htmlFor="reviewRemarks" className={labelStyle}>

                {reviewModal.action === "Reject"
                  ? "Rejection Remarks *"
                  : "Approval Remarks (Optional)"}

              </label>

              <textarea
                id="reviewRemarks"
                value={remarks}
                onChange={(e) =>
                  setRemarks(e.target.value)
                }
                rows={4}
                placeholder={
                  reviewModal.action === "Reject"
                    ? "Explain why the question is rejected..."
                    : "Enter approval comments..."
                }
                className={`${inputStyle} resize-none`}
              />

            </div>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => {
                  setReviewModal(null);
                  setRemarks("");
                }}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmReview}
                className={
                  reviewModal.action === "Reject"
                    ? rejectButton
                    : approveButton
                }
              >
                {reviewModal.action === "Reject"
                  ? "Reject Question"
                  : "Confirm Approval"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ReviewQuestions;