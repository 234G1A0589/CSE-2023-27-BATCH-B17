import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiActivity,
  FiUsers,
  FiShield,
  FiLogIn,
  FiLogOut,
  FiSearch,
  FiEye,
  FiX,
  FiDownload,
  FiChevronRight,
  FiClock,
  FiCheckCircle,
  FiAlertTriangle,
  FiFilter,
  FiRefreshCw,
  FiFileText,
  FiUser,
  FiMonitor,
  FiCalendar,
} from "react-icons/fi";

// ================= DUMMY AUDIT LOGS =================

const initialLogs = [
  {
    id: 1,
    logId: "LOG001",
    userName: "Administrator",
    userId: "ADM001",
    role: "Admin",
    action: "Login",
    module: "Authentication",
    description: "Administrator logged into the system.",
    date: "2026-12-01",
    time: "09:30:15 AM",
    ipAddress: "192.0.2.10",
    device: "Windows - Chrome",
    status: "Success",
  },
  {
    id: 2,
    logId: "LOG002",
    userName: "Administrator",
    userId: "ADM001",
    role: "Admin",
    action: "Create",
    module: "Manage Departments",
    description: "Created the Computer Science and Engineering department.",
    date: "2026-12-01",
    time: "09:35:20 AM",
    ipAddress: "192.0.2.10",
    device: "Windows - Chrome",
    status: "Success",
  },
  {
    id: 3,
    logId: "LOG003",
    userName: "Administrator",
    userId: "ADM001",
    role: "Admin",
    action: "Approve",
    module: "Manage Students",
    description: "Approved student registration for roll number 26CSE001.",
    date: "2026-12-01",
    time: "09:40:12 AM",
    ipAddress: "192.0.2.10",
    device: "Windows - Chrome",
    status: "Success",
  },
  {
    id: 4,
    logId: "LOG004",
    userName: "Ramesh Kumar",
    userId: "FAC001",
    role: "Faculty",
    action: "Create",
    module: "Assessment Management",
    description: "Created the Python Fundamentals Assessment.",
    date: "2026-11-30",
    time: "10:15:30 AM",
    ipAddress: "192.0.2.21",
    device: "Windows - Edge",
    status: "Success",
  },
  {
    id: 5,
    logId: "LOG005",
    userName: "Priya Sharma",
    userId: "FAC002",
    role: "Faculty",
    action: "Generate",
    module: "AI Question Generation",
    description: "Generated coding questions for arrays and strings.",
    date: "2026-11-30",
    time: "11:20:45 AM",
    ipAddress: "192.0.2.22",
    device: "Windows - Chrome",
    status: "Success",
  },
  {
    id: 6,
    logId: "LOG006",
    userName: "Rahul Kumar",
    userId: "26CSE001",
    role: "Student",
    action: "Submit",
    module: "Coding Assessment",
    description: "Submitted a Python coding solution.",
    date: "2026-11-28",
    time: "02:30:10 PM",
    ipAddress: "192.0.2.31",
    device: "Windows - Chrome",
    status: "Success",
  },
  {
    id: 7,
    logId: "LOG007",
    userName: "Sneha Reddy",
    userId: "26CSE002",
    role: "Student",
    action: "Login",
    module: "Authentication",
    description: "Login attempt failed due to invalid credentials.",
    date: "2026-11-28",
    time: "02:35:18 PM",
    ipAddress: "192.0.2.32",
    device: "Android - Chrome",
    status: "Failed",
  },
  {
    id: 8,
    logId: "LOG008",
    userName: "Ramesh Kumar",
    userId: "FAC001",
    role: "Faculty",
    action: "Publish",
    module: "Assessment Results",
    description: "Published Python Fundamentals Assessment results.",
    date: "2026-11-28",
    time: "04:10:00 PM",
    ipAddress: "192.0.2.21",
    device: "Windows - Edge",
    status: "Success",
  },
  {
    id: 9,
    logId: "LOG009",
    userName: "Administrator",
    userId: "ADM001",
    role: "Admin",
    action: "Update",
    module: "Manage Topics",
    description: "Updated the Searching and Sorting programming topic.",
    date: "2026-11-27",
    time: "03:15:10 PM",
    ipAddress: "192.0.2.10",
    device: "Windows - Chrome",
    status: "Success",
  },
  {
    id: 10,
    logId: "LOG010",
    userName: "Rahul Kumar",
    userId: "26CSE001",
    role: "Student",
    action: "Logout",
    module: "Authentication",
    description: "Student logged out of the system.",
    date: "2026-11-28",
    time: "05:20:30 PM",
    ipAddress: "192.0.2.31",
    device: "Windows - Chrome",
    status: "Success",
  },
];

