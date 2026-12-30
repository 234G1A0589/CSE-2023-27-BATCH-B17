
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiRefreshCw,
  FiUsers,
  FiTarget,
  FiCheckCircle,
  FiClock,
  FiPlus,
  FiSearch,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiX,
  FiChevronRight,
  FiClipboard,
  FiAlertTriangle,
  FiTrendingUp,
  FiBookOpen,
  FiInfo,
} from "react-icons/fi";

// ================= DUMMY STUDENTS =================

const students = [
  {
    id: 1,
    fullName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    skillGaps: [],
  },
  {
    id: 2,
    fullName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    skillGaps: [
      { topic: "Searching and Sorting", score: 48 },
      { topic: "Pointers and Memory Management", score: 42 },
    ],
  },
  {
    id: 3,
    fullName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    skillGaps: [
      { topic: "Loops and Conditions", score: 56 },
      { topic: "Searching and Sorting", score: 35 },
      { topic: "Object-Oriented Programming", score: 30 },
      { topic: "Pointers and Memory Management", score: 38 },
    ],
  },
];

// ================= RECOVERY QUESTION BANK =================

const questionBank = [
  {
    id: "RQ001",
    title: "Find the Target Element",
    topic: "Searching and Sorting",
    language: "Python",
    difficulty: "Easy",
    marks: 20,
  },
  {
    id: "RQ002",
    title: "Binary Search Implementation",
    topic: "Searching and Sorting",
    language: "Python",
    difficulty: "Medium",
    marks: 20,
  },
  {
    id: "RQ003",
    title: "Sort Student Marks",
    topic: "Searching and Sorting",
    language: "Python",
    difficulty: "Easy",
    marks: 20,
  },
  {
    id: "RQ004",
    title: "Swap Values Using Pointers",
    topic: "Pointers and Memory Management",
    language: "C",
    difficulty: "Easy",
    marks: 20,
  },
  {
    id: "RQ005",
    title: "Access Array Using Pointers",
    topic: "Pointers and Memory Management",
    language: "C",
    difficulty: "Medium",
    marks: 20,
  },
  {
    id: "RQ006",
    title: "Dynamic Array Allocation",
    topic: "Pointers and Memory Management",
    language: "C",
    difficulty: "Medium",
    marks: 20,
  },
  {
    id: "RQ007",
    title: "Student Grade Classification",
    topic: "Loops and Conditions",
    language: "Python",
    difficulty: "Easy",
    marks: 20,
  },
  {
    id: "RQ008",
    title: "Calculate Total Electricity Bill",
    topic: "Loops and Conditions",
    language: "Python",
    difficulty: "Easy",
    marks: 20,
  },
  {
    id: "RQ009",
    title: "Generate Multiplication Table",
    topic: "Loops and Conditions",
    language: "Python",
    difficulty: "Easy",
    marks: 20,
  },
  {
    id: "RQ010",
    title: "Create a Student Class",
    topic: "Object-Oriented Programming",
    language: "Java",
    difficulty: "Easy",
    marks: 20,
  },
  {
    id: "RQ011",
    title: "Employee Inheritance System",
    topic: "Object-Oriented Programming",
    language: "Java",
    difficulty: "Medium",
    marks: 20,
  },
  {
    id: "RQ012",
    title: "Bank Account Encapsulation",
    topic: "Object-Oriented Programming",
    language: "Java",
    difficulty: "Medium",
    marks: 20,
  },
];

// ================= DUMMY RECOVERY ASSESSMENTS =================

const initialRecoveries = [
  {
    id: "REC001",
    title: "Searching Algorithms Recovery",
    studentId: 2,
    topic: "Searching and Sorting",
    language: "Python",
    previousScore: 48,
    targetScore: 60,
    questionIds: ["RQ001", "RQ002", "RQ003"],
    duration: 45,
    assignedDate: "2026-11-29",
    dueDate: "2026-12-05",
    status: "Assigned",
    recoveryScore: null,
    instructions: "Practice linear and binary search before attempting.",
  },
  {
    id: "REC002",
    title: "Conditional Statements Recovery",
    studentId: 3,
    topic: "Loops and Conditions",
    language: "Python",
    previousScore: 45,
    targetScore: 60,
    questionIds: ["RQ007", "RQ008", "RQ009"],
    duration: 45,
    assignedDate: "2026-11-20",
    dueDate: "2026-11-27",
    status: "Completed",
    recoveryScore: 56,
    instructions: "Focus on conditional statements and loops.",
  },
  {
    id: "REC003",
    title: "OOP Fundamentals Recovery",
    studentId: 3,
    topic: "Object-Oriented Programming",
    language: "Java",
    previousScore: 30,
    targetScore: 60,
    questionIds: ["RQ010", "RQ011"],
    duration: 40,
    assignedDate: "2026-11-30",
    dueDate: "2026-12-06",
    status: "In Progress",
    recoveryScore: null,
    instructions: "Review classes, objects and inheritance.",
  },
];

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-800
  outline-none focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
