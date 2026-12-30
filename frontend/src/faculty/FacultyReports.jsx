
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiFileText,
  FiUsers,
  FiClipboard,
  FiTarget,
  FiAlertTriangle,
  FiRefreshCw,
  FiBriefcase,
  FiDownload,
  FiPrinter,
  FiSearch,
  FiEye,
  FiX,
  FiChevronRight,
  FiCalendar,
  FiBarChart2,
  FiCheckCircle,
  FiInfo,
  FiTrendingUp,
} from "react-icons/fi";

// ================= DUMMY REPORT DATA =================

const studentReports = [
  {
    id: "ST001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    year: "1",
    section: "A",
    assigned: 10,
    completed: 8,
    averageScore: 85,
    passRate: 100,
    performance: "Excellent",
    date: "2026-11-28",
  },
  {
    id: "ST002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    year: "1",
    section: "B",
    assigned: 10,
    completed: 7,
    averageScore: 68,
    passRate: 100,
    performance: "Good",
    date: "2026-11-28",
  },
  {
    id: "ST003",
    studentName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    year: "3",
    section: "A",
    assigned: 10,
    completed: 5,
    averageScore: 48,
    passRate: 80,
    performance: "Average",
    date: "2026-11-27",
  },
];

const assessmentReports = [
  {
    id: "ASM001",
    title: "Python Fundamentals Assessment",
    department: "CSE",
    language: "Python",
    assigned: 60,
    submitted: 55,
    averageScore: 78,
    status: "Completed",
    publication: "Published",
    date: "2026-11-25",
  },
  {
    id: "ASM004",
    title: "Python Searching and Sorting",
    department: "CSE",
    language: "Python",
    assigned: 58,
    submitted: 52,
    averageScore: 65,
    status: "Completed",
    publication: "Not Published",
    date: "2026-11-28",
  },
  {
    id: "ASM003",
    title: "C Programming Assessment",
    department: "ECE",
    language: "C",
    assigned: 50,
    submitted: 0,
    averageScore: null,
    status: "Scheduled",
    publication: "Not Published",
    date: "2026-12-02",
  },
];

const skillGapReports = [
  {
    id: "SG001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    skillScore: 82,
    strongTopics: 3,
    skillGaps: 0,
    weakTopics: "None",
    priority: "Not Required",
    date: "2026-11-28",
  },
  {
    id: "SG002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    skillScore: 66,
    strongTopics: 2,
    skillGaps: 2,
    weakTopics: "Searching and Sorting, Pointers and Memory Management",
    priority: "High",
    date: "2026-11-28",
  },
  {
    id: "SG003",
    studentName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    skillScore: 49,
    strongTopics: 0,
    skillGaps: 4,
    weakTopics:
      "Loops and Conditions, Searching and Sorting, Object-Oriented Programming, Pointers and Memory Management",
    priority: "Critical",
    date: "2026-11-27",
  },
];

const errorReports = [
  {
    id: "ERR001",
    studentName: "Rahul Kumar",
    department: "CSE",
    language: "Python",
    errorType: "Syntax Error",
    topic: "Loops and Conditions",
    occurrences: 2,
    severity: "Moderate",
    date: "2026-11-28",
  },
  {
    id: "ERR002",
    studentName: "Sneha Reddy",
    department: "CSE",
    language: "Python",
    errorType: "Logical Error",
    topic: "Searching and Sorting",
    occurrences: 5,
    severity: "High",
    date: "2026-11-28",
  },
  {
    id: "ERR003",
    studentName: "Sneha Reddy",
    department: "CSE",
    language: "Python",
    errorType: "Edge Case Error",
    topic: "Searching and Sorting",
    occurrences: 3,
    severity: "High",
    date: "2026-11-28",
  },
  {
    id: "ERR004",
    studentName: "Arjun Sharma",
    department: "ECE",
    language: "Java",
    errorType: "Syntax Error",
    topic: "Object-Oriented Programming",
    occurrences: 6,
    severity: "Critical",
    date: "2026-11-27",
  },
  {
    id: "ERR005",
    studentName: "Arjun Sharma",
    department: "ECE",
    language: "Python",
    errorType: "Logical Error",
    topic: "Searching and Sorting",
    occurrences: 5,
    severity: "High",
    date: "2026-11-27",
  },
  {
    id: "ERR006",
    studentName: "Arjun Sharma",
    department: "ECE",
    language: "C",
    errorType: "Runtime Error",
    topic: "Pointers and Memory Management",
    occurrences: 3,
    severity: "High",
    date: "2026-11-27",
  },
];