// ================= CONSTANTS =================

const roles = ["Admin", "Faculty", "Student"];

const actions = [
  "Login",
  "Logout",
  "Create",
  "Update",
  "Delete",
  "Approve",
  "Reject",
  "Generate",
  "Submit",
  "Publish",
  "Export",
];

const roleStyles = {
  Admin: "bg-[#FFF3EB] text-[#AD4719]",
  Faculty: "bg-blue-50 text-blue-700",
  Student: "bg-purple-50 text-purple-700",
};

const actionStyles = {
  Login: "bg-blue-50 text-blue-700",
  Logout: "bg-gray-100 text-gray-600",
  Create: "bg-green-50 text-green-700",
  Update: "bg-amber-50 text-amber-700",
  Delete: "bg-red-50 text-red-600",
  Approve: "bg-green-50 text-green-700",
  Reject: "bg-red-50 text-red-600",
  Generate: "bg-purple-50 text-purple-700",
  Submit: "bg-blue-50 text-blue-700",
  Publish: "bg-green-50 text-green-700",
  Export: "bg-indigo-50 text-indigo-700",
};

const emptyFilters = {
  role: "All",
  action: "All",
  module: "All",
  status: "All",
  fromDate: "",
  toDate: "",
};

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-700
  outline-none transition-all
  focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
`;

const labelStyle =
  "mb-2 block text-sm font-medium text-gray-700";

const primaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg bg-[#AD4719]
  px-5 py-3 text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm font-medium
  text-gray-600 transition-all hover:bg-gray-50
`;

// ================= HELPER FUNCTIONS =================

const formatDate = (date) => {
  return new Date(`${date}T00:00:00`)
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
};

const getTimestamp = (item) => {
  const [clock, period] = item.time.split(" ");
  const [hour, minute, second] = clock.split(":").map(Number);

  const hours =
    (hour % 12) + (period === "PM" ? 12 : 0);

  return new Date(
    `${item.date}T${String(hours).padStart(2, "0")}:${String(
      minute
    ).padStart(2, "0")}:${String(second).padStart(2, "0")}`
  ).getTime();
};

// ================= MAIN COMPONENT =================