`;

const primaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg bg-[#AD4719]
  px-5 py-3 text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
  disabled:cursor-not-allowed disabled:opacity-40
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg border border-gray-200
  bg-white px-4 py-2.5 text-sm font-medium
  text-gray-600 hover:bg-gray-50
`;

const actionButton = `
  flex h-9 w-9 cursor-pointer items-center
  justify-center rounded-lg border border-gray-200
  transition-all disabled:cursor-not-allowed
  disabled:opacity-40
`;

const labelStyle =
  "mb-2 block text-sm font-medium text-gray-700";

// ================= HELPER FUNCTIONS =================

const getStudent = (id) =>
  students.find((student) => student.id === Number(id));

const today = () => {
  const date = new Date();

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
};

const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-GB")
    : "--";

const getPriority = (score) => {
  if (score < 40) return "Critical";
  if (score < 50) return "High";
  return "Moderate";
};

const getStatus = (record) => {
  if (
    record.status !== "Completed" &&
    record.dueDate < today()
  ) {
    return "Overdue";
  }

  return record.status;
};

const getOutcome = (record) => {
  if (record.recoveryScore === null) return "Pending";

  return record.recoveryScore >= record.targetScore
    ? "Recovered"
    : "Needs Practice";
};

const getMarks = (ids) =>
  questionBank
    .filter((question) => ids.includes(question.id))
    .reduce((sum, question) => sum + question.marks, 0);

