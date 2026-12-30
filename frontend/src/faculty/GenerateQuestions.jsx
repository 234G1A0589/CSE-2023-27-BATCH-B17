import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCpu,
  FiEdit2,
  FiCode,
  FiBookOpen,
  FiPlus,
  FiTrash2,
  FiSave,
  FiX,
  FiEye,
  FiCheckCircle,
  FiChevronRight,
  FiRefreshCw,
  FiArrowRight,
  FiInfo,
  FiLayers,
  FiFileText,
} from "react-icons/fi";

// ================= PROGRAMMING LANGUAGES =================

const languages = ["Python", "Java", "C"];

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

const difficulties = ["Easy", "Medium", "Hard"];

// ================= INITIAL FORMS =================

const initialAIForm = {
  language: "Python",
  topic: "",
  difficulty: "Easy",
  questionCount: 1,
  marks: 20,
  instructions: "",
};

const initialManualForm = {
  title: "",
  language: "Python",
  topic: "",
  difficulty: "Easy",
  problemStatement: "",
  inputFormat: "",
  outputFormat: "",
  constraints: "",
  marks: 20,
  sampleTestCases: [
    {
      id: 1,
      input: "",
      output: "",
      explanation: "",
    },
  ],
};

// ================= DUMMY QUESTION TEMPLATES =================

const questionTemplates = [
  {
    title: "Find the Sum of Array Elements",
    language: "Python",
    topic: "Lists and Dictionaries",
    difficulty: "Easy",

    problemStatement:
      "Given an array of N integers, calculate and print the sum of all elements in the array.",

    inputFormat:
      "The first line contains an integer N. The second line contains N space-separated integers.",

    outputFormat:
      "Print a single integer representing the sum of all array elements.",

    constraints:
      "1 <= N <= 1000\n-10000 <= arr[i] <= 10000",

    sampleTestCases: [
      {
        id: 1,
        input: "5\n1 2 3 4 5",
        output: "15",
        explanation: "The sum of all five elements is 15.",
      },
      {
        id: 2,
        input: "3\n-1 -2 5",
        output: "2",
        explanation: "-1 + -2 + 5 = 2",
      },
    ],
  },

  {
    title: "Implement Linear Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Easy",

    problemStatement:
      "Given an array of integers and a target value, find the first occurrence of the target. Return its zero-based index or -1 if the target is not found.",

    inputFormat:
      "The first line contains N. The second line contains N integers. The third line contains the target value.",

    outputFormat:
      "Print the index of the target or -1.",

    constraints:
      "1 <= N <= 10000\n-100000 <= arr[i] <= 100000",

    sampleTestCases: [
      {
        id: 1,
        input: "5\n10 20 30 40 50\n30",
        output: "2",
        explanation: "The target 30 is located at index 2.",
      },
      {
        id: 2,
        input: "4\n10 20 30 40\n90",
        output: "-1",
        explanation: "The target is not present in the array.",
      },
    ],
  },

  {
    title: "Implement Binary Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Medium",

    problemStatement:
      "Given a sorted array of distinct integers and a target value, implement binary search to find the target index.",

    inputFormat:
      "The first line contains N. The second line contains N sorted integers. The third line contains the target.",

    outputFormat:
      "Print the zero-based target index. If unavailable, print -1.",

    constraints:
      "1 <= N <= 100000\nArray elements are distinct and sorted.\nExpected time complexity: O(log N)",

    sampleTestCases: [
      {
        id: 1,
        input: "5\n10 20 30 40 50\n40",
        output: "3",
        explanation: "The target is located at index 3.",
      },
    ],
  },

  {
    title: "Check Even or Odd",
    language: "Python",
    topic: "Loops and Conditions",
    difficulty: "Easy",

    problemStatement:
      "Given an integer N, determine whether the number is even or odd.",

    inputFormat:
      "A single integer N.",

    outputFormat:
      "Print Even if N is divisible by 2. Otherwise, print Odd.",

    constraints:
      "-100000 <= N <= 100000",

    sampleTestCases: [
      {
        id: 1,
        input: "10",
        output: "Even",
        explanation: "10 is divisible by 2.",
      },
      {
        id: 2,
        input: "7",
        output: "Odd",
        explanation: "7 is not divisible by 2.",
      },
    ],
  },

  {
    title: "Student Class Implementation",
    language: "Java",
    topic: "Object-Oriented Programming",
    difficulty: "Easy",

    problemStatement:
      "Create a Student class containing a student name and marks. Read both values, initialize the object using a constructor and display the details.",

    inputFormat:
      "The first line contains the student name. The second line contains integer marks.",

    outputFormat:
      "Print the student name on the first line and marks on the second line.",

    constraints:
      "1 <= Name Length <= 100\n0 <= Marks <= 100",

    sampleTestCases: [
      {
        id: 1,
        input: "Rahul Kumar\n85",
        output: "Rahul Kumar\n85",
        explanation: "Display the values stored in the Student object.",
      },
    ],
  },

  {
    title: "Reverse a String",
    language: "C",
    topic: "Arrays and Strings",
    difficulty: "Easy",

    problemStatement:
      "Given a string S, reverse its characters and print the resulting string.",

    inputFormat:
      "A single line containing a string S.",

    outputFormat:
      "Print the reversed string.",

    constraints:
      "1 <= String Length <= 1000",

    sampleTestCases: [
      {
        id: 1,
        input: "hello",
        output: "olleh",
        explanation: "The characters are printed in reverse order.",
      },
      {
        id: 2,
        input: "codedex",
        output: "xed edoc".replace(" ", ""),
        explanation: "The characters are printed in reverse order.",
      },
    ],
  },
];

