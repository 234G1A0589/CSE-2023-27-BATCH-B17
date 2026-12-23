import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FiGrid,
  FiUsers,
  FiUser,
  FiBookOpen,
  FiLayers,
  FiCode,
  FiFileText,
  FiClipboard,
  FiBarChart2,
  FiTarget,
  FiBriefcase,
  FiActivity,
  FiShield,
  FiLogOut,
  FiMenu,
  FiCalendar,
  FiCheckCircle,
  FiCpu,
  FiSend,
  FiTrendingUp,
  FiMap,
  FiRefreshCw,
  FiAlertCircle,
  FiMessageSquare,
  FiClock,
  FiDatabase,
  FiUserCheck,
  FiTerminal,
  FiChevronLeft,
  FiZap,
} from "react-icons/fi";

// ======================================================
// ADMIN SIDEBAR
// ======================================================

const adminMenu = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: FiGrid,
      },
    ],
  },
  {
    title: "Academic Management",
    items: [
      {
        label: "Departments",
        path: "/admin/departments",
        icon: FiLayers,
      },
      {
        label: "Years & Sections",
        path: "/admin/years-sections",
        icon: FiBookOpen,
      },
      {
        label: "Manage Faculty",
        path: "/admin/faculty",
        icon: FiUsers,
      },
      {
        label: "Manage Students",
        path: "/admin/students",
        icon: FiUserCheck,
      },
    ],
  },
  {
    title: "Coding Management",
    items: [
      {
        label: "Programming Languages",
        path: "/admin/languages",
        icon: FiCode,
      },
      {
        label: "Manage Topics",
        path: "/admin/topics",
        icon: FiDatabase,
      },
      {
        label: "Assessments",
        path: "/admin/assessments",
        icon: FiClipboard,
      },
      {
        label: "Submissions",
        path: "/admin/submissions",
        icon: FiFileText,
      },
    ],
  },
  {
    title: "Analytics & Reports",
    items: [
      {
        label: "Skill Analysis",
        path: "/admin/skill-analysis",
        icon: FiActivity,
      },
      {
        label: "Placement Readiness",
        path: "/admin/placement-readiness",
        icon: FiBriefcase,
      },
      {
        label: "Reports",
        path: "/admin/reports",
        icon: FiBarChart2,
      },
      {
        label: "Audit Logs",
        path: "/admin/audit-logs",
        icon: FiShield,
      },
    ],
  },
];

// ======================================================
// FACULTY SIDEBAR
// ======================================================

const facultyMenu = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        path: "/faculty/dashboard",
        icon: FiGrid,
      },
    ],
  },
  {
    title: "Question Management",
    items: [
      {
        label: "Generate Questions",
        path: "/faculty/generate-questions",
        icon: FiZap,
      },
      {
        label: "Review Questions",
        path: "/faculty/review-questions",
        icon: FiCheckCircle,
      },
      {
        label: "Manage Test Cases",
        path: "/faculty/test-cases",
        icon: FiTerminal,
      },
    ],
  },
  {
    title: "Assessment Management",
    items: [
      {
        label: "Create Assessment",
        path: "/faculty/create-assessment",
        icon: FiClipboard,
      },
      {
        label: "Assign Students",
        path: "/faculty/assign-students",
        icon: FiUsers,
      },
      {
        label: "Schedule Assessment",
        path: "/faculty/schedule-assessment",
        icon: FiCalendar,
      },
      {
        label: "Student Submissions",
        path: "/faculty/submissions",
        icon: FiFileText,
      },
      {
        label: "Code Evaluation",
        path: "/faculty/code-evaluation",
        icon: FiCode,
      },
      {
        label: "AI Code Analysis",
        path: "/faculty/ai-code-analysis",
        icon: FiCpu,
      },
      {
        label: "Publish Results",
        path: "/faculty/publish-results",
        icon: FiSend,
      },
    ],
  },
  {
    title: "Student Analytics",
    items: [
      {
        label: "Student Skill Gaps",
        path: "/faculty/skill-gaps",
        icon: FiTarget,
      },
      {
        label: "Student Performance",
        path: "/faculty/performance",
        icon: FiTrendingUp,
      },
      {
        label: "Skill Recovery Assessment",
        path: "/faculty/skill-recovery",
        icon: FiRefreshCw,
      },
      {
        label: "Error Patterns",
        path: "/faculty/error-patterns",
        icon: FiAlertCircle,
      },
    ],
  },
  {
    title: "Placement & Reports",
    items: [
      {
        label: "Placement Benchmarks",
        path: "/faculty/placement-benchmarks",
        icon: FiBriefcase,
      },
      {
        label: "Generate Reports",
        path: "/faculty/reports",
        icon: FiBarChart2,
      },
    ],
  },
];

