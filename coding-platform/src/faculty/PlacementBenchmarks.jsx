
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiTarget,
  FiBriefcase,
  FiUsers,
  FiCheckCircle,
  FiPlus,
  FiSearch,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiX,
  FiChevronRight,
  FiDownload,
  FiInfo,
  FiAlertTriangle,
  FiBarChart2,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";

// ================= SKILL OPTIONS =================

const skillNames = [
  "Python",
  "Java",
  "C",
  "Problem Solving",
  "DSA",
  "Code Quality",
];

// ================= DUMMY BENCHMARKS =================

const initialBenchmarks = [
  {
    id: "BM001",
    roleName: "Python Developer",
    description: "Python programming and problem-solving requirements.",
    skills: {
      Python: 85,
      Java: 40,
      C: 40,
      "Problem Solving": 80,
      DSA: 75,
      "Code Quality": 80,
    },
    status: "Active",
    createdAt: "25/11/2026",
  },
  {
    id: "BM002",
    roleName: "Java Developer",
    description: "Java programming, OOP and data structure requirements.",
    skills: {
      Python: 40,
      Java: 85,
      C: 40,
      "Problem Solving": 80,
      DSA: 80,
      "Code Quality": 80,
    },
    status: "Active",
    createdAt: "25/11/2026",
  },
  {
    id: "BM003",
    roleName: "Software Developer",
    description: "General software development and algorithmic skills.",
    skills: {
      Python: 70,
      Java: 70,
      C: 65,
      "Problem Solving": 80,
      DSA: 80,
      "Code Quality": 75,
    },
    status: "Active",
    createdAt: "26/11/2026",
  },
  {
    id: "BM004",
    roleName: "Embedded Systems Developer",
    description: "C programming and embedded software development skills.",
    skills: {
      Python: 50,
      Java: 40,
      C: 90,
      "Problem Solving": 80,
      DSA: 70,
      "Code Quality": 80,
    },
    status: "Active",
    createdAt: "27/11/2026",
  },
];

// ================= DUMMY STUDENTS =================

const students = [
  {
    id: 1,
    fullName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    preferredRole: "Python Developer",
    skills: {
      Python: 88,
      Java: 76,
      C: 79,
      "Problem Solving": 85,
      DSA: 78,
      "Code Quality": 84,
    },
  },
  {
    id: 2,
    fullName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    preferredRole: "Java Developer",
    skills: {
      Python: 72,
      Java: 64,
      C: 58,
      "Problem Solving": 66,
      DSA: 48,
      "Code Quality": 68,
    },
  },
  {
    id: 3,
    fullName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    preferredRole: "Embedded Systems Developer",
    skills: {
      Python: 48,
      Java: 40,
      C: 55,
      "Problem Solving": 45,
      DSA: 35,
      "Code Quality": 42,
    },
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
  disabled:cursor-not-allowed disabled:opacity-50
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
  transition-all
`;

const panelStyle =
  "rounded-xl border border-gray-200 bg-white p-5";

const emptyForm = {
  roleName: "",
  description: "",
  skills: {
    Python: 60,
    Java: 60,
    C: 60,
    "Problem Solving": 60,
    DSA: 60,
    "Code Quality": 60,
  },
  status: "Active",
};

// ================= READINESS CALCULATION =================

const calculateReadiness = (student, benchmark) => {
  const requiredSkills = skillNames.filter(
    (skill) => benchmark.skills[skill] > 0
  );

  const gaps = requiredSkills
    .filter(
      (skill) => student.skills[skill] < benchmark.skills[skill]
    )
    .map((skill) => ({
      skill,
      current: student.skills[skill],
      required: benchmark.skills[skill],
      gap: benchmark.skills[skill] - student.skills[skill],
    }));

  const score = requiredSkills.length
    ? Math.round(
        requiredSkills.reduce(
          (sum, skill) =>
            sum +
            Math.min(
              student.skills[skill] / benchmark.skills[skill],
              1
            ) * 100,
          0
        ) / requiredSkills.length
      )
    : 0;

  const status =
    requiredSkills.length > 0 && gaps.length === 0
      ? "Ready"
      : score >= 65
        ? "Nearly Ready"
        : "Needs Improvement";

  return { score, gaps, status };
};

const getBadgeStyle = (status) => {
  switch (status) {
    case "Active":
    case "Ready":
      return "bg-green-50 text-green-700";

    case "Nearly Ready":
      return "bg-amber-50 text-amber-700";

    case "Needs Improvement":
      return "bg-red-50 text-red-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

// ================= REUSABLE COMPONENTS =================

const Badge = ({ status }) => (
  <span
    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${getBadgeStyle(status)}`}
  >
    {status}
  </span>
);