const recoveryReports = [
  {
    id: "REC001",
    studentName: "Sneha Reddy",
    department: "CSE",
    title: "Searching Algorithms Recovery",
    topic: "Searching and Sorting",
    previousScore: 48,
    targetScore: 60,
    recoveryScore: null,
    improvement: null,
    status: "Assigned",
    date: "2026-11-29",
    dueDate: "2026-12-05",
  },
  {
    id: "REC002",
    studentName: "Arjun Sharma",
    department: "ECE",
    title: "Conditional Statements Recovery",
    topic: "Loops and Conditions",
    previousScore: 45,
    targetScore: 60,
    recoveryScore: 56,
    improvement: 11,
    status: "Completed",
    date: "2026-11-20",
    dueDate: "2026-11-27",
  },
  {
    id: "REC003",
    studentName: "Arjun Sharma",
    department: "ECE",
    title: "OOP Fundamentals Recovery",
    topic: "Object-Oriented Programming",
    previousScore: 30,
    targetScore: 60,
    recoveryScore: null,
    improvement: null,
    status: "In Progress",
    date: "2026-11-30",
    dueDate: "2026-12-06",
  },
];

const placementReports = [
  {
    id: "PR001",
    studentName: "Rahul Kumar",
    rollNumber: "26CSE001",
    department: "CSE",
    preferredRole: "Python Developer",
    readiness: 100,
    skillGaps: 0,
    status: "Ready",
    date: "2026-11-28",
  },
  {
    id: "PR002",
    studentName: "Sneha Reddy",
    rollNumber: "26CSE002",
    department: "CSE",
    preferredRole: "Java Developer",
    readiness: 84,
    skillGaps: 4,
    status: "Nearly Ready",
    date: "2026-11-28",
  },
  {
    id: "PR003",
    studentName: "Arjun Sharma",
    rollNumber: "24ECE003",
    department: "ECE",
    preferredRole: "Embedded Systems Developer",
    readiness: 69,
    skillGaps: 5,
    status: "Nearly Ready",
    date: "2026-11-27",
  },
];

// ================= REPORT CONFIGURATION =================

const reportTypes = [
  {
    key: "performance",
    title: "Student Performance",
    description: "Assessment marks, completion and pass rates.",
    icon: FiUsers,
    data: studentReports,
    columns: [
      ["studentName", "Student Name"],
      ["rollNumber", "Roll Number"],
      ["department", "Department"],
      ["assigned", "Assigned"],
      ["completed", "Completed"],
      ["averageScore", "Average Score"],
      ["passRate", "Pass Rate"],
      ["performance", "Performance"],
    ],
  },
  {
    key: "assessment",
    title: "Assessment Report",
    description: "Assessment participation and publication status.",
    icon: FiClipboard,
    data: assessmentReports,
    columns: [
      ["title", "Assessment"],
      ["department", "Department"],
      ["language", "Language"],
      ["assigned", "Assigned"],
      ["submitted", "Submitted"],
      ["averageScore", "Average Score"],
      ["status", "Status"],
      ["publication", "Publication"],
    ],
  },
  {
    key: "skill",
    title: "Skill Gap Report",
    description: "Weak topics, skill scores and recovery priorities.",
    icon: FiTarget,
    data: skillGapReports,
    columns: [
      ["studentName", "Student Name"],
      ["department", "Department"],
      ["skillScore", "Skill Score"],
      ["strongTopics", "Strong Topics"],
      ["skillGaps", "Skill Gaps"],
      ["weakTopics", "Weak Topics"],
      ["priority", "Priority"],
    ],
  },
  {
    key: "errors",
    title: "Error Pattern Report",
    description: "Recurring programming mistakes and severity.",
    icon: FiAlertTriangle,
    data: errorReports,
    columns: [
      ["studentName", "Student Name"],
      ["department", "Department"],
      ["language", "Language"],
      ["errorType", "Error Type"],
      ["topic", "Topic"],
      ["occurrences", "Occurrences"],
      ["severity", "Severity"],
    ],
  },
  {
    key: "recovery",
    title: "Skill Recovery Report",
    description: "Recovery assessments and student improvement.",
    icon: FiRefreshCw,
    data: recoveryReports,
    columns: [
      ["studentName", "Student Name"],
      ["title", "Recovery Assessment"],
      ["department", "Department"],
      ["previousScore", "Previous Score"],
      ["targetScore", "Target Score"],
      ["recoveryScore", "Recovery Score"],
      ["improvement", "Improvement"],
      ["status", "Status"],
    ],
  },
  {
    key: "placement",
    title: "Placement Readiness Report",
    description: "Role-based readiness and required skill improvements.",
    icon: FiBriefcase,
    data: placementReports,
    columns: [
      ["studentName", "Student Name"],
      ["rollNumber", "Roll Number"],
      ["department", "Department"],
      ["preferredRole", "Preferred Role"],
      ["readiness", "Readiness"],
      ["skillGaps", "Skill Gaps"],
      ["status", "Status"],
    ],
  },
];