// ======================================================
// STUDENT SIDEBAR
// ======================================================

const studentMenu = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        path: "/student/dashboard",
        icon: FiGrid,
      },
    ],
  },
  {
    title: "Coding Assessments",
    items: [
      {
        label: "Assigned Assessments",
        path: "/student/assigned-assessments",
        icon: FiClipboard,
      },
      {
        label: "Attend Assessment",
        path: "/student/attend-assessment",
        icon: FiTerminal,
      },
      {
        label: "Assessment Results",
        path: "/student/results",
        icon: FiBarChart2,
      },
    ],
  },
  {
    title: "AI Learning & Practice",
    items: [
      {
        label: "AI Feedback",
        path: "/student/ai-feedback",
        icon: FiCpu,
      },
      {
        label: "Coding Skill Analysis",
        path: "/student/skill-analysis",
        icon: FiActivity,
      },
      {
        label: "Skill Gaps",
        path: "/student/skill-gaps",
        icon: FiTarget,
      },
      {
        label: "Practice Questions",
        path: "/student/practice-questions",
        icon: FiCode,
      },
      {
        label: "Learning Roadmap",
        path: "/student/learning-roadmap",
        icon: FiMap,
      },
      {
        label: "Skill Recovery Assessment",
        path: "/student/skill-recovery",
        icon: FiRefreshCw,
      },
      {
        label: "Error Patterns",
        path: "/student/error-patterns",
        icon: FiAlertCircle,
      },
    ],
  },
  {
    title: "Career & Performance",
    items: [
      {
        label: "Placement Readiness",
        path: "/student/placement-readiness",
        icon: FiBriefcase,
      },
      {
        label: "Role-Based Benchmark",
        path: "/student/role-benchmark",
        icon: FiTarget,
      },
      {
        label: "Performance History",
        path: "/student/performance-history",
        icon: FiClock,
      },
    ],
  },
];

// ======================================================
// COMMON SIDEBAR COMPONENT
// ======================================================