const ProgressBar = ({ label, value, color = "bg-[#AD4719]" }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-gray-800">{value}%</span>
    </div>

    <div className="h-2 overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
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
      justify-center bg-black/20 backdrop-blur-[2px] p-4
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

const PlacementBenchmarks = () => {
  const [benchmarks, setBenchmarks] = useState(initialBenchmarks);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [selectedId, setSelectedId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [modalTab, setModalTab] = useState("Requirements");
  const [comparisonStudentId, setComparisonStudentId] = useState("1");

  // ================= DERIVED DATA =================

  const activeBenchmarks = benchmarks.filter(
    (item) => item.status === "Active"
  );

  const selectedBenchmark = benchmarks.find(
    (item) => item.id === selectedId
  );

  const selectedStudent = students.find(
    (student) => student.id === Number(comparisonStudentId)
  );

  const preferredRoleResults = students.map((student) => {
    const benchmark = activeBenchmarks.find(
      (item) =>
        item.roleName.toLowerCase() ===
        student.preferredRole.toLowerCase()
    );

    return {
      ...student,
      benchmark,
      readiness: benchmark
        ? calculateReadiness(student, benchmark)
        : null,
    };
  });

  const readyStudents = preferredRoleResults.filter(
    (student) => student.readiness?.status === "Ready"
  ).length;

  const analyzedStudents = preferredRoleResults.filter(
    (student) => student.readiness !== null
  );

  const averageReadiness = analyzedStudents.length
    ? Math.round(
        analyzedStudents.reduce(
          (sum, student) => sum + student.readiness.score,
          0
        ) / analyzedStudents.length
      )
    : 0;

  const stats = [
    {
      label: "Total Benchmarks",
      value: benchmarks.length,
      icon: FiBriefcase,
      color: "text-[#AD4719]",
      bg: "bg-[#FFF3EB]",
    },
    {
      label: "Active Benchmarks",
      value: activeBenchmarks.length,
      icon: FiCheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Inactive Benchmarks",
      value: benchmarks.length - activeBenchmarks.length,
      icon: FiTarget,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Placement Ready Students",
      value: readyStudents,
      icon: FiUsers,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Average Readiness",
      value: `${averageReadiness}%`,
      icon: FiBarChart2,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  // ================= FILTER BENCHMARKS =================

  const filteredBenchmarks = benchmarks.filter((item) => {
    const value = search.trim().toLowerCase();

    return (
      (
        item.roleName.toLowerCase().includes(value) ||
        item.description.toLowerCase().includes(value) ||
        item.id.toLowerCase().includes(value)
      ) &&
      (
        statusFilter === "All" ||
        item.status === statusFilter
      )
    );
  });

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  // ================= CREATE AND EDIT =================

  const openCreateModal = () => {
    setEditingId(null);

    setForm({
      ...emptyForm,
      skills: { ...emptyForm.skills },
    });

    setShowForm(true);
  };

  const handleEdit = (benchmark) => {
    setEditingId(benchmark.id);

    setForm({
      roleName: benchmark.roleName,
      description: benchmark.description,
      skills: { ...benchmark.skills },
      status: benchmark.status,
    });

    setShowForm(true);
  };

  const closeFormModal = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateSkill = (skill, value) => {
    setForm((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skill]: value,
      },
    }));
  };

  // ================= SAVE BENCHMARK =================

  const handleSubmit = (e) => {
    e.preventDefault();

    const roleName = form.roleName.trim();
    const description = form.description.trim();

    if (!roleName) {
      toast.error("Please enter the job role name.");
      return;
    }

    if (!description) {
      toast.error("Please enter the role description.");
      return;
    }

    const duplicate = benchmarks.some(
      (item) =>
        item.id !== editingId &&
        item.roleName.toLowerCase() === roleName.toLowerCase()
    );

    if (duplicate) {
      toast.warning("A benchmark already exists for this role.");
      return;
    }

    const invalidSkill = skillNames.some((skill) => {
      const value = Number(form.skills[skill]);

      return (
        String(form.skills[skill]).trim() === "" ||
        !Number.isInteger(value) ||
        value < 0 ||
        value > 100
      );
    });

    if (invalidSkill) {
      toast.error("All skill scores must be integers between 0 and 100.");
      return;
    }

    const skills = Object.fromEntries(
      skillNames.map((skill) => [
        skill,
        Number(form.skills[skill]),
      ])
    );

    if (!Object.values(skills).some((value) => value > 0)) {
      toast.error("Configure at least one required skill.");
      return;
    }

    const data = {
      roleName,
      description,
      skills,
      status: form.status,
    };

    if (editingId) {
      setBenchmarks((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...data }
            : item
        )
      );

      toast.success("Placement benchmark updated successfully.");
    } else {
      const newBenchmark = {
        id: `BM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        ...data,
        createdAt: new Date().toLocaleDateString("en-GB"),
      };

      setBenchmarks((prev) => [...prev, newBenchmark]);

      toast.success("Placement benchmark created successfully.");
    }

    closeFormModal();
  };

  // ================= TOGGLE STATUS =================

  const toggleStatus = (benchmark) => {
    const status =
      benchmark.status === "Active" ? "Inactive" : "Active";

    setBenchmarks((prev) =>
      prev.map((item) =>
        item.id === benchmark.id
          ? { ...item, status }
          : item
      )
    );

    toast.success(`Benchmark ${status.toLowerCase()} successfully.`);
  };

  // ================= DELETE BENCHMARK =================

  const confirmDelete = () => {
    if (!deleteTarget) return;

    setBenchmarks((prev) =>
      prev.filter((item) => item.id !== deleteTarget.id)
    );

    setDeleteTarget(null);

    toast.success("Placement benchmark deleted successfully.");
  };

  // ================= DETAILS MODAL =================

  const openDetails = (benchmark) => {
    setSelectedId(benchmark.id);
    setModalTab("Requirements");
    setComparisonStudentId("1");
  };

  const comparison =
    selectedBenchmark && selectedStudent
      ? calculateReadiness(selectedStudent, selectedBenchmark)
      : null;

  // ================= CSV EXPORT =================

  const exportReport = () => {
    if (!filteredBenchmarks.length) {
      toast.warning("No benchmarks available for export.");
      return;
    }

    const escapeCSV = (value) => {
      let text = String(value ?? "");

      if (
        /^\s*[=+\-@]/.test(text) ||
        /^[\t\r\n]/.test(text)
      ) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = [
      [
        "Benchmark ID",
        "Job Role",
        "Description",
        ...skillNames,
        "Status",
        "Created At",
      ],
      ...filteredBenchmarks.map((item) => [
        item.id,
        item.roleName,
        item.description,
        ...skillNames.map((skill) => item.skills[skill]),
        item.status,
        item.createdAt,
      ]),
    ];

    const csv = rows
      .map((row) => row.map(escapeCSV).join(","))
      .join("\r\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], {
        type: "text/csv;charset=utf-8;",
      })
    );

    const link = document.createElement("a");

    link.href = url;
    link.download = "CODEDEX_Placement_Benchmarks.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success("Placement benchmark export initiated.");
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
          Placement Benchmarks
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Placement Benchmarks
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Configure role-based skill requirements and monitor student placement readiness.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportReport}
            className={secondaryButton}
          >
            <FiDownload size={17} />
            Export Benchmarks
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className={primaryButton}
          >
            <FiPlus size={18} />
            Add Benchmark
          </button>
        </div>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={`${panelStyle} hover:border-[#EACDBB]`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {item.label}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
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
        <FiInfo size={21} className="shrink-0 text-[#AD4719]" />

        <div>
          <h3 className="text-sm font-semibold text-[#AD4719]">
            Role-Based Placement Benchmarking
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Define minimum programming and problem-solving skill
            requirements for different job roles. Student readiness
            is calculated by comparing current skills against the
            configured role requirements.
          </p>

          <p className="mt-2 text-xs font-medium text-[#AD4719]">
            Demo Mode: Benchmark requirements and student scores use sample data.
          </p>
        </div>
      </div>

      {/* ================= ROLE OVERVIEW ================= */}

      <section className={`${panelStyle} mb-7`}>
        <h2 className="text-lg font-semibold text-gray-800">
          Active Role Benchmarks
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Compare the minimum skill requirements for each job role.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {activeBenchmarks.map((benchmark) => {
            const readyCount = students.filter(
              (student) =>
                calculateReadiness(student, benchmark).status === "Ready"
            ).length;

            return (
              <div
                key={benchmark.id}
                className="rounded-xl border border-gray-200 p-4 hover:border-[#EACDBB]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                  <FiBriefcase size={22} />
                </div>

                <h3 className="mt-4 text-sm font-semibold text-gray-800">
                  {benchmark.roleName}
                </h3>

                <p className="mt-2 min-h-[40px] text-xs leading-5 text-gray-500">
                  {benchmark.description}
                </p>

                <div className="mt-5 space-y-4">
                  {skillNames.map((skill) => (
                    <ProgressBar
                      key={skill}
                      label={skill}
                      value={benchmark.skills[skill]}
                    />
                  ))}
                </div>

                <div className="mt-5 rounded-lg bg-green-50 p-3">
                  <p className="text-xs font-medium text-green-700">
                    {readyCount}/{students.length} students meet all requirements
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openDetails(benchmark)}
                  className={`${secondaryButton} mt-4 w-full`}
                >
                  <FiEye size={15} />
                  View Benchmark
                </button>
              </div>
            );
          })}
        </div>

        {!activeBenchmarks.length && (
          <p className="mt-5 rounded-lg bg-gray-50 p-8 text-center text-sm text-gray-500">
            No active placement benchmarks available.
          </p>
        )}
      </section>

      {/* ================= BENCHMARK TABLE ================= */}

      <section className="mb-7 overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Manage Placement Benchmarks
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Create and manage minimum skill requirements.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">

            <div className="relative min-w-[220px] flex-1">
              <FiSearch
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search job role or benchmark ID..."
                aria-label="Search benchmarks"
                className={`${inputStyle} pl-10`}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`${inputStyle} !w-auto cursor-pointer`}
              aria-label="Filter benchmark status"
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

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200">
              <tr className="text-xs text-gray-500">
                {[
                  "S.No",
                  "Job Role",
                  "Python",
                  "Java",
                  "C",
                  "Problem Solving",
                  "DSA",
                  "Code Quality",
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
              {filteredBenchmarks.map((benchmark, index) => (
                <tr
                  key={benchmark.id}
                  className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                >
                  <td className="px-5 py-4 text-gray-500">
                    {index + 1}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {benchmark.roleName}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {benchmark.id}
                    </p>
                  </td>

                  {skillNames.map((skill) => (
                    <td
                      key={skill}
                      className="px-5 py-4 font-medium text-[#AD4719]"
                    >
                      {benchmark.skills[skill] === 0
                        ? "Optional"
                        : `${benchmark.skills[skill]}%`}
                    </td>
                  ))}

                  <td className="px-5 py-4">
                    <Badge status={benchmark.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        title="View Benchmark"
                        aria-label={`View ${benchmark.roleName}`}
                        onClick={() => openDetails(benchmark)}
                        className={`${actionButton} text-blue-600 hover:bg-blue-50`}
                      >
                        <FiEye size={16} />
                      </button>

                      <button
                        type="button"
                        title="Edit Benchmark"
                        aria-label={`Edit ${benchmark.roleName}`}
                        onClick={() => handleEdit(benchmark)}
                        className={`${actionButton} text-[#AD4719] hover:bg-[#FFF3EB]`}
                      >
                        <FiEdit2 size={15} />
                      </button>

                      <button
                        type="button"
                        title={
                          benchmark.status === "Active"
                            ? "Deactivate Benchmark"
                            : "Activate Benchmark"
                        }
                        aria-label={`Toggle ${benchmark.roleName} status`}
                        onClick={() => toggleStatus(benchmark)}
                        className={`${actionButton} text-green-600 hover:bg-green-50`}
                      >
                        {benchmark.status === "Active"
                          ? <FiToggleRight size={20} />
                          : <FiToggleLeft size={20} />}
                      </button>

                      <button
                        type="button"
                        title="Delete Benchmark"
                        aria-label={`Delete ${benchmark.roleName}`}
                        onClick={() => setDeleteTarget(benchmark)}
                        className={`${actionButton} text-red-500 hover:bg-red-50`}
                      >
                        <FiTrash2 size={15} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {!filteredBenchmarks.length && (
                <tr>
                  <td colSpan={10} className="px-5 py-14 text-center">
                    <FiBriefcase
                      size={35}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Benchmarks Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Add a benchmark or change the selected filters.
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

        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
          Showing {filteredBenchmarks.length} of {benchmarks.length} benchmarks
        </div>
      </section>

      {/* ================= STUDENT READINESS ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Student Placement Readiness
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Student performance compared with preferred job role benchmarks.
          </p>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200">
              <tr className="text-xs text-gray-500">
                {[
                  "Student",
                  "Department",
                  "Preferred Role",
                  "Readiness Score",
                  "Skill Gaps",
                  "Status",
                ].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {preferredRoleResults.map((student) => (
                <tr
                  key={student.id}
                  className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] font-bold text-[#AD4719]">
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

                  <td className="px-5 py-4">{student.department}</td>

                  <td className="px-5 py-4">{student.preferredRole}</td>

                  <td className="px-5 py-4">
                    {student.readiness ? (
                      <div className="w-28">
                        <ProgressBar
                          label="Readiness"
                          value={student.readiness.score}
                        />
                      </div>
                    ) : "--"}
                  </td>

                  <td className="px-5 py-4 font-semibold text-[#AD4719]">
                    {student.readiness?.gaps.length ?? "--"}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      status={student.readiness?.status || "No Active Benchmark"}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= CREATE / EDIT MODAL ================= */}

      {showForm && (
        <Modal
          title={editingId ? "Edit Placement Benchmark" : "Create Placement Benchmark"}
          subtitle="Configure minimum job role skill requirements."
          onClose={closeFormModal}
          width="max-w-[750px]"
        >
          <form noValidate onSubmit={handleSubmit} className="space-y-6 p-6">

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Job Role <span className="text-red-500">*</span>
              </label>

              <input
                name="roleName"
                value={form.roleName}
                onChange={handleChange}
                placeholder="Example: Full Stack Developer"
                maxLength={100}
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description <span className="text-red-500">*</span>
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                maxLength={500}
                placeholder="Enter the required skills and role description..."
                className={`${inputStyle} resize-none`}
              />
            </div>

            <section className="border-t border-gray-100 pt-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                <FiTarget className="text-[#AD4719]" />
                Minimum Skill Requirements
              </h3>

              <p className="mb-5 text-xs text-gray-500">
                Set each requirement from 0 to 100%. A value of 0 makes the skill optional.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {skillNames.map((skill) => (
                  <div
                    key={skill}
                    className="rounded-xl border border-gray-200 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <label
                        htmlFor={`skill-${skill}`}
                        className="text-sm font-medium text-gray-700"
                      >
                        {skill}
                      </label>

                      <input
                        id={`skill-${skill}`}
                        type="number"
                        min="0"
                        max="100"
                        value={form.skills[skill]}
                        onChange={(e) => updateSkill(skill, e.target.value)}
                        className="w-20 rounded-lg border border-gray-200 p-2 text-center text-sm font-semibold text-[#AD4719] outline-none focus:border-[#AD4719]"
                      />
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={Math.min(100, Math.max(0, Number(form.skills[skill]) || 0))}
                      onChange={(e) => updateSkill(skill, Number(e.target.value))}
                      aria-label={`${skill} requirement`}
                      className="w-full cursor-pointer accent-[#AD4719]"
                    />

                    <div className="mt-1 flex justify-between text-[10px] text-gray-400">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={`${inputStyle} cursor-pointer`}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
              <p className="text-xs font-medium text-[#AD4719]">
                Required skills:{" "}
                {skillNames.filter(
                  (skill) => Number(form.skills[skill]) > 0
                ).length}
                /{skillNames.length}
              </p>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Active benchmarks are used to calculate student placement readiness.
              </p>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={closeFormModal}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button type="submit" className={primaryButton}>
                <FiCheckCircle size={16} />
                {editingId ? "Save Changes" : "Create Benchmark"}
              </button>
            </div>

          </form>
        </Modal>
      )}

      {/* ================= DETAILS MODAL ================= */}

      {selectedBenchmark && (
        <Modal
          title="Placement Benchmark Details"
          subtitle={`${selectedBenchmark.id} · ${selectedBenchmark.roleName}`}
          onClose={() => setSelectedId(null)}
        >

          <div className="flex gap-3 overflow-x-auto hide-scrollbar border-b border-gray-100 px-6">
            {["Requirements", "Student Comparison"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setModalTab(tab)}
                className={`shrink-0 cursor-pointer border-b-2 px-4 py-4 text-xs font-semibold ${
                  modalTab === tab
                    ? "border-[#AD4719] text-[#AD4719]"
                    : "border-transparent text-gray-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-6 p-6">

            <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-gray-800">
                  {selectedBenchmark.roleName}
                </h3>

                <Badge status={selectedBenchmark.status} />
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {selectedBenchmark.description}
              </p>

              <p className="mt-3 text-xs text-gray-500">
                Created At: {selectedBenchmark.createdAt}
              </p>
            </div>

            {modalTab === "Requirements" && (
              <section className={panelStyle}>
                <h3 className="mb-5 text-sm font-semibold text-gray-800">
                  Minimum Required Skill Scores
                </h3>

                <div className="space-y-5">
                  {skillNames.map((skill) => (
                    <div key={skill}>
                      <ProgressBar
                        label={skill}
                        value={selectedBenchmark.skills[skill]}
                      />

                      {selectedBenchmark.skills[skill] === 0 && (
                        <p className="mt-1 text-xs text-gray-400">
                          Optional skill
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {modalTab === "Student Comparison" && comparison && (
              <>

                {selectedBenchmark.status === "Inactive" && (
                  <p className="rounded-lg bg-amber-50 p-4 text-xs text-amber-700">
                    This benchmark is inactive. The following comparison is for reference only.
                  </p>
                )}

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Select Student
                  </label>

                  <select
                    value={comparisonStudentId}
                    onChange={(e) => setComparisonStudentId(e.target.value)}
                    className={`${inputStyle} cursor-pointer`}
                  >
                    {students.map((student) => (
                      <option key={student.id} value={student.id}>
                        {student.fullName} - {student.rollNumber}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                  <div className={panelStyle}>
                    <p className="text-xs text-gray-500">
                      Readiness Score
                    </p>

                    <h3 className="mt-3 text-3xl font-bold text-[#AD4719]">
                      {comparison.score}%
                    </h3>
                  </div>

                  <div className={panelStyle}>
                    <p className="text-xs text-gray-500">
                      Identified Skill Gaps
                    </p>

                    <h3 className="mt-3 text-3xl font-bold text-red-500">
                      {comparison.gaps.length}
                    </h3>
                  </div>

                  <div className={panelStyle}>
                    <p className="mb-3 text-xs text-gray-500">
                      Placement Readiness
                    </p>

                    <Badge status={comparison.status} />
                  </div>

                </div>

                <section className={panelStyle}>
                  <h3 className="mb-5 text-sm font-semibold text-gray-800">
                    Current Skills vs Required Skills
                  </h3>

                  <div className="space-y-5">
                    {skillNames.map((skill) => {
                      const current = selectedStudent.skills[skill];
                      const required = selectedBenchmark.skills[skill];

                      return (
                        <div
                          key={skill}
                          className="rounded-xl border border-gray-100 p-4"
                        >
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <h4 className="text-sm font-semibold text-gray-800">
                              {skill}
                            </h4>

                            <span
                              className={`text-xs font-semibold ${
                                required === 0
                                  ? "text-gray-400"
                                  : current >= required
                                    ? "text-green-600"
                                    : "text-red-500"
                              }`}
                            >
                              {required === 0
                                ? "Optional"
                                : current >= required
                                  ? "Requirement Met"
                                  : `${required - current} pts Gap`}
                            </span>
                          </div>

                          <div className="space-y-3">
                            <ProgressBar
                              label="Required Score"
                              value={required}
                            />

                            <ProgressBar
                              label="Student Score"
                              value={current}
                              color={
                                current >= required
                                  ? "bg-green-500"
                                  : "bg-orange-500"
                              }
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className={panelStyle}>
                  <h3 className="mb-4 text-sm font-semibold text-gray-800">
                    Recommended Skill Improvements
                  </h3>

                  {comparison.gaps.length ? (
                    <div className="space-y-3">
                      {comparison.gaps.map((gap) => (
                        <div
                          key={gap.skill}
                          className="flex items-start gap-3 rounded-lg border border-amber-100 bg-amber-50 p-4"
                        >
                          <FiAlertTriangle
                            size={18}
                            className="shrink-0 text-amber-600"
                          />

                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              {gap.skill}
                            </p>

                            <p className="mt-1 text-xs leading-6 text-gray-600">
                              Improve from {gap.current}% to at least{" "}
                              {gap.required}% through focused coding practice.
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-lg bg-green-50 p-5 text-sm text-green-700">
                      The student meets all configured requirements for this role.
                    </div>
                  )}
                </section>

              </>
            )}

            <div className="flex justify-end border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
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
          title="Delete Placement Benchmark"
          onClose={() => setDeleteTarget(null)}
          width="max-w-[450px]"
        >
          <div className="p-6">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <FiAlertTriangle size={28} />
            </div>

            <p className="text-sm leading-6 text-gray-600">
              Are you sure you want to delete the benchmark for{" "}
              <strong>{deleteTarget.roleName}</strong>?
            </p>

            <p className="mt-3 text-xs leading-6 text-gray-500">
              Students associated with this role will no longer have
              an active readiness benchmark. Their original skill
              scores will remain unchanged.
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

export default PlacementBenchmarks;