// ================= COMMON STYLES =================

const panelStyle =
  "rounded-xl border border-gray-200 bg-white p-5";

const inputStyle = `
  rounded-lg border border-gray-200 bg-white
  px-4 py-3 text-sm text-gray-700 outline-none
  focus:border-[#AD4719] focus:ring-2
  focus:ring-[#AD4719]/10
`;

const primaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-[#AD4719] px-5 py-3
  text-sm font-semibold text-white hover:bg-[#913A15]
  disabled:cursor-not-allowed disabled:opacity-50
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg border border-gray-200 bg-white
  px-4 py-2.5 text-sm font-medium
  text-gray-600 hover:bg-gray-50
`;

const percentageFields = [
  "averageScore",
  "passRate",
  "skillScore",
  "previousScore",
  "targetScore",
  "recoveryScore",
  "readiness",
];

const statusFields = [
  "status",
  "publication",
  "performance",
  "priority",
  "severity",
];

const fieldLabels = {
  id: "Record ID",
  studentName: "Student Name",
  rollNumber: "Roll Number",
  department: "Department",
  year: "Academic Year",
  section: "Section",
  assigned: "Assigned Assessments / Students",
  completed: "Completed Assessments",
  submitted: "Submitted",
  averageScore: "Average Score",
  passRate: "Pass Rate",
  performance: "Performance",
  date: "Report Record Date",
  title: "Assessment Title",
  language: "Programming Language",
  status: "Status",
  publication: "Publication Status",
  skillScore: "Skill Score",
  strongTopics: "Strong Topics",
  skillGaps: "Skill Gaps",
  weakTopics: "Weak Topics",
  priority: "Recovery Priority",
  errorType: "Error Type",
  topic: "Programming Topic",
  occurrences: "Error Occurrences",
  severity: "Severity",
  previousScore: "Previous Score",
  targetScore: "Target Score",
  recoveryScore: "Recovery Score",
  improvement: "Improvement",
  dueDate: "Due Date",
  preferredRole: "Preferred Role",
  readiness: "Readiness Score",
};

// ================= HELPER FUNCTIONS =================

const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-GB")
    : "--";

const formatValue = (key, value) => {
  if (value === null || value === undefined) {
    return "--";
  }

  if (percentageFields.includes(key)) {
    return `${value}%`;
  }

  if (key === "date" || key === "dueDate") {
    return formatDate(value);
  }

  if (key === "improvement") {
    return `${value > 0 ? "+" : ""}${value} pts`;
  }

  return String(value);
};

const average = (values) => {
  const valid = values.filter(Number.isFinite);

  return valid.length
    ? Math.round(
        valid.reduce((sum, value) => sum + value, 0) /
          valid.length
      )
    : null;
};

const sumField = (rows, key) =>
  rows.reduce((sum, row) => sum + (Number(row[key]) || 0), 0);

const percentLabel = (value) =>
  value === null ? "--" : `${value}%`;

const getBadgeStyle = (value) => {
  if (
    ["Excellent", "Completed", "Published", "Ready", "Not Required"].includes(value)
  ) {
    return "bg-green-50 text-green-700";
  }

  if (["Good", "Assigned", "Scheduled"].includes(value)) {
    return "bg-blue-50 text-blue-700";
  }

  if (
    ["Average", "Moderate", "Nearly Ready", "In Progress", "Not Published"].includes(value)
  ) {
    return "bg-amber-50 text-amber-700";
  }

  if (value === "High") {
    return "bg-orange-50 text-orange-700";
  }

  return "bg-red-50 text-red-600";
};

const getSummary = (type, rows) => {
  switch (type) {
    case "performance":
      return [
        ["Students", rows.length],
        ["Average Performance", percentLabel(average(rows.map((r) => r.averageScore)))],
        ["Completed Assessments", sumField(rows, "completed")],
        ["Average Student Pass Rate", percentLabel(average(rows.map((r) => r.passRate)))],
      ];

    case "assessment":
      return [
        ["Assessments", rows.length],
        ["Assigned Students", sumField(rows, "assigned")],
        ["Total Submissions", sumField(rows, "submitted")],
        ["Completed Assessments", rows.filter((r) => r.status === "Completed").length],
      ];

    case "skill":
      return [
        ["Students Analyzed", rows.length],
        ["Average Skill Score", percentLabel(average(rows.map((r) => r.skillScore)))],
        ["Identified Skill Gaps", sumField(rows, "skillGaps")],
        ["Students With Gaps", rows.filter((r) => r.skillGaps > 0).length],
      ];

    case "errors":
      return [
        ["Error Records", rows.length],
        ["Total Occurrences", sumField(rows, "occurrences")],
        ["Affected Students", new Set(rows.map((r) => r.studentName)).size],
        ["Critical Occurrences", sumField(rows.filter((r) => r.severity === "Critical"), "occurrences")],
      ];

    case "recovery": {
      const scored = rows.filter(
        (r) => r.status === "Completed" &&
          Number.isFinite(r.recoveryScore)
      );

      const improvement = average(
        scored.map((r) => r.improvement)
      );

      return [
        ["Recovery Assessments", rows.length],
        ["Completed", scored.length],
        ["Target Achieved", scored.filter((r) => r.recoveryScore >= r.targetScore).length],
        [
          "Average Improvement",
          improvement === null
            ? "--"
            : `${improvement > 0 ? "+" : ""}${improvement} pts`,
        ],
      ];
    }

    case "placement":
      return [
        ["Students Analyzed", rows.length],
        ["Average Readiness", percentLabel(average(rows.map((r) => r.readiness)))],
        ["Ready Students", rows.filter((r) => r.status === "Ready").length],
        ["Nearly Ready", rows.filter((r) => r.status === "Nearly Ready").length],
      ];

    default:
      return [];
  }
};

// ================= MAIN COMPONENT =================

const FacultyReports = () => {
  const [reportType, setReportType] = useState("performance");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const activeReport = reportTypes.find(
    (report) => report.key === reportType
  );

  const ActiveIcon = activeReport.icon;

  const invalidDateRange =
    Boolean(fromDate && toDate && fromDate > toDate);

  const departments = [
    ...new Set(activeReport.data.map((item) => item.department)),
  ];

  // ================= FILTER RECORDS =================

  const filteredRecords = invalidDateRange
    ? []
    : activeReport.data.filter((item) => {
        const value = search.trim().toLowerCase();

        const matchesSearch = Object.values(item).some(
          (field) =>
            String(field ?? "").toLowerCase().includes(value)
        );

        return (
          matchesSearch &&
          (department === "All" || item.department === department) &&
          (!fromDate || item.date >= fromDate) &&
          (!toDate || item.date <= toDate)
        );
      });

  const summary = getSummary(reportType, filteredRecords);

  const clearFilters = () => {
    setSearch("");
    setDepartment("All");
    setFromDate("");
    setToDate("");
  };

  const changeReportType = (type) => {
    setReportType(type);
    clearFilters();
    setSelectedRecord(null);
  };

  // ================= VALIDATE REPORT =================

  const validateReport = () => {
    if (invalidDateRange) {
      toast.error("From date cannot be greater than To date.");
      return false;
    }

    if (!filteredRecords.length) {
      toast.warning("No records available for this report.");
      return false;
    }

    return true;
  };

  // ================= CSV DOWNLOAD =================

  const downloadCSV = () => {
    if (!validateReport()) return;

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

    const columns = [
      ["id", "Record ID"],
      ...activeReport.columns,
      ["date", "Record Date"],
    ];

    const rows = [
      columns.map((column) => column[1]),
      ...filteredRecords.map((record) =>
        columns.map(([key]) => formatValue(key, record[key]))
      ),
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
    link.download =
      `CODEDEX_${activeReport.title.replace(/\s+/g, "_")}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast.success("Report download initiated successfully.");
  };

  // ================= PRINT REPORT =================

  const printReport = () => {
    if (!validateReport()) return;

    const printWindow = window.open(
      "",
      "_blank",
      "width=1100,height=800"
    );

    if (!printWindow) {
      toast.error("Please allow popups to print the report.");
      return;
    }

    const escapeHTML = (value) =>
      String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const columns = [
      ["id", "Record ID"],
      ...activeReport.columns,
      ["date", "Record Date"],
    ];

    const tableHeaders = columns
      .map(([, label]) => `<th>${escapeHTML(label)}</th>`)
      .join("");

    const tableRows = filteredRecords
      .map(
        (record) =>
          `<tr>${columns
            .map(
              ([key]) =>
                `<td>${escapeHTML(formatValue(key, record[key]))}</td>`
            )
            .join("")}</tr>`
      )
      .join("");

    const summaryHTML = summary
      .map(
        ([label, value]) =>
          `<div class="stat">
            <small>${escapeHTML(label)}</small>
            <h2>${escapeHTML(value)}</h2>
          </div>`
      )
      .join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>${escapeHTML(activeReport.title)}</title>

        <style>
          @page {
            size: A4 landscape;
            margin: 15mm;
          }

          * {
            box-sizing: border-box;
          }

          body {
            font-family: Arial, sans-serif;
            color: #222;
            margin: 20px;
          }

          h1 {
            color: #AD4719;
            margin-bottom: 8px;
          }

          h2 {
            margin: 10px 0;
          }

          .header {
            border-bottom: 2px solid #AD4719;
            padding-bottom: 15px;
            margin-bottom: 20px;
          }

          .meta {
            font-size: 12px;
            color: #555;
            line-height: 1.7;
          }

          .summary {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
            margin: 20px 0;
          }

          .stat {
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 14px;
          }

          .stat h2 {
            color: #AD4719;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 10px;
          }

          th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
            overflow-wrap: anywhere;
          }

          th {
            background: #FFF3EB;
            color: #AD4719;
          }

          thead {
            display: table-header-group;
          }

          tr {
            break-inside: avoid;
          }

          .footer {
            margin-top: 25px;
            padding-top: 12px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 11px;
          }

          @media print {
            body {
              margin: 0;
              print-color-adjust: exact;
              -webkit-print-color-adjust: exact;
            }
          }
        </style>
      </head>

      <body>

        <div class="header">
          <h1>CODEDEX</h1>
          <h2>${escapeHTML(activeReport.title)}</h2>

          <div class="meta">
            Generated By: Ramesh Kumar (Demo Faculty)<br>
            Generated On: ${escapeHTML(new Date().toLocaleString("en-IN"))}<br>
            Department: ${escapeHTML(department)}<br>
            Search: ${escapeHTML(search || "All records")}<br>
            Date Range: ${escapeHTML(fromDate || "Any")} to ${escapeHTML(toDate || "Any")}
          </div>
        </div>

        <div class="summary">
          ${summaryHTML}
        </div>

        <table>
          <thead>
            <tr>${tableHeaders}</tr>
          </thead>

          <tbody>
            ${tableRows}
          </tbody>
        </table>

        <div class="footer">
          Total Records: ${filteredRecords.length}<br>
          CODEDEX — Coding Assessment and Skill Development Platform<br>
          Demonstration Report — Sample Data
        </div>

      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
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
        draggable
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        <span>Faculty</span>
        <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">
          Generate Reports
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Generate Reports
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Generate and download assessment, performance and skill development reports.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={printReport}
            className={secondaryButton}
          >
            <FiPrinter size={17} />
            Print / Save PDF
          </button>

          <button
            type="button"
            onClick={downloadCSV}
            className={primaryButton}
          >
            <FiDownload size={17} />
            Download Report
          </button>
        </div>
      </div>

      {/* ================= INFORMATION ================= */}

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
        <FiInfo
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div>
          <h3 className="text-sm font-semibold text-[#AD4719]">
            Faculty Reporting System
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Select a report category, apply the required filters,
            review the generated records and download the report
            as CSV or save it as PDF using the browser print dialog.
          </p>

          <p className="mt-2 text-xs font-medium text-[#AD4719]">
            Demo Mode: Reports use predefined sample records.
          </p>
        </div>
      </div>

      {/* ================= REPORT CATEGORIES ================= */}

      <section className={`${panelStyle} mb-7`}>
        <h2 className="text-lg font-semibold text-gray-800">
          Select Report Category
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Choose the type of report you want to generate.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            const active = reportType === report.key;

            return (
              <button
                key={report.key}
                type="button"
                onClick={() => changeReportType(report.key)}
                className={`
                  cursor-pointer rounded-xl border p-5
                  text-left transition-all hover:border-[#AD4719]
                  ${
                    active
                      ? "border-[#EACDBB] bg-[#FFF3EB]"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`
                      flex h-11 w-11 items-center justify-center rounded-xl
                      ${
                        active
                          ? "bg-[#AD4719] text-white"
                          : "bg-[#FFF3EB] text-[#AD4719]"
                      }
                    `}
                  >
                    <Icon size={22} />
                  </div>

                  {active && (
                    <FiCheckCircle
                      size={20}
                      className="text-[#AD4719]"
                    />
                  )}
                </div>

                <h3 className="mt-4 text-sm font-semibold text-gray-800">
                  {report.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  {report.description}
                </p>

                <p className="mt-4 text-xs font-semibold text-[#AD4719]">
                  {report.data.length} Available Records
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= FILTER CONFIGURATION ================= */}

      <section className={`${panelStyle} mb-7`}>
        <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <FiCalendar size={19} className="text-[#AD4719]" />
          Report Configuration
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Department
            </label>

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className={`${inputStyle} w-full cursor-pointer`}
            >
              <option value="All">All Departments</option>

              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              From Date
            </label>

            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className={`${inputStyle} w-full`}
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              To Date
            </label>

            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className={`${inputStyle} w-full`}
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Search Records
            </label>

            <div className="relative">
              <FiSearch
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search report..."
                className={`${inputStyle} w-full pl-10`}
              />
            </div>
          </div>

        </div>

        {invalidDateRange && (
          <p className="mt-3 text-xs font-medium text-red-500">
            From date cannot be greater than To date.
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            Report data updates automatically when filters change.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className={secondaryButton}
          >
            <FiRefreshCw size={15} />
            Reset Filters
          </button>
        </div>
      </section>

      {/* ================= REPORT STATISTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {summary.map(([label, value], index) => {
          const Icon = [
            FiFileText,
            FiBarChart2,
            FiTarget,
            FiTrendingUp,
          ][index];

          return (
            <div key={label} className={panelStyle}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {label}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold text-gray-800">
                    {value}
                  </h3>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* ================= DEPARTMENT SUMMARY ================= */}

      <section className={`${panelStyle} mb-7`}>
        <h2 className="text-base font-semibold text-gray-800">
          Department-wise Report Distribution
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Record distribution based on the selected filters.
        </p>

        <div className="mt-5 space-y-5">
          {departments.map((item) => {
            const count = filteredRecords.filter(
              (record) => record.department === item
            ).length;

            const percentage = filteredRecords.length
              ? Math.round(count / filteredRecords.length * 100)
              : 0;

            return (
              <div key={item}>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-gray-700">
                    {item}
                  </span>

                  <span className="font-semibold text-[#AD4719]">
                    {count} Records ({percentage}%)
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-[#AD4719] transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= GENERATED REPORT TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
              <ActiveIcon size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {activeReport.title}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {filteredRecords.length} generated report records
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={printReport}
              className={secondaryButton}
            >
              <FiPrinter size={16} />
              Print
            </button>

            <button
              type="button"
              onClick={downloadCSV}
              className={secondaryButton}
            >
              <FiDownload size={16} />
              CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">
              <tr className="text-xs text-gray-500">
                <th className="px-5 py-4 font-semibold">
                  S.No
                </th>

                {activeReport.columns.map(([key, label]) => (
                  <th
                    key={key}
                    className="px-5 py-4 font-semibold"
                  >
                    {label}
                  </th>
                ))}

                <th className="px-5 py-4 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>

              {filteredRecords.map((record, index) => (
                <tr
                  key={record.id}
                  className="border-b border-gray-100 hover:bg-[#FFFBF8]"
                >
                  <td className="px-5 py-4 text-gray-500">
                    {index + 1}
                  </td>

                  {activeReport.columns.map(([key]) => (
                    <td
                      key={key}
                      className="px-5 py-4 text-gray-700"
                    >

                      {statusFields.includes(key) ? (
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-medium ${getBadgeStyle(record[key])}`}
                        >
                          {record[key]}
                        </span>
                      ) : percentageFields.includes(key) ? (
                        <span className="font-semibold text-[#AD4719]">
                          {formatValue(key, record[key])}
                        </span>
                      ) : (
                        <span
                          title={formatValue(key, record[key])}
                          className="block max-w-[240px] truncate"
                        >
                          {formatValue(key, record[key])}
                        </span>
                      )}

                    </td>
                  ))}

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedRecord(record)}
                      title="View Report Details"
                      aria-label={`View ${record.id}`}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-blue-600 hover:bg-blue-50"
                    >
                      <FiEye size={16} />
                    </button>
                  </td>

                </tr>
              ))}

              {!filteredRecords.length && (
                <tr>
                  <td
                    colSpan={activeReport.columns.length + 2}
                    className="px-5 py-16 text-center"
                  >
                    <FiFileText
                      size={36}
                      className="mx-auto mb-4 text-[#AD4719]"
                    />

                    <h3 className="font-semibold text-gray-800">
                      No Report Records Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Change the selected filters to view available records.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719] hover:underline"
                    >
                      Reset Filters
                    </button>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
          Showing {filteredRecords.length} of{" "}
          {activeReport.data.length} report records
        </div>
      </section>

      {/* ================= REPORT DETAILS MODAL ================= */}

      {selectedRecord && (
        <div
          onClick={() => setSelectedRecord(null)}
          className="
            fixed inset-0 z-[9999] flex items-center
            justify-center bg-black/20 backdrop-blur-[2px] p-4
          "
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Report record details"
            onClick={(e) => e.stopPropagation()}
            className="
              w-full max-w-[800px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Report Record Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {activeReport.title} · {selectedRecord.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                aria-label="Close popup"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-800"
              >
                <FiX size={23} />
              </button>
            </div>

            <div className="space-y-6 p-6">

              <div className="flex items-center gap-4 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#AD4719] text-white">
                  <ActiveIcon size={26} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {selectedRecord.studentName ||
                      selectedRecord.title ||
                      selectedRecord.id}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {selectedRecord.department} Department
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Object.entries(selectedRecord).map(([key, value]) => (
                  <div
                    key={key}
                    className="min-w-0 rounded-lg border border-gray-200 p-4"
                  >
                    <p className="text-xs text-gray-500">
                      {fieldLabels[key] || key}
                    </p>

                    <p className="mt-2 break-words text-sm font-semibold leading-6 text-gray-800">
                      {formatValue(key, value)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedRecord(null)}
                  className={secondaryButton}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default FacultyReports;