const Sidebar = ({ role, userName, onLogout }) => {
  const [collapsed, setCollapsed] = useState(false);

  const currentRole = String(role || "").toLowerCase();

  const menuConfig = {
    admin: adminMenu,
    faculty: facultyMenu,
    student: studentMenu,
  };

  const menu = menuConfig[currentRole];

  if (!menu) return null;

  const roleName =
    currentRole.charAt(0).toUpperCase() +
    currentRole.slice(1);

  const displayName = userName || roleName;

  // ======================================================
  // COMMON NAVIGATION ITEM
  // ======================================================

  const renderNavItem = (item) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.path}
        to={item.path}
        end
        title={collapsed ? item.label : undefined}
        aria-label={item.label}
        className={({ isActive }) =>
          `
          flex items-center gap-3
          min-h-[42px] rounded-xl
          border px-3 py-2.5
          text-[13px] font-medium
          transition-all duration-200

          ${collapsed ? "justify-center" : ""}

          ${
            isActive
              ? `
                bg-[#FFF3EB]
                border-[#EACDBB]
                text-[#AD4719]
                shadow-sm
              `
              : `
                bg-transparent
                border-transparent
                text-[#505050]
                hover:bg-[#FFF8F3]
                hover:border-[#F5E4D8]
                hover:text-[#AD4719]
              `
          }
          `
        }
      >
        <Icon size={17} className="shrink-0" />

        {!collapsed && (
          <span className="leading-5">
            {item.label}
          </span>
        )}
      </NavLink>
    );
  };

  return (
    <aside
      className={`
        sticky top-0 h-dvh shrink-0
        flex flex-col overflow-hidden
        bg-white text-[#252525]
        border-r border-[#E8E8E8]
        transition-[width] duration-300 ease-in-out

        ${collapsed ? "w-[76px]" : "w-[270px]"}
      `}
    >
      {/* ================= HEADER ================= */}

      <div
        className={`
          flex items-center
          border-b border-[#EEEEEE]
          px-4 py-5

          ${collapsed ? "justify-center" : "justify-between"}
        `}
      >
        {!collapsed && (
          <div className="flex min-w-0 items-center gap-3">
            {/* Logo Icon */}

            <div
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl text-white shadow-sm
                bg-gradient-to-br
                from-[#AD4719] to-[#713116]
              "
            >
              <FiCode size={22} />
            </div>

            {/* Brand Name */}

            <div className="min-w-0">
              <h1
                className="
                  text-[22px] font-black
                  tracking-tighter text-[#222222]
                  leading-none
                "
              >
                CODEDEX
                <span className="text-[#AD4719]">.</span>
              </h1>

              <p
                className="
                  mt-1.5 text-[9px]
                  font-semibold uppercase
                  tracking-[1.8px]
                  text-gray-500
                "
              >
                {roleName} Portal
              </p>
            </div>
          </div>
        )}

        {/* Collapse and Expand Button */}

        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={
            collapsed ? "Expand sidebar" : "Collapse sidebar"
          }
          aria-expanded={!collapsed}
          className="
            cursor-pointer shrink-0
            rounded-lg p-2
            text-gray-500
            transition-all duration-200
            hover:bg-[#FFF3EB]
            hover:text-[#AD4719]
          "
        >
          {collapsed ? (
            <FiMenu size={21} />
          ) : (
            <FiChevronLeft size={21} />
          )}
        </button>
      </div>

      {/* ================= NAVIGATION ================= */}

      <nav
        aria-label={`${roleName} navigation`}
        className="
          codedex-sidebar-scroll
          flex-1 min-h-0
          overflow-y-auto overflow-x-hidden
          px-3 py-3
        "
      >
        {menu.map((section) => (
          <div key={section.title} className="mb-4">
            {!collapsed ? (
              <h2
                className="
                  mb-2 px-3 pt-2
                  text-[10px] font-semibold
                  uppercase tracking-[1.2px]
                  text-[#929292]
                "
              >
                {section.title}
              </h2>
            ) : (
              <div className="mx-2 my-3 h-px bg-gray-200" />
            )}

            <div className="space-y-1">
              {section.items.map(renderNavItem)}
            </div>
          </div>
        ))}
      </nav>

      {/* ================= ACCOUNT SECTION ================= */}

      <div className="shrink-0 border-t border-[#EEEEEE] px-3 py-3">
        {!collapsed && (
          <p
            className="
              mb-2 px-3
              text-[10px] font-semibold
              uppercase tracking-[1.2px]
              text-[#929292]
            "
          >
            Account
          </p>
        )}

        {/* Manage Profile */}

        {renderNavItem({
          label: "Manage Profile",
          path: `/${currentRole}/profile`,
          icon: FiUser,
        })}

        {/* Logout Button */}

        <button
          type="button"
          onClick={onLogout}
          disabled={!onLogout}
          title="Logout"
          aria-label="Logout"
          className={`
            mt-1 flex w-full items-center gap-3
            min-h-[42px] cursor-pointer
            rounded-xl border border-transparent
            px-3 py-2.5
            text-[13px] font-medium
            text-[#505050]
            transition-all duration-200
            hover:bg-red-50 hover:border-red-100
            hover:text-red-600
            disabled:cursor-not-allowed
            disabled:opacity-50

            ${collapsed ? "justify-center" : ""}
          `}
        >
          <FiLogOut size={17} className="shrink-0" />

          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* ================= USER PROFILE ================= */}

      <div
        className={`
          flex shrink-0 items-center gap-3
          border-t border-[#EEEEEE]
          bg-white p-4

          ${collapsed ? "justify-center" : ""}
        `}
      >
        {/* Profile Avatar */}

        <div
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-xl border border-[#EACDBB]
            bg-[#FFF3EB]
            text-sm font-bold text-[#AD4719]
          "
        >
          {displayName.charAt(0).toUpperCase()}
        </div>

        {/* User Details */}

        {!collapsed && (
          <div className="min-w-0 flex-1">
            <h3
              className="
                truncate text-[13px]
                font-semibold text-[#252525]
              "
            >
              {displayName}
            </h3>

            <p className="mt-1 text-[11px] text-gray-500">
              {roleName} Account
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;