const AuditLogs = () => {

  // ================= STATES =================

  const [logs] = useState(initialLogs);

  const [search, setSearch] = useState("");

  const [filters, setFilters] =
    useState(emptyFilters);

  const [appliedFilters, setAppliedFilters] =
    useState(emptyFilters);

  const [selectedLog, setSelectedLog] =
    useState(null);

  const [sortOrder, setSortOrder] =
    useState("Newest");

  const [currentPage, setCurrentPage] =
    useState(1);

  const recordsPerPage = 5;

  // ================= STATISTICS =================

  const totalLogs = logs.length;

  const successfulLogs = logs.filter(
    (item) => item.status === "Success"
  ).length;

  const failedLogs = logs.filter(
    (item) => item.status === "Failed"
  ).length;

  const loginActivities = logs.filter(
    (item) => item.action === "Login"
  ).length;

  const uniqueUsers = new Set(
    logs.map((item) => item.userId)
  ).size;

  const stats = [
    {
      title: "Total Activities",
      value: totalLogs,
      icon: FiActivity,
      background: "bg-[#FFF3EB]",
      color: "text-[#AD4719]",
    },
    {
      title: "Successful Activities",
      value: successfulLogs,
      icon: FiCheckCircle,
      background: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Failed Activities",
      value: failedLogs,
      icon: FiAlertTriangle,
      background: "bg-red-50",
      color: "text-red-500",
    },
    {
      title: "Login Attempts",
      value: loginActivities,
      icon: FiLogIn,
      background: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Recorded Users",
      value: uniqueUsers,
      icon: FiUsers,
      background: "bg-purple-50",
      color: "text-purple-600",
    },
  ];

  // ================= MODULE OPTIONS =================

  const moduleOptions = [
    ...new Set(
      logs.map((item) => item.module)
    ),
  ].sort();

  // ================= SEARCH AND FILTER =================

  const filteredLogs = logs
    .filter((item) => {

      const searchValue =
        search.trim().toLowerCase();

      const matchesSearch = [
        item.logId,
        item.userName,
        item.userId,
        item.role,
        item.action,
        item.module,
        item.description,
        item.ipAddress,
      ].some((value) =>
        value.toLowerCase().includes(searchValue)
      );

      const matchesRole =
        appliedFilters.role === "All" ||
        item.role === appliedFilters.role;

      const matchesAction =
        appliedFilters.action === "All" ||
        item.action === appliedFilters.action;

      const matchesModule =
        appliedFilters.module === "All" ||
        item.module === appliedFilters.module;

      const matchesStatus =
        appliedFilters.status === "All" ||
        item.status === appliedFilters.status;

      const matchesFromDate =
        !appliedFilters.fromDate ||
        item.date >= appliedFilters.fromDate;

      const matchesToDate =
        !appliedFilters.toDate ||
        item.date <= appliedFilters.toDate;

      return (
        matchesSearch &&
        matchesRole &&
        matchesAction &&
        matchesModule &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    })
    .sort((a, b) => {

      return sortOrder === "Newest"
        ? getTimestamp(b) - getTimestamp(a)
        : getTimestamp(a) - getTimestamp(b);
    });

  // ================= PAGINATION =================

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredLogs.length / recordsPerPage
    )
  );

  const activePage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (activePage - 1) * recordsPerPage;

  const paginatedLogs = filteredLogs.slice(
    startIndex,
    startIndex + recordsPerPage
  );

  // ================= FILTER INPUT =================

  const handleFilterChange = (e) => {

    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= APPLY FILTERS =================

  const handleApplyFilters = () => {

    if (
      filters.fromDate &&
      filters.toDate &&
      filters.fromDate > filters.toDate
    ) {

      toast.error(
        "From date cannot be greater than to date."
      );

      return;
    }

    setAppliedFilters({ ...filters });

    setCurrentPage(1);

    toast.success(
      "Audit log filters applied successfully."
    );
  };

  // ================= RESET FILTERS =================

  const handleResetFilters = () => {

    setFilters({ ...emptyFilters });

    setAppliedFilters({ ...emptyFilters });

    setSearch("");

    setCurrentPage(1);

    setSortOrder("Newest");

    toast.info("Audit log filters cleared.");
  };

  // ================= QUICK ROLE FILTER =================

  const handleRoleFilter = (role) => {

    const updatedFilters = {
      ...emptyFilters,
      role,
    };

    setFilters(updatedFilters);

    setAppliedFilters(updatedFilters);

    setSearch("");

    setCurrentPage(1);
  };

  // ================= VIEW DETAILS =================

  const handleView = (item) => {
    setSelectedLog(item);
  };

  const closeModal = () => {
    setSelectedLog(null);
  };

  // ================= EXPORT CSV =================

  const handleExport = () => {

    if (!filteredLogs.length) {

      toast.warning(
        "No audit logs available to export."
      );

      return;
    }

    try {

      const headers = [
        "Log ID",
        "User Name",
        "User ID",
        "Role",
        "Action",
        "Module",
        "Description",
        "Date",
        "Time",
        "IP Address",
        "Device",
        "Status",
      ];

      const rows = filteredLogs.map((item) => [
        item.logId,
        item.userName,
        item.userId,
        item.role,
        item.action,
        item.module,
        item.description,
        item.date,
        item.time,
        item.ipAddress,
        item.device,
        item.status,
      ]);

      const escapeCSV = (value) => {

        let text = String(value ?? "");

        if (/^\s*[=+\-@]|^[\t\r]/.test(text)) {
          text = "'" + text;
        }

        return `"${text.replace(/"/g, '""')}"`;
      };

      const csvContent = [
        headers,
        ...rows,
      ]
        .map((row) =>
          row.map(escapeCSV).join(",")
        )
        .join("\r\n");

      const blob = new Blob(
        ["\uFEFF", csvContent],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = "CODEDEX_Audit_Logs.csv";

      document.body.appendChild(link);

      link.click();

      link.remove();

      setTimeout(
        () => URL.revokeObjectURL(url),
        1000
      );

      toast.success(
        "Audit log export initiated successfully."
      );

    } catch {

      toast.error("Failed to export audit logs.");
    }
  };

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
          Audit Logs
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-800">
            Audit Logs
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor system activities, user actions
            and authentication history.
          </p>

        </div>

        <button
          type="button"
          onClick={handleExport}
          className={primaryButton}
        >

          <FiDownload size={18} />

          Export Logs

        </button>

      </div>

      {/* ================= STATISTICS CARDS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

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

                  <p className="text-xs text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-800">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`
                    flex h-10 w-10 shrink-0
                    items-center justify-center rounded-xl
                    ${item.background} ${item.color}
                  `}
                >

                  <Icon size={21} />

                </div>

              </div>

            </div>

          );
        })}

      </div>

      {/* ================= ROLE ACTIVITY SUMMARY ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <h2 className="text-lg font-semibold text-gray-800">
          Role-wise Activity Overview
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Monitor activities performed by different user roles.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {roles.map((role) => {

            const roleLogs = logs.filter(
              (item) => item.role === role
            );

            const percentage = totalLogs
              ? Math.round(
                  (roleLogs.length / totalLogs) * 100
                )
              : 0;

            return (

              <button
                key={role}
                type="button"
                onClick={() =>
                  handleRoleFilter(role)
                }
                className={`
                  cursor-pointer rounded-xl border
                  p-5 text-left transition-all

                  ${
                    appliedFilters.role === role
                      ? "border-[#EACDBB] bg-[#FFF8F3]"
                      : "border-gray-200 bg-white hover:border-[#EACDBB]"
                  }
                `}
              >

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                      {role === "Admin"
                        ? <FiShield size={22} />
                        : <FiUsers size={22} />}

                    </div>

                    <div>

                      <h3 className="text-sm font-semibold text-gray-800">
                        {role}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Recorded activities
                      </p>

                    </div>

                  </div>

                  <span className="text-2xl font-bold text-[#AD4719]">
                    {roleLogs.length}
                  </span>

                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className="h-full rounded-full bg-[#AD4719]"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />

                </div>

                <p className="mt-2 text-xs text-gray-500">
                  {percentage}% of total activities
                </p>

              </button>

            );
          })}

        </div>

      </section>

      {/* ================= SECURITY OVERVIEW ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="mb-5 flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

            <FiShield size={23} />

          </div>

          <div>

            <h2 className="text-base font-semibold text-gray-800">
              Authentication Activity
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Overview of login and logout events in recorded logs.
            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {[
            {
              title: "Successful Logins",
              value: logs.filter(
                (item) =>
                  item.action === "Login" &&
                  item.status === "Success"
              ).length,
              icon: FiLogIn,
              color: "text-green-600",
            },
            {
              title: "Failed Login Attempts",
              value: logs.filter(
                (item) =>
                  item.action === "Login" &&
                  item.status === "Failed"
              ).length,
              icon: FiAlertTriangle,
              color: "text-red-500",
            },
            {
              title: "Logout Activities",
              value: logs.filter(
                (item) => item.action === "Logout"
              ).length,
              icon: FiLogOut,
              color: "text-blue-600",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="rounded-xl border border-gray-200 p-4"
              >

                <Icon
                  size={22}
                  className={`mb-3 ${item.color}`}
                />

                <p className="text-xs text-gray-500">
                  {item.title}
                </p>

                <h3 className={`mt-2 text-2xl font-bold ${item.color}`}>
                  {item.value}
                </h3>

              </div>

            );
          })}

        </div>

      </section>

      {/* ================= ADVANCED FILTERS ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="mb-5 flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

            <FiFilter size={20} />

          </div>

          <div>

            <h2 className="text-base font-semibold text-gray-800">
              Advanced Filters
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Filter audit logs by user role, activity and date.
            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {/* User Role */}

          <div>

            <label htmlFor="role" className={labelStyle}>
              User Role
            </label>

            <select
              id="role"
              name="role"
              value={filters.role}
              onChange={handleFilterChange}
              className={`${inputStyle} cursor-pointer`}
            >

              <option value="All">All Roles</option>

              {roles.map((role) => (

                <option key={role} value={role}>
                  {role}
                </option>

              ))}

            </select>

          </div>

          {/* Action Type */}

          <div>

            <label htmlFor="action" className={labelStyle}>
              Action Type
            </label>

            <select
              id="action"
              name="action"
              value={filters.action}
              onChange={handleFilterChange}
              className={`${inputStyle} cursor-pointer`}
            >

              <option value="All">All Actions</option>

              {actions.map((action) => (

                <option key={action} value={action}>
                  {action}
                </option>

              ))}

            </select>

          </div>

          {/* Module */}

          <div>

            <label htmlFor="module" className={labelStyle}>
              Module
            </label>

            <select
              id="module"
              name="module"
              value={filters.module}
              onChange={handleFilterChange}
              className={`${inputStyle} cursor-pointer`}
            >

              <option value="All">All Modules</option>

              {moduleOptions.map((module) => (

                <option key={module} value={module}>
                  {module}
                </option>

              ))}

            </select>

          </div>

          {/* Status */}

          <div>

            <label htmlFor="status" className={labelStyle}>
              Activity Status
            </label>

            <select
              id="status"
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className={`${inputStyle} cursor-pointer`}
            >

              <option value="All">All Status</option>

              <option value="Success">Success</option>

              <option value="Failed">Failed</option>

            </select>

          </div>

          {/* From Date */}

          <div>

            <label htmlFor="fromDate" className={labelStyle}>
              From Date
            </label>

            <input
              id="fromDate"
              type="date"
              name="fromDate"
              value={filters.fromDate}
              onChange={handleFilterChange}
              className={inputStyle}
            />

          </div>

          {/* To Date */}

          <div>

            <label htmlFor="toDate" className={labelStyle}>
              To Date
            </label>

            <input
              id="toDate"
              type="date"
              name="toDate"
              value={filters.toDate}
              onChange={handleFilterChange}
              className={inputStyle}
            />

          </div>

        </div>

        {/* Filter Buttons */}

        <div className="mt-5 flex flex-wrap justify-end gap-3">

          <button
            type="button"
            onClick={handleResetFilters}
            className={secondaryButton}
          >

            <FiRefreshCw size={16} />

            Reset Filters

          </button>

          <button
            type="button"
            onClick={handleApplyFilters}
            className={primaryButton}
          >

            <FiFilter size={16} />

            Apply Filters

          </button>

        </div>

      </section>

      {/* ================= AUDIT LOGS TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        {/* ================= TABLE HEADER ================= */}

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            System Activity Logs
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Review recorded user actions and system events.
          </p>

          {/* ================= SEARCH AND SORT ================= */}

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
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search user, action or log ID..."
                aria-label="Search audit logs"
                className={`${inputStyle} pl-10`}
              />

            </div>

            <select
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Sort audit logs"
              className="
                cursor-pointer rounded-lg
                border border-gray-200 bg-white
                px-4 py-3 text-sm text-gray-600
                outline-none focus:border-[#AD4719]
              "
            >

              <option value="Newest">Newest First</option>

              <option value="Oldest">Oldest First</option>

            </select>

            <button
              type="button"
              onClick={handleExport}
              className={secondaryButton}
            >

              <FiDownload size={16} />

              Export CSV

            </button>

          </div>

        </div>

        {/* ================= TABLE CONTENT ================= */}

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "User",
                  "Role",
                  "Action",
                  "Module",
                  "Date & Time",
                  "IP Address",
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

              {paginatedLogs.length > 0 ? (

                paginatedLogs.map((item, index) => (

                  <tr
                    key={item.id}
                    className="
                      border-b border-gray-100
                      transition-colors hover:bg-[#FFFBF8]
                    "
                  >

                    {/* Serial Number */}

                    <td className="px-5 py-4 text-gray-500">

                      {startIndex + index + 1}

                    </td>

                    {/* User Information */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex h-11 w-11 shrink-0
                            items-center justify-center
                            rounded-full border border-[#EACDBB]
                            bg-[#FFF3EB] text-[#AD4719]
                          "
                        >

                          <FiUser size={19} />

                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {item.userName}
                          </p>

                          <p className="mt-1 text-[11px] text-gray-500">
                            {item.userId}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Role */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${roleStyles[item.role]}
                        `}
                      >

                        {item.role}

                      </span>

                    </td>

                    {/* Action */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium

                          ${
                            actionStyles[item.action] ||
                            "bg-gray-100 text-gray-600"
                          }
                        `}
                      >

                        {item.action}

                      </span>

                    </td>

                    {/* Module */}

                    <td className="px-5 py-4">

                      <p className="text-xs font-medium text-gray-700">
                        {item.module}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-400">
                        {item.logId}
                      </p>

                    </td>

                    {/* Date and Time */}

                    <td className="px-5 py-4">

                      <p className="text-xs font-medium text-gray-700">
                        {formatDate(item.date)}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-500">
                        {item.time}
                      </p>

                    </td>

                    {/* IP Address */}

                    <td className="px-5 py-4">

                      <code className="rounded-md bg-gray-100 px-2 py-1.5 text-xs text-gray-600">
                        {item.ipAddress}
                      </code>

                    </td>

                    {/* Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`
                          inline-flex items-center gap-2
                          rounded-full px-3 py-1.5
                          text-xs font-medium

                          ${
                            item.status === "Success"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }
                        `}
                      >

                        <span
                          className={`
                            h-2 w-2 rounded-full

                            ${
                              item.status === "Success"
                                ? "bg-green-500"
                                : "bg-red-500"
                            }
                          `}
                        />

                        {item.status}

                      </span>

                    </td>

                    {/* View Details */}

                    <td className="px-5 py-4">

                      <button
                        type="button"
                        onClick={() => handleView(item)}
                        title="View Audit Log"
                        aria-label={`View ${item.logId}`}
                        className="
                          flex h-9 w-9 cursor-pointer
                          items-center justify-center
                          rounded-lg border border-gray-200
                          text-[#AD4719] transition-all
                          hover:border-[#EACDBB]
                          hover:bg-[#FFF3EB]
                        "
                      >

                        <FiEye size={17} />

                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                /* ================= EMPTY STATE ================= */

                <tr>

                  <td colSpan={9} className="px-5 py-16 text-center">

                    <div className="flex flex-col items-center">

                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3EB] text-[#AD4719]">

                        <FiActivity size={30} />

                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Audit Logs Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        No activity records match your filters.
                      </p>

                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="
                          mt-4 cursor-pointer text-sm
                          font-medium text-[#AD4719]
                          hover:underline
                        "
                      >

                        Reset Filters

                      </button>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ================= PAGINATION ================= */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 px-5 py-4">

          <p className="text-xs text-gray-500">

            Showing{" "}

            {filteredLogs.length
              ? startIndex + 1
              : 0}

            {" "}to{" "}

            {Math.min(
              startIndex + recordsPerPage,
              filteredLogs.length
            )}

            {" "}of {filteredLogs.length} audit logs

          </p>

          <div className="flex items-center gap-2">

            {/* Previous Button */}

            <button
              type="button"
              disabled={activePage === 1}
              onClick={() =>
                setCurrentPage(activePage - 1)
              }
              className="
                cursor-pointer rounded-lg border
                border-gray-200 px-3 py-2
                text-xs text-gray-600
                hover:bg-gray-50
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >

              Previous

            </button>

            {/* Page Numbers */}

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                type="button"
                onClick={() =>
                  setCurrentPage(page)
                }
                className={`
                  h-8 w-8 cursor-pointer rounded-lg
                  border text-xs font-medium

                  ${
                    activePage === page
                      ? "border-[#AD4719] bg-[#AD4719] text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:bg-[#FFF3EB]"
                  }
                `}
              >

                {page}

              </button>

            ))}

            {/* Next Button */}

            <button
              type="button"
              disabled={activePage === totalPages}
              onClick={() =>
                setCurrentPage(activePage + 1)
              }
              className="
                cursor-pointer rounded-lg border
                border-gray-200 px-3 py-2
                text-xs text-gray-600
                hover:bg-gray-50
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
            >

              Next

            </button>

          </div>

        </div>

      </section>

      {/* ================= AUDIT INFORMATION ================= */}

      <div
        className="
          mt-7 flex items-start gap-3 rounded-xl
          border border-[#EACDBB]
          bg-[#FFF8F3] p-4
        "
      >

        <FiShield
          size={21}
          className="mt-0.5 shrink-0 text-[#AD4719]"
        />

        <div>

          <h3 className="text-sm font-semibold text-[#AD4719]">
            Audit Log Integrity
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Audit logs are displayed in read-only mode to
            support accountability and system monitoring.
            Administrators can view, filter and export records
            without modifying or deleting activity history
            through this interface.
          </p>

        </div>

      </div>

      {/* ================= VIEW LOG DETAILS MODAL ================= */}

      {selectedLog && (

        <div
            onClick={() => setSelectedLog(null)}
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            bg-black/20 backdrop-blur-[2px] p-4
          "
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="audit-modal-title"
            className="
              w-full max-w-[700px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="audit-modal-title"
                  className="text-xl font-bold text-gray-800"
                >

                  Audit Log Details

                </h2>

                <p className="mt-1 text-xs text-gray-500">

                  Activity Reference: {selectedLog.logId}

                </p>

              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close audit log details"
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

              {/* ================= ACTIVITY SUMMARY ================= */}

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

                <div className="flex items-start gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                    <FiActivity size={27} />

                  </div>

                  <div className="flex-1">

                    <p className="text-xs font-semibold text-[#AD4719]">

                      {selectedLog.logId}

                    </p>

                    <h3 className="mt-2 text-lg font-bold text-gray-800">

                      {selectedLog.action} Activity

                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-600">

                      {selectedLog.description}

                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium
                          ${roleStyles[selectedLog.role]}
                        `}
                      >

                        {selectedLog.role}

                      </span>

                      <span
                        className={`
                          rounded-full px-3 py-1.5
                          text-xs font-medium

                          ${
                            selectedLog.status === "Success"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }
                        `}
                      >

                        {selectedLog.status}

                      </span>

                    </div>

                  </div>

                </div>

              </div>

              {/* ================= USER INFORMATION ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiUser
                    size={18}
                    className="text-[#AD4719]"
                  />

                  User Information

                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  {[
                    {
                      label: "User Name",
                      value: selectedLog.userName,
                    },
                    {
                      label: "User ID",
                      value: selectedLog.userId,
                    },
                    {
                      label: "User Role",
                      value: selectedLog.role,
                    },
                    {
                      label: "Module",
                      value: selectedLog.module,
                    },
                  ].map((item) => (

                    <div
                      key={item.label}
                      className="rounded-lg border border-gray-200 p-4"
                    >

                      <p className="text-xs text-gray-500">
                        {item.label}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-gray-800">
                        {item.value}
                      </p>

                    </div>

                  ))}

                </div>

              </section>

              {/* ================= TIME INFORMATION ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiCalendar
                    size={18}
                    className="text-[#AD4719]"
                  />

                  Timestamp Information

                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Activity Date
                    </p>

                    <p className="mt-2 text-sm font-semibold text-gray-800">
                      {formatDate(selectedLog.date)}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Activity Time
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-gray-800">

                      <FiClock
                        size={15}
                        className="text-[#AD4719]"
                      />

                      {selectedLog.time}

                    </p>

                  </div>

                </div>

              </section>

              {/* ================= DEVICE INFORMATION ================= */}

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiMonitor
                    size={18}
                    className="text-[#AD4719]"
                  />

                  Device Information

                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      IP Address
                    </p>

                    <p className="mt-2 font-mono text-sm font-semibold text-gray-800">
                      {selectedLog.ipAddress}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Device and Browser
                    </p>

                    <p className="mt-2 text-sm font-semibold text-gray-800">
                      {selectedLog.device}
                    </p>

                  </div>

                </div>

              </section>

              {/* ================= ACTIVITY DESCRIPTION ================= */}

              <section className="rounded-xl border border-gray-200 p-5">

                <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-800">

                  <FiFileText
                    size={18}
                    className="text-[#AD4719]"
                  />

                  Activity Description

                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">

                  {selectedLog.description}

                </p>

              </section>

              {/* ================= MODAL FOOTER ================= */}

              <div className="flex justify-end border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={closeModal}
                  className={primaryButton}
                >

                  Close Details

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default AuditLogs;