const getBadgeStyle = (status) => {
  switch (status) {
    case "Completed":
    case "Recovered":
      return "bg-green-50 text-green-700";

    case "Assigned":
      return "bg-blue-50 text-blue-700";

    case "In Progress":
    case "Moderate":
    case "Pending":
      return "bg-amber-50 text-amber-700";

    case "High":
    case "Needs Practice":
      return "bg-orange-50 text-orange-700";

    case "Critical":
    case "Overdue":
      return "bg-red-50 text-red-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

const emptyForm = {
  title: "",
  studentId: "",
  topic: "",
  language: "",
  previousScore: 0,
  targetScore: 60,
  questionIds: [],
  duration: 45,
  dueDate: "",
  instructions: "",
};

// ================= REUSABLE COMPONENTS =================

const StatusBadge = ({ status }) => (
  <span
    className={`
      inline-flex rounded-full px-3 py-1.5
      text-xs font-medium ${getBadgeStyle(status)}
    `}
  >
    {status}
  </span>
);

const ProgressBar = ({ label, score, color = "bg-[#AD4719]" }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-gray-800">
        {score}%
      </span>
    </div>

    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${Math.max(0, Math.min(100, score))}%` }}
      />
    </div>
  </div>
);

const Modal = ({
  title,
  subtitle,
  onClose,
  children,
  width = "max-w-[850px]",
}) => (
  <div
    onClick={onClose}
    className="
      fixed inset-0 z-[9999] flex items-center
      justify-center bg-black/20
      backdrop-blur-[2px] p-4
    "
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => e.stopPropagation()}
      className={`
        w-full ${width} max-h-[90vh]
        overflow-y-auto hide-scrollbar rounded-2xl
        border border-gray-200 bg-white shadow-xl
      `}
    >
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-xs text-gray-500">
              {subtitle}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-800"
        >
          <FiX size={23} />
        </button>
      </div>

      {children}
    </div>
  </div>
);

// ================= MAIN COMPONENT =================

const SkillRecovery = () => {
  const location = useLocation();

  const navigationStudent = getStudent(
    location.state?.studentId
  );

  const navigationTopic =
    navigationStudent?.skillGaps.find(
      (gap) =>
        gap.topic === location.state?.skillGaps?.[0]?.topic
    );

  // ================= STATES =================

  const [recoveries, setRecoveries] =
    useState(initialRecoveries);

  const [search, setSearch] = useState("");

  const [departmentFilter, setDepartmentFilter] =
    useState("All");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [topicFilter, setTopicFilter] =
    useState("All");

  const [showForm, setShowForm] = useState(
    Boolean(navigationStudent?.skillGaps.length)
  );

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(() => ({
    ...emptyForm,
    studentId: navigationStudent
      ? String(navigationStudent.id)
      : "",
    topic: navigationTopic?.topic || "",
    previousScore: navigationTopic?.score || 0,
    title: navigationTopic
      ? `${navigationTopic.topic} Recovery`
      : "",
    language: navigationTopic
      ? questionBank.find(
          (question) => question.topic === navigationTopic.topic
        )?.language || ""
      : "",
  }));

  const [selectedRecoveryId, setSelectedRecoveryId] =
    useState(null);

  const [deleteTarget, setDeleteTarget] =
    useState(null);

  // ================= DERIVED DATA =================

  const selectedStudent = getStudent(form.studentId);

  const selectedRecovery = recoveries.find(
    (record) => record.id === selectedRecoveryId
  );

  const eligibleStudents = students.filter(
    (student) => student.skillGaps.length > 0
  );

  const availableQuestions = questionBank.filter(
    (question) =>
      question.topic === form.topic &&
      question.language === form.language
  );

  const selectedQuestions = questionBank.filter(
    (question) => form.questionIds.includes(question.id)
  );

  const totalMarks = getMarks(form.questionIds);

  const completed = recoveries.filter(
    (record) => record.status === "Completed"
  );

  const scoredRecoveries = completed.filter(
    (record) => Number.isFinite(record.recoveryScore)
  );

  const recovered = scoredRecoveries.filter(
    (record) => getOutcome(record) === "Recovered"
  );

  const averageImprovement =
    scoredRecoveries.length > 0
      ? Math.round(
          scoredRecoveries.reduce(
            (sum, record) =>
              sum + record.recoveryScore - record.previousScore,
            0
          ) / scoredRecoveries.length
        )
      : 0;

  const stats = [
    {
      title: "Recovery Assessments",
      value: recoveries.length,
      icon: FiRefreshCw,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Assigned",
      value: recoveries.filter(
        (record) => getStatus(record) === "Assigned"
      ).length,
      icon: FiUsers,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "In Progress",
      value: recoveries.filter(
        (record) => getStatus(record) === "In Progress"
      ).length,
      icon: FiClock,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Completed",
      value: completed.length,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Average Improvement",
      value: `${averageImprovement > 0 ? "+" : ""}${averageImprovement} pts`,
      icon: FiTrendingUp,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
  ];

  // ================= FILTER RECORDS =================

  const filteredRecoveries = recoveries.filter((record) => {
    const student = getStudent(record.studentId);

    if (!student) return false;

    const value = search.trim().toLowerCase();

    return (
      (
        record.title.toLowerCase().includes(value) ||
        record.id.toLowerCase().includes(value) ||
        student.fullName.toLowerCase().includes(value) ||
        student.rollNumber.toLowerCase().includes(value)
      ) &&
      (
        departmentFilter === "All" ||
        student.department === departmentFilter
      ) &&
      (
        statusFilter === "All" ||
        getStatus(record) === statusFilter
      ) &&
      (
        topicFilter === "All" ||
        record.topic === topicFilter
      )
    );
  });

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setStatusFilter("All");
    setTopicFilter("All");
  };

  // ================= OPEN CREATE MODAL =================

  const openCreateModal = (student = null, gap = null) => {
    setEditingId(null);

    setForm({
      ...emptyForm,
      studentId: student ? String(student.id) : "",
      topic: gap?.topic || "",
      previousScore: gap?.score || 0,
      title: gap ? `${gap.topic} Recovery` : "",
      language: gap
        ? questionBank.find(
            (question) => question.topic === gap.topic
          )?.language || ""
        : "",
    });

    setShowForm(true);
  };

  const closeFormModal = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  // ================= EDIT RECOVERY =================

  const handleEdit = (record) => {
    if (record.status !== "Assigned") {
      toast.warning(
        "Only assessments that have not started can be edited."
      );
      return;
    }

    setEditingId(record.id);

    setForm({
      title: record.title,
      studentId: String(record.studentId),
      topic: record.topic,
      language: record.language,
      previousScore: record.previousScore,
      targetScore: record.targetScore,
      questionIds: [...record.questionIds],
      duration: record.duration,
      dueDate: record.dueDate,
      instructions: record.instructions,
    });

    setShowForm(true);
  };

  // ================= HANDLE STUDENT CHANGE =================

  const handleStudentChange = (e) => {
    setForm((prev) => ({
      ...prev,
      studentId: e.target.value,
      topic: "",
      language: "",
      previousScore: 0,
      questionIds: [],
      title: "",
    }));
  };

  // ================= HANDLE TOPIC CHANGE =================

  const handleTopicChange = (e) => {
    const topic = e.target.value;

    const gap = selectedStudent?.skillGaps.find(
      (item) => item.topic === topic
    );

    const language =
      questionBank.find(
        (question) => question.topic === topic
      )?.language || "";

    setForm((prev) => ({
      ...prev,
      topic,
      language,
      previousScore: gap?.score || 0,
      questionIds: [],
      title: topic ? `${topic} Recovery` : "",
    }));
  };

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= QUESTION SELECTION =================

  const toggleQuestion = (questionId) => {
    setForm((prev) => ({
      ...prev,
      questionIds: prev.questionIds.includes(questionId)
        ? prev.questionIds.filter((id) => id !== questionId)
        : [...prev.questionIds, questionId],
    }));
  };

  const selectAllQuestions = () => {
    const ids = availableQuestions.map(
      (question) => question.id
    );

    const allSelected = ids.every(
      (id) => form.questionIds.includes(id)
    );

    setForm((prev) => ({
      ...prev,
      questionIds: allSelected ? [] : ids,
    }));
  };

  // ================= SAVE RECOVERY ASSESSMENT =================

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = form.title.trim();

    const duration = Number(form.duration);

    const targetScore = Number(form.targetScore);

    const gap = selectedStudent?.skillGaps.find(
      (item) => item.topic === form.topic
    );

    if (
      !title ||
      !selectedStudent ||
      !gap ||
      !form.language ||
      !form.dueDate
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (form.questionIds.length === 0) {
      toast.error("Select at least one recovery question.");
      return;
    }

    if (
      !form.questionIds.every(
        (id) =>
          availableQuestions.some(
            (question) => question.id === id
          )
      )
    ) {
      toast.error("Invalid recovery question selection.");
      return;
    }

    if (
      !Number.isInteger(duration) ||
      duration < 10 ||
      duration > 180
    ) {
      toast.error("Duration must be between 10 and 180 minutes.");
      return;
    }

    if (
      !Number.isFinite(targetScore) ||
      targetScore < 60 ||
      targetScore > 100
    ) {
      toast.error("Target score must be between 60% and 100%.");
      return;
    }

    if (form.dueDate < today()) {
      toast.error("Due date cannot be in the past.");
      return;
    }

    const duplicate = recoveries.some(
      (record) =>
        record.id !== editingId &&
        record.studentId === Number(form.studentId) &&
        record.topic === form.topic &&
        record.status !== "Completed"
    );

    if (duplicate) {
      toast.warning(
        "This student already has an active recovery assessment for this topic."
      );
      return;
    }

    const data = {
      title,
      studentId: Number(form.studentId),
      topic: form.topic,
      language: form.language,
      previousScore: gap.score,
      targetScore,
      questionIds: [...new Set(form.questionIds)],
      duration,
      dueDate: form.dueDate,
      instructions: form.instructions.trim(),
    };

    if (editingId) {
      const existing = recoveries.find(
        (record) => record.id === editingId
      );

      if (!existing || existing.status !== "Assigned") {
        toast.error("This recovery assessment cannot be edited.");
        return;
      }

      setRecoveries((prev) =>
        prev.map((record) =>
          record.id === editingId
            ? { ...record, ...data }
            : record
        )
      );

      toast.success("Recovery assessment updated successfully.");
    } else {
      const newRecord = {
        id: `REC-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        ...data,
        assignedDate: today(),
        status: "Assigned",
        recoveryScore: null,
      };

      setRecoveries((prev) => [...prev, newRecord]);

      toast.success("Skill recovery assessment assigned successfully.");
    }

    closeFormModal();
  };

  // ================= DELETE RECOVERY =================

  const requestDelete = (record) => {
    if (record.status !== "Assigned") {
      toast.warning(
        "Started or completed assessments cannot be deleted."
      );
      return;
    }

    setDeleteTarget(record);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    const existing = recoveries.find(
      (record) => record.id === deleteTarget.id
    );

    if (!existing || existing.status !== "Assigned") {
      toast.error("This recovery assessment cannot be deleted.");
      setDeleteTarget(null);
      return;
    }

    setRecoveries((prev) =>
      prev.filter(
        (record) => record.id !== deleteTarget.id
      )
    );

    setDeleteTarget(null);

    toast.success("Recovery assessment deleted successfully.");
  };

  // ================= PAGE UI =================

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        <span>Faculty</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Skill Recovery Assessment
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Skill Recovery Assessment
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create targeted assessments to improve weak programming skills.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openCreateModal()}
          className={primaryButton}
        >
          <FiPlus size={18} />
          Create Recovery Assessment
        </button>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-5 hover:border-[#EACDBB]"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-gray-500">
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

      {/* ================= INFORMATION ================= */}

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
        <FiInfo
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div>
          <h3 className="text-sm font-semibold text-[#AD4719]">
            Personalized Skill Recovery
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Assign topic-specific coding questions to students with
            skill scores below 60%. Compare previous and recovery
            scores to measure improvement.
          </p>

          <p className="mt-2 text-xs font-medium text-[#AD4719]">
            Demo Mode: Student scores and recovery results use sample data.
          </p>
        </div>
      </div>

      {/* ================= STUDENTS REQUIRING RECOVERY ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-gray-800">
          Students Requiring Recovery
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Create personalized assessments for identified skill gaps.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
          {eligibleStudents.map((student) => (
            <div
              key={student.id}
              className="rounded-xl border border-gray-200 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-lg font-bold text-[#AD4719]">
                  {student.fullName.charAt(0)}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {student.fullName}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {student.rollNumber} · {student.department}
                    {" · Year "}
                    {student.year} - {student.section}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {student.skillGaps.map((gap) => {
                  const active = recoveries.some(
                    (record) =>
                      record.studentId === student.id &&
                      record.topic === gap.topic &&
                      record.status !== "Completed"
                  );

                  return (
                    <div
                      key={gap.topic}
                      className="rounded-lg border border-gray-100 p-3"
                    >
                      <ProgressBar
                        label={gap.topic}
                        score={gap.score}
                        color="bg-orange-500"
                      />

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <StatusBadge status={getPriority(gap.score)} />

                        <button
                          type="button"
                          disabled={active}
                          onClick={() => openCreateModal(student, gap)}
                          className="
                            flex cursor-pointer items-center gap-1.5
                            text-xs font-semibold text-[#AD4719]
                            hover:underline disabled:cursor-not-allowed
                            disabled:text-gray-400
                          "
                        >
                          {active ? (
                            "Already Assigned"
                          ) : (
                            <>
                              <FiPlus size={14} />
                              Assign Recovery
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= RECOVERY ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 lg:grid-cols-2">

        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-800">
            Recovery Completion
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Overall completion of assigned recovery assessments.
          </p>

          <div className="mt-6">
            <ProgressBar
              label="Completed Assessments"
              score={
                recoveries.length
                  ? Math.round(completed.length / recoveries.length * 100)
                  : 0
              }
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-200 p-4">
              <p className="text-xs text-gray-500">Completed</p>
              <h3 className="mt-2 text-2xl font-bold text-green-600">
                {completed.length}
              </h3>
            </div>

            <div className="rounded-lg border border-gray-200 p-4">
              <p className="text-xs text-gray-500">Remaining</p>
              <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                {recoveries.length - completed.length}
              </h3>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="text-base font-semibold text-gray-800">
            Recovery Effectiveness
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Target achievement among scored recovery assessments.
          </p>

          <div className="mt-6">
            <ProgressBar
              label="Target Achievement"
              score={
                scoredRecoveries.length
                  ? Math.round(
                      recovered.length / scoredRecoveries.length * 100
                    )
                  : 0
              }
              color="bg-green-500"
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-200 p-4">
              <p className="text-xs text-gray-500">Recovered</p>

              <h3 className="mt-2 text-2xl font-bold text-green-600">
                {recovered.length}
              </h3>
            </div>

            <div className="rounded-lg border border-gray-200 p-4">
              <p className="text-xs text-gray-500">Needs Practice</p>

              <h3 className="mt-2 text-2xl font-bold text-orange-600">
                {scoredRecoveries.length - recovered.length}
              </h3>
            </div>
          </div>
        </section>

      </div>

      {/* ================= RECOVERY TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Recovery Assessment Records
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Manage assigned assessments and monitor student improvement.
          </p>

          <div className="relative mt-5">
            <FiSearch
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student, roll number or recovery assessment..."
              className={`${inputStyle} pl-10`}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className={`${inputStyle} !w-auto cursor-pointer`}
              aria-label="Filter department"
            >
              <option value="All">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`${inputStyle} !w-auto cursor-pointer`}
              aria-label="Filter status"
            >
              <option value="All">All Status</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Overdue">Overdue</option>
            </select>

            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className={`${inputStyle} !w-auto max-w-full cursor-pointer`}
              aria-label="Filter topic"
            >
              <option value="All">All Topics</option>

              {[...new Set(
                questionBank.map((question) => question.topic)
              )].map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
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

        <div className="overflow-x-auto codedex-sidebar-scroll">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">
              <tr className="text-xs text-gray-500">
                {[
                  "S.No",
                  "Student",
                  "Recovery Assessment",
                  "Previous Score",
                  "Target",
                  "Recovery Score",
                  "Due Date",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>

              {filteredRecoveries.map((record, index) => {
                const student = getStudent(record.studentId);

                return (
                  <tr
                    key={record.id}
                    className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                  >
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] font-bold text-[#AD4719]">
                          {student.fullName.charAt(0)}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-800">
                            {student.fullName}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {student.rollNumber}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p
                        title={record.title}
                        className="max-w-[220px] truncate font-medium text-gray-800"
                      >
                        {record.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {record.language} · {record.questionIds.length} Questions
                      </p>

                      <p className="mt-1 text-[10px] text-gray-400">
                        {record.id}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold text-red-500">
                      {record.previousScore}%
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#AD4719]">
                      {record.targetScore}%
                    </td>

                    <td className="px-5 py-4">
                      {record.recoveryScore === null ? (
                        <span className="text-xs text-gray-400">
                          Pending
                        </span>
                      ) : (
                        <div>
                          <p
                            className={`font-semibold ${
                              record.recoveryScore >= record.targetScore
                                ? "text-green-600"
                                : "text-orange-600"
                            }`}
                          >
                            {record.recoveryScore}%
                          </p>

                          <p className="mt-1 text-[10px] text-gray-500">
                            {record.recoveryScore >= record.previousScore ? "+" : ""}
                            {record.recoveryScore - record.previousScore} pts
                          </p>
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4 text-xs text-gray-600">
                      {formatDate(record.dueDate)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={getStatus(record)} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          title="View Recovery Assessment"
                          aria-label={`View ${record.id}`}
                          onClick={() => setSelectedRecoveryId(record.id)}
                          className={`${actionButton} text-blue-600 hover:bg-blue-50`}
                        >
                          <FiEye size={16} />
                        </button>

                        <button
                          type="button"
                          title="Edit Recovery Assessment"
                          aria-label={`Edit ${record.id}`}
                          disabled={record.status !== "Assigned"}
                          onClick={() => handleEdit(record)}
                          className={`${actionButton} text-[#AD4719] hover:bg-[#FFF3EB]`}
                        >
                          <FiEdit2 size={15} />
                        </button>

                        <button
                          type="button"
                          title="Delete Recovery Assessment"
                          aria-label={`Delete ${record.id}`}
                          disabled={record.status !== "Assigned"}
                          onClick={() => requestDelete(record)}
                          className={`${actionButton} text-red-500 hover:bg-red-50`}
                        >
                          <FiTrash2 size={15} />
                        </button>

                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredRecoveries.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-5 py-16 text-center">
                    <FiRefreshCw
                      size={35}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Recovery Assessments Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Create a recovery assessment or change your filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719] hover:underline"
                    >
                      Clear Filters
                    </button>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4">
          <p className="text-xs text-gray-500">
            Showing {filteredRecoveries.length} of {recoveries.length} recovery assessments
          </p>
        </div>

      </section>

      {/* ================= CREATE / EDIT MODAL ================= */}

      {showForm && (
        <Modal
          title={
            editingId
              ? "Edit Recovery Assessment"
              : "Create Skill Recovery Assessment"
          }
          subtitle="Configure a personalized programming assessment."
          onClose={closeFormModal}
          width="max-w-[950px]"
        >

          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-6 p-6"
          >

            {/* ================= STUDENT SELECTION ================= */}

            <section>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
                <FiUsers className="text-[#AD4719]" />
                1. Select Student and Weak Topic
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className={labelStyle}>
                    Student <span className="text-red-500">*</span>
                  </label>

                  <select
                    value={form.studentId}
                    onChange={handleStudentChange}
                    className={`${inputStyle} cursor-pointer`}
                  >
                    <option value="">Select Student</option>

                    {eligibleStudents.map((student) => (
                      <option key={student.id} value={student.id}>
                        {student.fullName} - {student.rollNumber}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>
                    Weak Topic <span className="text-red-500">*</span>
                  </label>

                  <select
                    value={form.topic}
                    onChange={handleTopicChange}
                    disabled={!selectedStudent}
                    className={`${inputStyle} cursor-pointer disabled:bg-gray-50`}
                  >
                    <option value="">Select Weak Topic</option>

                    {selectedStudent?.skillGaps.map((gap) => (
                      <option key={gap.topic} value={gap.topic}>
                        {gap.topic} ({gap.score}%)
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {form.topic && (
                <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4 sm:grid-cols-4">

                  {[
                    ["Current Skill Score", `${form.previousScore}%`],
                    ["Minimum Target", "60%"],
                    ["Language", form.language],
                    ["Recovery Priority", getPriority(form.previousScore)],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-xs text-gray-500">{label}</p>

                      <p className="mt-2 text-sm font-bold text-[#AD4719]">
                        {value}
                      </p>
                    </div>
                  ))}

                </div>
              )}
            </section>

            {/* ================= ASSESSMENT CONFIGURATION ================= */}

            <section className="border-t border-gray-100 pt-6">

              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
                <FiClipboard className="text-[#AD4719]" />
                2. Assessment Configuration
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="sm:col-span-2">
                  <label className={labelStyle}>
                    Assessment Title <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter recovery assessment title"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    Programming Language
                  </label>

                  <input
                    type="text"
                    value={form.language}
                    readOnly
                    placeholder="Automatically selected"
                    className={`${inputStyle} bg-gray-50`}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    Duration (Minutes)
                  </label>

                  <input
                    type="number"
                    name="duration"
                    min="10"
                    max="180"
                    value={form.duration}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    Target Skill Score (%)
                  </label>

                  <input
                    type="number"
                    name="targetScore"
                    min="60"
                    max="100"
                    value={form.targetScore}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    Due Date <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="date"
                    name="dueDate"
                    min={today()}
                    value={form.dueDate}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

              </div>
            </section>

            {/* ================= QUESTION SELECTION ================= */}

            <section className="border-t border-gray-100 pt-6">

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <FiBookOpen className="text-[#AD4719]" />
                  3. Select Recovery Questions
                </h3>

                {availableQuestions.length > 0 && (
                  <button
                    type="button"
                    onClick={selectAllQuestions}
                    className="cursor-pointer text-xs font-semibold text-[#AD4719] hover:underline"
                  >
                    {availableQuestions.every(
                      (question) => form.questionIds.includes(question.id)
                    )
                      ? "Clear Selection"
                      : "Select All Questions"}
                  </button>
                )}
              </div>

              {availableQuestions.length > 0 ? (
                <div className="max-h-[320px] space-y-3 overflow-y-auto hide-scrollbar">

                  {availableQuestions.map((question) => (
                    <label
                      key={question.id}
                      className={`
                        flex cursor-pointer items-center gap-4
                        rounded-xl border p-4
                        ${
                          form.questionIds.includes(question.id)
                            ? "border-[#EACDBB] bg-[#FFF8F3]"
                            : "border-gray-200 bg-white"
                        }
                      `}
                    >
                      <input
                        type="checkbox"
                        checked={form.questionIds.includes(question.id)}
                        onChange={() => toggleQuestion(question.id)}
                        className="h-4 w-4 shrink-0 cursor-pointer accent-[#AD4719]"
                      />

                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-gray-800">
                          {question.title}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {question.id} · {question.language} · {question.difficulty}
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-[#AD4719]">
                        {question.marks} Marks
                      </span>
                    </label>
                  ))}

                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
                  <FiBookOpen
                    size={30}
                    className="mx-auto mb-3 text-gray-400"
                  />

                  <p className="text-sm text-gray-500">
                    Select a weak topic to display available questions.
                  </p>
                </div>
              )}

            </section>

            {/* ================= INSTRUCTIONS ================= */}

            <section className="border-t border-gray-100 pt-6">
              <label className={labelStyle}>
                4. Assessment Instructions
              </label>

              <textarea
                name="instructions"
                value={form.instructions}
                onChange={handleChange}
                rows={4}
                placeholder="Enter learning guidance and assessment instructions..."
                className={`${inputStyle} resize-none`}
              />
            </section>

            {/* ================= SUMMARY ================= */}

            <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#AD4719]">
                <FiTarget size={18} />
                Recovery Assessment Summary
              </h3>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">

                {[
                  ["Selected Questions", selectedQuestions.length],
                  ["Total Marks", totalMarks],
                  ["Duration", `${form.duration} Min`],
                  ["Target Score", `${form.targetScore}%`],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-[#F1DFD3] bg-white p-4"
                  >
                    <p className="text-xs text-gray-500">{label}</p>

                    <h3 className="mt-2 text-xl font-bold text-[#AD4719]">
                      {value}
                    </h3>
                  </div>
                ))}

              </div>

              {form.topic && (
                <p className="mt-4 text-xs font-medium text-[#AD4719]">
                  Required improvement:{" "}
                  {Math.max(
                    0,
                    Number(form.targetScore) - form.previousScore
                  )}{" "}
                  percentage points
                </p>
              )}
            </section>

            {/* ================= FOOTER ================= */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={closeFormModal}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button type="submit" className={primaryButton}>
                <FiCheckCircle size={17} />

                {editingId
                  ? "Save Changes"
                  : "Assign Recovery Assessment"}
              </button>
            </div>

          </form>
        </Modal>
      )}

      {/* ================= VIEW DETAILS MODAL ================= */}

      {selectedRecovery && (
        <Modal
          title="Recovery Assessment Details"
          subtitle={selectedRecovery.id}
          onClose={() => setSelectedRecoveryId(null)}
        >

          <div className="space-y-6 p-6">

            <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-gray-800">
                  {selectedRecovery.title}
                </h3>

                <StatusBadge status={getStatus(selectedRecovery)} />
              </div>

              <p className="mt-2 text-sm text-gray-500">
                {getStudent(selectedRecovery.studentId)?.fullName}
                {" · "}
                {getStudent(selectedRecovery.studentId)?.rollNumber}
              </p>
            </div>

            {/* ================= GENERAL DETAILS ================= */}

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

              {[
                ["Weak Topic", selectedRecovery.topic],
                ["Language", selectedRecovery.language],
                ["Total Questions", selectedRecovery.questionIds.length],
                ["Total Marks", getMarks(selectedRecovery.questionIds)],
                ["Duration", `${selectedRecovery.duration} Minutes`],
                ["Assigned Date", formatDate(selectedRecovery.assignedDate)],
                ["Due Date", formatDate(selectedRecovery.dueDate)],
                ["Priority", getPriority(selectedRecovery.previousScore)],
                ["Recovery Outcome", getOutcome(selectedRecovery)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-gray-200 p-4"
                >
                  <p className="text-xs text-gray-500">{label}</p>

                  <p className="mt-2 text-sm font-semibold text-gray-800">
                    {value}
                  </p>
                </div>
              ))}

            </div>

            {/* ================= SCORE COMPARISON ================= */}

            <section className="rounded-xl border border-gray-200 p-5">
              <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-gray-800">
                <FiTrendingUp className="text-[#AD4719]" />
                Skill Improvement Analysis
              </h3>

              <div className="space-y-5">
                <ProgressBar
                  label="Previous Skill Score"
                  score={selectedRecovery.previousScore}
                  color="bg-orange-500"
                />

                <ProgressBar
                  label="Target Skill Score"
                  score={selectedRecovery.targetScore}
                />

                {selectedRecovery.recoveryScore !== null ? (
                  <>
                    <ProgressBar
                      label="Recovery Score"
                      score={selectedRecovery.recoveryScore}
                      color="bg-green-500"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 p-4">
                      <div>
                        <p className="text-xs text-gray-500">
                          Score Improvement
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-[#AD4719]">
                          {selectedRecovery.recoveryScore >= selectedRecovery.previousScore
                            ? "+"
                            : ""}
                          {selectedRecovery.recoveryScore - selectedRecovery.previousScore} pts
                        </h3>
                      </div>

                      <StatusBadge status={getOutcome(selectedRecovery)} />
                    </div>
                  </>
                ) : (
                  <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
                    Recovery score will be available after assessment completion.
                  </div>
                )}
              </div>
            </section>

            {/* ================= ASSIGNED QUESTIONS ================= */}

            <section>
              <h3 className="mb-4 text-sm font-semibold text-gray-800">
                Assigned Recovery Questions
              </h3>

              <div className="space-y-3">
                {questionBank
                  .filter((question) =>
                    selectedRecovery.questionIds.includes(question.id)
                  )
                  .map((question, index) => (
                    <div
                      key={question.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] font-bold text-[#AD4719]">
                          {index + 1}
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-gray-800">
                            {question.title}
                          </h3>

                          <p className="mt-1 text-xs text-gray-500">
                            {question.language} · {question.difficulty}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-semibold text-[#AD4719]">
                        {question.marks} Marks
                      </span>
                    </div>
                  ))}
              </div>
            </section>

            {/* ================= INSTRUCTIONS ================= */}

            <section>
              <h3 className="mb-3 text-sm font-semibold text-gray-800">
                Assessment Instructions
              </h3>

              <p className="whitespace-pre-wrap break-words rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                {selectedRecovery.instructions || "No instructions provided."}
              </p>
            </section>

            <div className="flex justify-end border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={() => setSelectedRecoveryId(null)}
                className={secondaryButton}
              >
                Close
              </button>
            </div>

          </div>
        </Modal>
      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}

      {deleteTarget && (
        <Modal
          title="Delete Recovery Assessment"
          onClose={() => setDeleteTarget(null)}
          width="max-w-[450px]"
        >

          <div className="p-6">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <FiAlertTriangle size={28} />
            </div>

            <p className="text-sm leading-6 text-gray-600">
              Are you sure you want to delete{" "}
              <strong>{deleteTarget.title}</strong>?
            </p>

            <p className="mt-3 text-xs leading-6 text-gray-500">
              The student account and original skill analysis records
              will not be affected.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>

        </Modal>
      )}

    </div>
  );
};

export default SkillRecovery;