// ================= DUMMY EXISTING QUESTIONS =================

const initialQuestions = [
  {
    ...questionTemplates[1],
    id: "QUE001",
    marks: 20,
    source: "AI",
    status: "Draft",
    createdAt: "01/12/2026",
  },
  {
    ...questionTemplates[4],
    id: "QUE002",
    marks: 20,
    source: "Manual",
    status: "Pending Review",
    createdAt: "01/12/2026",
  },
  {
    ...questionTemplates[5],
    id: "QUE003",
    marks: 15,
    source: "AI",
    status: "Pending Review",
    createdAt: "30/11/2026",
  },
];

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-700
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
  hover:bg-[#913A15] transition-all
  disabled:cursor-not-allowed disabled:opacity-50
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg border border-gray-200 bg-white
  px-4 py-2.5 text-sm font-medium text-gray-600
  hover:bg-gray-50 transition-all
`;

const sectionStyle =
  "rounded-xl border border-gray-200 bg-white p-6";

const difficultyStyles = {
  Easy: "bg-green-50 text-green-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-red-50 text-red-600",
};

const statusStyles = {
  Draft: "bg-gray-100 text-gray-600",
  "Pending Review": "bg-amber-50 text-amber-700",
  Approved: "bg-green-50 text-green-700",
};

// ================= MAIN COMPONENT =================

const GenerateQuestions = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("ai");

  const [aiForm, setAIForm] = useState(initialAIForm);

  const [manualForm, setManualForm] =
    useState(initialManualForm);

  const [questions, setQuestions] =
    useState(initialQuestions);

  const [generating, setGenerating] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [selectedQuestion, setSelectedQuestion] =
    useState(null);

  const [deleteQuestion, setDeleteQuestion] =
    useState(null);

  const [questionFilter, setQuestionFilter] =
    useState("All");

  // ================= STATISTICS =================

  const stats = [
    {
      label: "Total Questions",
      value: questions.length,
      icon: FiLayers,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      label: "AI Generated",
      value: questions.filter(
        (item) => item.source === "AI"
      ).length,
      icon: FiCpu,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
    {
      label: "Manual Questions",
      value: questions.filter(
        (item) => item.source === "Manual"
      ).length,
      icon: FiEdit2,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      label: "Pending Review",
      value: questions.filter(
        (item) => item.status === "Pending Review"
      ).length,
      icon: FiCheckCircle,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
  ];

  // ================= AI FORM INPUT =================

  const handleAIChange = (e) => {
    const { name, value } = e.target;

    setAIForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "language" ? { topic: "" } : {}),
    }));
  };

  // ================= MANUAL FORM INPUT =================

  const handleManualChange = (e) => {
    const { name, value } = e.target;

    setManualForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "language" ? { topic: "" } : {}),
    }));
  };

  // ================= GENERATE DEMO QUESTIONS =================

  const handleGenerateQuestions = async (e) => {
    e.preventDefault();

    const count = Number(aiForm.questionCount);
    const marks = Number(aiForm.marks);

    if (!aiForm.topic) {
      toast.error("Please select a programming topic.");
      return;
    }

    if (!Number.isInteger(count) || count < 1 || count > 10) {
      toast.error("Question count must be between 1 and 10.");
      return;
    }

    if (!Number.isInteger(marks) || marks < 1 || marks > 100) {
      toast.error("Marks must be between 1 and 100.");
      return;
    }

    const matchingTemplates = questionTemplates.filter(
      (item) =>
        item.language === aiForm.language &&
        item.topic === aiForm.topic &&
        item.difficulty === aiForm.difficulty
    );

    if (!matchingTemplates.length) {
      toast.warning(
        "No demo template matches this configuration. Try another topic or difficulty."
      );
      return;
    }

    if (count > matchingTemplates.length) {
      toast.warning(
        `Only ${matchingTemplates.length} matching demo question(s) available. Reduce the question count.`
      );
      return;
    }

    setGenerating(true);

    try {
      // Simulated AI request.
      // Replace this section with your backend API later.

      await new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );

      const generatedQuestions = matchingTemplates
        .slice(0, count)
        .map((item) => ({
          ...item,

          sampleTestCases: item.sampleTestCases.map(
            (test) => ({ ...test })
          ),

          id: `QUE-${crypto.randomUUID().slice(0, 8)}`,
          marks,
          source: "AI",
          status: "Draft",
          createdAt: new Date().toLocaleDateString("en-IN"),
        }));

      setQuestions((prev) => [
        ...generatedQuestions,
        ...prev,
      ]);

      toast.success(
        `${generatedQuestions.length} demo question(s) generated successfully.`
      );

    } catch {
      toast.error("Unable to generate questions.");
    } finally {
      setGenerating(false);
    }
  };

  // ================= SAMPLE TEST CASE MANAGEMENT =================

  const handleAddTestCase = () => {
    if (manualForm.sampleTestCases.length >= 10) {
      toast.warning("Maximum 10 sample test cases allowed.");
      return;
    }

    setManualForm((prev) => ({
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
    setManualForm((prev) => ({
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
    if (manualForm.sampleTestCases.length === 1) {
      toast.warning("At least one sample test case is required.");
      return;
    }

    setManualForm((prev) => ({
      ...prev,

      sampleTestCases: prev.sampleTestCases.filter(
        (item) => item.id !== id
      ),
    }));
  };

  // ================= RESET MANUAL FORM =================

  const resetManualForm = () => {
    setManualForm({
      ...initialManualForm,
      sampleTestCases: [{ ...initialManualForm.sampleTestCases[0] }],
    });

    setEditingId(null);
  };

  // ================= SAVE MANUAL QUESTION =================

  const handleSaveManualQuestion = (e) => {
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

    const missingField = requiredFields.some(
      (field) => !String(manualForm[field]).trim()
    );

    if (missingField) {
      toast.error("Please complete all required question fields.");
      return;
    }

    const marks = Number(manualForm.marks);

    if (!Number.isInteger(marks) || marks < 1 || marks > 100) {
      toast.error("Marks must be between 1 and 100.");
      return;
    }

    const invalidTestCases =
      manualForm.sampleTestCases.some(
        (item) =>
          !item.input.trim() ||
          !item.output.trim()
      );

    if (invalidTestCases) {
      toast.error("Please enter sample input and expected output.");
      return;
    }

    const duplicateQuestion = questions.some(
      (item) =>
        item.title.trim().toLowerCase() ===
          manualForm.title.trim().toLowerCase() &&
        item.language === manualForm.language &&
        item.id !== editingId
    );

    if (duplicateQuestion) {
      toast.warning("A question with this title already exists.");
      return;
    }

    const questionData = {
      ...manualForm,
      title: manualForm.title.trim(),
      marks,
    };

    if (editingId) {
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...questionData,
                source: item.source,
                status: "Draft",
              }
            : item
        )
      );

      toast.success("Question updated successfully.");

    } else {
      setQuestions((prev) => [
        {
          ...questionData,
          id: `QUE-${crypto.randomUUID().slice(0, 8)}`,
          source: "Manual",
          status: "Draft",
          createdAt: new Date().toLocaleDateString("en-IN"),
        },
        ...prev,
      ]);

      toast.success("Manual question created successfully.");
    }

    resetManualForm();
  };

  // ================= EDIT QUESTION =================

  const handleEditQuestion = (item) => {
    if (item.status !== "Draft") {
      toast.warning("Only draft questions can be edited here.");
      return;
    }

    setEditingId(item.id);

    setManualForm({
      title: item.title,
      language: item.language,
      topic: item.topic,
      difficulty: item.difficulty,
      problemStatement: item.problemStatement,
      inputFormat: item.inputFormat,
      outputFormat: item.outputFormat,
      constraints: item.constraints,
      marks: item.marks,

      sampleTestCases: item.sampleTestCases.map(
        (test) => ({ ...test })
      ),
    });

    setActiveTab("manual");
    setSelectedQuestion(null);

    toast.info("Question loaded into the editor.");
  };

  // ================= SUBMIT FOR REVIEW =================

  const handleSubmitForReview = (item) => {
    if (item.status !== "Draft") {
      toast.info("This question has already been submitted.");
      return;
    }

    setQuestions((prev) =>
      prev.map((question) =>
        question.id === item.id
          ? {
              ...question,
              status: "Pending Review",
            }
          : question
      )
    );

    setSelectedQuestion(null);

    if (editingId === item.id) {
      resetManualForm();
    }

    toast.success("Question marked as pending review in demo.");
  };

  // ================= SUBMIT ALL DRAFTS =================

  const handleSubmitAll = () => {
    const draftCount = questions.filter(
      (item) => item.status === "Draft"
    ).length;

    if (!draftCount) {
      toast.warning("No draft questions available.");
      return;
    }

    setQuestions((prev) =>
      prev.map((item) =>
        item.status === "Draft"
          ? {
              ...item,
              status: "Pending Review",
            }
          : item
      )
    );

    resetManualForm();

    toast.success(
      `${draftCount} question(s) marked as pending review.`
    );
  };

  // ================= DELETE QUESTION =================

  const confirmDelete = () => {
    if (!deleteQuestion) return;

    if (deleteQuestion.status !== "Draft") {
      toast.error("Only draft questions can be deleted.");
      setDeleteQuestion(null);
      return;
    }

    setQuestions((prev) =>
      prev.filter(
        (item) => item.id !== deleteQuestion.id
      )
    );

    if (editingId === deleteQuestion.id) {
      resetManualForm();
    }

    setDeleteQuestion(null);
    setSelectedQuestion(null);

    toast.success("Question deleted successfully.");
  };

  // ================= FILTER QUESTIONS =================

  const filteredQuestions = questions.filter(
    (item) =>
      questionFilter === "All" ||
      item.source === questionFilter ||
      item.status === questionFilter
  );

  // ================= RENDER COMPONENT =================

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= TOAST CONTAINER ================= */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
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
          Generate Questions
        </span>
      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Generate Questions
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create coding questions using AI assistance or manual creation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/faculty/review-questions")}
          className={secondaryButton}
        >
          <FiBookOpen size={17} />
          Review Questions
          <FiArrowRight size={15} />
        </button>
      </div>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white p-5"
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

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.background} ${item.color}`}
                >
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* ================= CREATION METHOD ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-2">

        {[
          {
            id: "ai",
            title: "AI Question Generation",
            description:
              "Generate coding problems based on language, topic and difficulty.",
            icon: FiCpu,
          },
          {
            id: "manual",
            title: "Manual Question Creation",
            description:
              "Create customized coding problems with complete specifications.",
            icon: FiEdit2,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`cursor-pointer rounded-xl border p-5 text-left transition-all ${
                activeTab === item.id
                  ? "border-[#EACDBB] bg-[#FFF8F3]"
                  : "border-gray-200 bg-white hover:border-[#EACDBB]"
              }`}
            >
              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                  <Icon size={25} />
                </div>

                <div className="flex-1">
                  <h2 className="font-semibold text-gray-800">
                    {item.title}
                  </h2>

                  <p className="mt-2 text-xs leading-6 text-gray-500">
                    {item.description}
                  </p>
                </div>

                {activeTab === item.id && (
                  <FiCheckCircle
                    size={20}
                    className="text-[#AD4719]"
                  />
                )}
              </div>
            </button>
          );
        })}

      </div>

      {/* ================= AI QUESTION GENERATION ================= */}

      {activeTab === "ai" && (
        <section className={`${sectionStyle} mb-7`}>

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
              <FiCpu size={24} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                AI Question Generator
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Configure your coding question requirements.
              </p>
            </div>

          </div>

          <form
            onSubmit={handleGenerateQuestions}
            noValidate
            className="space-y-6"
          >

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Language */}

              <div>
                <label className={labelStyle}>
                  Programming Language
                </label>

                <select
                  name="language"
                  value={aiForm.language}
                  onChange={handleAIChange}
                  className={inputStyle}
                >
                  {languages.map((language) => (
                    <option key={language} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
              </div>

              {/* Topic */}

              <div>
                <label className={labelStyle}>
                  Programming Topic
                </label>

                <select
                  name="topic"
                  value={aiForm.topic}
                  onChange={handleAIChange}
                  className={inputStyle}
                >
                  <option value="">Select Topic</option>

                  {topics[aiForm.language].map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              {/* Difficulty */}

              <div>
                <label className={labelStyle}>
                  Difficulty Level
                </label>

                <select
                  name="difficulty"
                  value={aiForm.difficulty}
                  onChange={handleAIChange}
                  className={inputStyle}
                >
                  {difficulties.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Questions */}

              <div>
                <label className={labelStyle}>
                  Number of Questions
                </label>

                <input
                  type="number"
                  name="questionCount"
                  min="1"
                  max="10"
                  value={aiForm.questionCount}
                  onChange={handleAIChange}
                  className={inputStyle}
                />
              </div>

              {/* Marks */}

              <div>
                <label className={labelStyle}>
                  Marks per Question
                </label>

                <input
                  type="number"
                  name="marks"
                  min="1"
                  max="100"
                  value={aiForm.marks}
                  onChange={handleAIChange}
                  className={inputStyle}
                />
              </div>

            </div>

            {/* Additional Instructions */}

            <div>
              <label className={labelStyle}>
                Additional Instructions
                <span className="ml-2 text-xs font-normal text-gray-400">
                  Optional
                </span>
              </label>

              <textarea
                name="instructions"
                value={aiForm.instructions}
                onChange={handleAIChange}
                rows={4}
                placeholder="Example: Include edge cases and realistic programming problems..."
                className={`${inputStyle} resize-none`}
              />
            </div>

            {/* AI Information */}

            <div className="flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

              <FiInfo
                size={21}
                className="mt-1 shrink-0 text-[#AD4719]"
              />

              <div>
                <h3 className="text-sm font-semibold text-[#AD4719]">
                  AI Generation Information
                </h3>

                <p className="mt-1 text-xs leading-6 text-gray-600">
                  Questions currently come from predefined demo templates.
                  Live AI generation and custom instruction processing
                  will be connected through the backend.
                </p>
              </div>

            </div>

            {/* Form Buttons */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                disabled={generating}
                onClick={() => {
                  setAIForm({ ...initialAIForm });
                  toast.info("AI configuration reset.");
                }}
                className={secondaryButton}
              >
                <FiRefreshCw size={16} />
                Reset
              </button>

              <button
                type="submit"
                disabled={generating}
                className={primaryButton}
              >
                {generating ? (
                  <FiRefreshCw
                    size={18}
                    className="animate-spin"
                  />
                ) : (
                  <FiCpu size={18} />
                )}

                {generating
                  ? "Generating Questions..."
                  : "Generate Questions"}
              </button>

            </div>
          </form>
        </section>
      )}

      {/* ================= MANUAL QUESTION CREATION ================= */}

      {activeTab === "manual" && (
        <section className={`${sectionStyle} mb-7`}>

          <div className="mb-6 flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
              <FiEdit2 size={23} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {editingId
                  ? "Edit Coding Question"
                  : "Create Coding Question"}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Define the problem, requirements and sample test cases.
              </p>
            </div>

          </div>

          <form
            onSubmit={handleSaveManualQuestion}
            noValidate
            className="space-y-6"
          >

            {/* Question Title */}

            <div>
              <label className={labelStyle}>
                Question Title *
              </label>

              <input
                type="text"
                name="title"
                value={manualForm.title}
                onChange={handleManualChange}
                placeholder="Enter coding question title"
                className={inputStyle}
              />
            </div>

            {/* Basic Configuration */}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

              <div>
                <label className={labelStyle}>
                  Language *
                </label>

                <select
                  name="language"
                  value={manualForm.language}
                  onChange={handleManualChange}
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
                <label className={labelStyle}>
                  Topic *
                </label>

                <select
                  name="topic"
                  value={manualForm.topic}
                  onChange={handleManualChange}
                  className={inputStyle}
                >
                  <option value="">Select Topic</option>

                  {topics[manualForm.language].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelStyle}>
                  Difficulty *
                </label>

                <select
                  name="difficulty"
                  value={manualForm.difficulty}
                  onChange={handleManualChange}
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
                <label className={labelStyle}>
                  Total Marks *
                </label>

                <input
                  type="number"
                  name="marks"
                  min="1"
                  max="100"
                  value={manualForm.marks}
                  onChange={handleManualChange}
                  className={inputStyle}
                />
              </div>

            </div>

            {/* Question Specification */}

            {[
              {
                name: "problemStatement",
                label: "Problem Statement",
                placeholder: "Explain the coding problem clearly...",
                rows: 6,
              },
              {
                name: "inputFormat",
                label: "Input Format",
                placeholder: "Describe how the input is provided...",
                rows: 3,
              },
              {
                name: "outputFormat",
                label: "Output Format",
                placeholder: "Describe the expected output...",
                rows: 3,
              },
              {
                name: "constraints",
                label: "Constraints",
                placeholder: "Example: 1 <= N <= 10000",
                rows: 3,
              },
            ].map((field) => (
              <div key={field.name}>

                <label
                  htmlFor={field.name}
                  className={labelStyle}
                >
                  {field.label} *
                </label>

                <textarea
                  id={field.name}
                  name={field.name}
                  value={manualForm[field.name]}
                  onChange={handleManualChange}
                  placeholder={field.placeholder}
                  rows={field.rows}
                  className={`${inputStyle} resize-y`}
                />

              </div>
            ))}

            {/* ================= SAMPLE TEST CASES ================= */}

            <section className="rounded-xl border border-gray-200 p-5">

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Sample Test Cases
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    These sample cases will be visible to students.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddTestCase}
                  className={secondaryButton}
                >
                  <FiPlus size={16} />
                  Add Test Case
                </button>

              </div>

              <div className="space-y-5">

                {manualForm.sampleTestCases.map(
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
                          aria-label={`Remove sample test case ${index + 1}`}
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
                            value={item.input}
                            onChange={(e) =>
                              handleTestCaseChange(
                                item.id,
                                "input",
                                e.target.value
                              )
                            }
                            rows={4}
                            placeholder={"5\n1 2 3 4 5"}
                            className={`${inputStyle} font-mono`}
                          />
                        </div>

                        <div>
                          <label className={labelStyle}>
                            Expected Output *
                          </label>

                          <textarea
                            value={item.output}
                            onChange={(e) =>
                              handleTestCaseChange(
                                item.id,
                                "output",
                                e.target.value
                              )
                            }
                            rows={4}
                            placeholder="15"
                            className={`${inputStyle} font-mono`}
                          />
                        </div>

                      </div>

                      <div className="mt-4">

                        <label className={labelStyle}>
                          Explanation (Optional)
                        </label>

                        <textarea
                          value={item.explanation}
                          onChange={(e) =>
                            handleTestCaseChange(
                              item.id,
                              "explanation",
                              e.target.value
                            )
                          }
                          rows={2}
                          placeholder="Explain how the expected output is calculated."
                          className={inputStyle}
                        />

                      </div>

                    </div>
                  )
                )}

              </div>

            </section>

            {/* ================= FORM BUTTONS ================= */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              <button
                type="button"
                onClick={() => {
                  resetManualForm();
                  toast.info("Question form cleared.");
                }}
                className={secondaryButton}
              >
                <FiX size={16} />
                {editingId ? "Cancel Editing" : "Clear Form"}
              </button>

              <button
                type="submit"
                className={primaryButton}
              >
                <FiSave size={17} />

                {editingId
                  ? "Update Question"
                  : "Save as Draft"}
              </button>

            </div>
          </form>

        </section>
      )}

      {/* ================= CREATED QUESTIONS ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Created Questions
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Preview, edit and submit draft questions for review.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSubmitAll}
              className={primaryButton}
            >
              <FiCheckCircle size={17} />
              Submit All Drafts
            </button>

          </div>

          {/* Filter Tabs */}

          <div className="mt-5 flex flex-wrap gap-2">

            {[
              "All",
              "AI",
              "Manual",
              "Draft",
              "Pending Review",
            ].map((item) => (

              <button
                key={item}
                type="button"
                onClick={() => setQuestionFilter(item)}
                className={`cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-medium ${
                  questionFilter === item
                    ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                    : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                }`}
              >
                {item === "All" ? "All Questions" : item}
              </button>

            ))}

          </div>

        </div>

        {/* ================= QUESTIONS TABLE ================= */}

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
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

              {filteredQuestions.map((item, index) => (

                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                >

                  <td className="px-5 py-4 text-gray-500">
                    {index + 1}
                  </td>

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
                        <FiCode size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.title}
                        </p>

                        <p className="mt-1 text-[11px] text-gray-500">
                          {item.topic}
                        </p>
                      </div>

                    </div>

                  </td>

                  <td className="px-5 py-4">

                    <span className="rounded-md bg-[#FFF3EB] px-3 py-1.5 text-xs font-semibold text-[#AD4719]">
                      {item.language}
                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${difficultyStyles[item.difficulty]}`}>
                      {item.difficulty}
                    </span>

                  </td>

                  <td className="px-5 py-4 font-semibold">
                    {item.marks}
                  </td>

                  <td className="px-5 py-4">

                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      item.source === "AI"
                        ? "bg-purple-50 text-purple-700"
                        : "bg-blue-50 text-blue-700"
                    }`}>
                      {item.source}
                    </span>

                  </td>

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
                        className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-[#AD4719] hover:bg-[#FFF3EB]"
                      >
                        <FiEye size={16} />
                      </button>

                      {item.status === "Draft" && (
                        <>
                          <button
                            type="button"
                            title="Edit Question"
                            aria-label={`Edit ${item.title}`}
                            onClick={() =>
                              handleEditQuestion(item)
                            }
                            className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-blue-600 hover:bg-blue-50"
                          >
                            <FiEdit2 size={15} />
                          </button>

                          <button
                            type="button"
                            title="Submit for Review"
                            aria-label={`Submit ${item.title} for review`}
                            onClick={() =>
                              handleSubmitForReview(item)
                            }
                            className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-green-600 hover:bg-green-50"
                          >
                            <FiCheckCircle size={16} />
                          </button>

                          <button
                            type="button"
                            title="Delete Question"
                            aria-label={`Delete ${item.title}`}
                            onClick={() =>
                              setDeleteQuestion(item)
                            }
                            className="cursor-pointer rounded-lg border border-gray-200 p-2.5 text-red-500 hover:bg-red-50"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </>
                      )}

                    </div>

                  </td>

                </tr>

              ))}

              {filteredQuestions.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">

                    <FiFileText
                      size={36}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Questions Found
                    </h3>

                    <p className="mt-2 text-xs text-gray-500">
                      Create or generate a question to get started.
                    </p>

                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
          Showing {filteredQuestions.length} of {questions.length} questions
        </div>

      </section>

      {/* ================= QUESTION PREVIEW MODAL ================= */}

      {selectedQuestion && (
        <div 
        onClick={() => setSelectedQuestion(null)}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]">

          <div
           onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="question-preview-title"
            className="max-h-[90vh] w-full max-w-[850px] overflow-y-auto rounded-2xl bg-white shadow-xl"
          >

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>
                <h2
                  id="question-preview-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Question Preview
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Review the complete coding question.
                </p>
              </div>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedQuestion(null)}
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <FiX size={23} />
              </button>

            </div>

            <div className="space-y-6 p-6">

              {/* Question Summary */}

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                <p className="text-xs font-semibold text-[#AD4719]">
                  {selectedQuestion.id}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-800">
                  {selectedQuestion.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {selectedQuestion.language} | {selectedQuestion.topic}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">

                  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${difficultyStyles[selectedQuestion.difficulty]}`}>
                    {selectedQuestion.difficulty}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#AD4719]">
                    {selectedQuestion.marks} Marks
                  </span>

                  <span className={`rounded-full px-3 py-1.5 text-xs ${statusStyles[selectedQuestion.status]}`}>
                    {selectedQuestion.status}
                  </span>

                </div>

              </div>

              {/* Problem Description */}

              {[
                {
                  label: "Problem Statement",
                  value: selectedQuestion.problemStatement,
                },
                {
                  label: "Input Format",
                  value: selectedQuestion.inputFormat,
                },
                {
                  label: "Output Format",
                  value: selectedQuestion.outputFormat,
                },
                {
                  label: "Constraints",
                  value: selectedQuestion.constraints,
                },
              ].map((item) => (

                <section key={item.label}>

                  <h3 className="mb-3 font-semibold text-gray-800">
                    {item.label}
                  </h3>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
                    {item.value}
                  </p>

                </section>

              ))}

              {/* Sample Cases */}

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
                          Example {index + 1}
                        </h4>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                          <div>
                            <p className="mb-2 text-xs font-semibold text-gray-500">
                              Input
                            </p>

                            <pre className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 font-mono text-xs">
                              {item.input}
                            </pre>
                          </div>

                          <div>
                            <p className="mb-2 text-xs font-semibold text-gray-500">
                              Output
                            </p>

                            <pre className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 font-mono text-xs">
                              {item.output}
                            </pre>
                          </div>

                        </div>

                        {item.explanation && (
                          <p className="mt-4 text-xs leading-6 text-gray-500">
                            <strong>Explanation: </strong>
                            {item.explanation}
                          </p>
                        )}

                      </div>

                    )
                  )}

                </div>

              </section>

              {/* Modal Buttons */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => setSelectedQuestion(null)}
                  className={secondaryButton}
                >
                  Close
                </button>

                {selectedQuestion.status === "Draft" && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        handleEditQuestion(selectedQuestion)
                      }
                      className={secondaryButton}
                    >
                      <FiEdit2 size={16} />
                      Edit Question
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleSubmitForReview(selectedQuestion)
                      }
                      className={primaryButton}
                    >
                      <FiCheckCircle size={16} />
                      Submit for Review
                    </button>
                  </>
                )}

              </div>

            </div>

          </div>

        </div>
      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}

      {deleteQuestion && (
        <div 
        onClick={() => setDeleteQuestion(null)}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 p-4 backdrop-blur-[2px]">

          <div
          onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-question-title"
            className="w-full max-w-[430px] rounded-2xl bg-white p-6 shadow-xl"
          >

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <FiTrash2 size={26} />
            </div>

            <h2
              id="delete-question-title"
              className="text-xl font-bold text-gray-800"
            >
              Delete Question
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Are you sure you want to delete{" "}
              <strong className="text-gray-800">
                {deleteQuestion.title}
              </strong>
              ?
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setDeleteQuestion(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="cursor-pointer rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete Question
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default GenerateQuestions;