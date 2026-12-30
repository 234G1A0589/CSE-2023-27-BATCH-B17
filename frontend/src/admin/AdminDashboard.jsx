import useDashboard from "../useDashboard";
import OverviewStatus from "../OverviewStatus";
import { useNavigate } from "react-router-dom";

import {
  FiUsers,
  FiUserCheck,
  FiLayers,
  FiCode,
  FiClipboard,
  FiArrowUpRight,
  FiUserPlus,
  FiBell,
  FiActivity,
  FiChevronRight,
  FiCheckCircle,
  FiBriefcase,
  FiTrendingUp,
} from "react-icons/fi";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const dashboard = useDashboard();
  const { user, sample } = dashboard;
  const summary = sample ? {
    students: 0, faculty: 0, departments: 0, assessments: 0, pending_students: 0,
    languages: 0, monthly: {}, activity: [],
  } : dashboard.summary;
  const monthly = summary?.monthly || {};
  const peak = Math.max(0, ...Object.values(monthly));

  // ================= DASHBOARD STATISTICS =================

  const stats = [
    {
      title: "Total Students",
      value: summary?.students ?? "—",
      icon: FiUsers,
      path: "/admin/students",
    },
    {
      title: "Total Faculty",
      value: summary?.faculty ?? "—",
      icon: FiUserCheck,
      path: "/admin/faculty",
    },
    {
      title: "Total Departments",
      value: summary?.departments ?? "—",
      icon: FiLayers,
      path: "/admin/departments",
    },
    {
      title: "Total Assessments",
      value: summary?.assessments ?? "—",
      icon: FiClipboard,
      path: "/admin/assessments",
    },
    {
      title: "Pending Approvals",
      value: summary?.pending_students ?? "—",
      icon: FiUserPlus,
      path: "/admin/students?view=accounts",
    },
    {
      title: "Programming Languages",
      value: summary ? summary.languages + " / 3" : "—",
      icon: FiCode,
      path: "/admin/languages",
    },
  ];

  // ================= QUICK ACTIONS =================

  const quickActions = [
    {
      title: "Manage Faculty",
      description: "Add and manage faculty members",
      icon: FiUserPlus,
      path: "/admin/faculty",
    },
    {
      title: "Approve Students",
      description: "Review student registrations",
      icon: FiUserCheck,
      path: "/admin/students?view=accounts",
    },
    {
      title: "Manage Departments",
      description: "Manage academic departments",
      icon: FiLayers,
      path: "/admin/departments",
    },
    {
      title: "Programming Languages",
      description: "Manage supported programming languages",
      icon: FiCode,
      path: "/admin/languages",
    },
  ];

  // ================= ANALYTICS =================

  const analytics = [
    {
      title: "Skill Analysis",
      description: "Monitor student coding skills",
      icon: FiActivity,
      path: "/admin/skill-analysis",
    },
    {
      title: "Placement Readiness",
      description: "Track student placement preparation",
      icon: FiBriefcase,
      path: "/admin/placement-readiness",
    },
    {
      title: "Performance Reports",
      description: "Review academic performance",
      icon: FiTrendingUp,
      path: "/admin/reports",
    },
  ];

  const months = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec",
  ];

  return (
    <div className="w-full min-h-full bg-white text-[#252525]">

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-500">

        <span>Admin</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Dashboard
        </span>
        <OverviewStatus dashboard={dashboard} />

      </div>

      {/* ================= HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Welcome back, {sample ? "Administrator" : user.full_name}.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() => navigate("/admin/audit-logs")}
            aria-label="View system activity"
            className="
              flex h-10 w-10 cursor-pointer
              items-center justify-center
              rounded-xl border border-gray-200
              bg-white text-gray-600
              transition-all duration-200
              hover:border-[#EACDBB]
              hover:bg-[#FFF3EB]
              hover:text-[#AD4719]
            "
          >
            <FiBell size={19} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/profile")}
            aria-label="Manage profile"
            className="
              flex h-10 w-10 cursor-pointer
              items-center justify-center
              rounded-full bg-[#AD4719]
              text-sm font-bold text-white
              hover:bg-[#913A15]
            "
          >
            {sample ? "A" : user.full_name.charAt(0).toUpperCase()}
          </button>

        </div>
      </div>

      {/* ================= WELCOME BANNER ================= */}

      <section
        className="
          relative mb-8 overflow-hidden
          rounded-2xl border border-[#F0DFD3]
          bg-gradient-to-r from-[#FFF1E7] to-white
          p-6 sm:p-8
        "
      >
        <div className="relative z-10 max-w-xl">

          <p
            className="
              mb-3 text-[11px] font-semibold
              uppercase tracking-[2px]
              text-[#AD4719]
            "
          >
            CodePulse SRIT ADMIN PORTAL
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#492716]">
            Welcome to CodePulse SRIT!
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-7 text-[#886B5A]">
            Manage academic activities, coding assessments,
            student approvals and performance analytics
            from a single workspace.
          </p>

          <button
            type="button"
            onClick={() => navigate("/admin/reports")}
            className="
              mt-5 flex cursor-pointer items-center
              gap-2 rounded-lg bg-[#AD4719]
              px-4 py-2.5 text-xs font-semibold
              text-white transition-all
              hover:bg-[#913A15]
            "
          >
            View Reports

            <FiArrowUpRight size={15} />
          </button>

        </div>

        <div
          className="
            pointer-events-none absolute
            -right-5 -bottom-10 hidden
            -rotate-12 text-[#AD4719]/10
            lg:block
          "
        >
          <FiCode size={260} strokeWidth={1} />
        </div>
      </section>

      {/* ================= PLATFORM OVERVIEW ================= */}

      <section className="mb-8">

        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#222222]">Platform Overview</h2>
          <p className="mt-1 text-xs text-gray-500">Monitor your platform statistics.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.title}
                onClick={() => navigate(item.path)}
                className="
                  group cursor-pointer rounded-2xl
                  border border-[#EAEAEA]
                  bg-white p-5 text-left
                  transition-all duration-200
                  hover:border-[#EACDBB]
                  hover:shadow-sm
                "
              >

                <div className="flex items-center justify-between">

                  <div
                    className="
                      flex h-11 w-11 items-center
                      justify-center rounded-xl
                      bg-[#FFF3EB] text-[#AD4719]
                    "
                  >
                    <Icon size={21} />
                  </div>

                  <FiArrowUpRight
                    size={18}
                    className="text-gray-400 group-hover:text-[#AD4719]"
                  />

                </div>

                <p className="mt-5 text-sm text-gray-500">
                  {item.title}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-[#222222]">
                  {item.value}
                </h3>

              </button>
            );
          })}

        </div>
      </section>

      {/* ================= ASSESSMENT ACTIVITY ================= */}

      <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-5">

        <section
          className="
            rounded-2xl border border-[#EAEAEA]
            bg-white p-5 xl:col-span-3
          "
        >

          <div className="mb-6 flex items-center justify-between">

            <div>

              <h2 className="text-base font-semibold text-[#222222]">
                Assessment Activity
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Monthly coding assessments
              </p>

            </div>

            <div
              className="
                rounded-lg border border-gray-200
                px-3 py-2 text-xs text-gray-600
              "
            >
              {summary?.year ?? new Date().getFullYear()}
            </div>

          </div>

          {/* Chart Container */}

          <div className="relative h-[240px]">

            <div className="absolute inset-0 flex flex-col justify-between pb-7">

              {[1, 2, 3, 4, 5].map((line) => (
                <div
                  key={line}
                  className="border-t border-dashed border-gray-200"
                />
              ))}

            </div>

            <div className="absolute inset-0 flex items-end justify-between gap-1">

              {months.map((month, index) => (
                <div
                  key={month}
                  className="
                    flex h-full flex-1 flex-col
                    items-center justify-end
                  "
                >

                  {monthly[index + 1] > 0 && <span className="mb-1 text-xs text-gray-600">{monthly[index + 1]}</span>}
                  <div className="mb-3 w-3 rounded-md bg-[#AD4719] sm:w-5"
                    title={month + " · " + (monthly[index + 1] || 0)}
                    style={{ height: monthly[index + 1] ? Math.max(4, 176 * monthly[index + 1] / peak) : 3 }} />

                  <span className="text-[9px] text-gray-500 sm:text-[11px]">
                    {month}
                  </span>

                </div>
              ))}

            </div>

            {summary && !peak && <div className="absolute inset-0 flex items-center justify-center pb-7">

              <p className="rounded-lg bg-white px-4 py-2 text-center text-xs text-gray-400">
                No assessment data available yet.
              </p>

            </div>}

          </div>

        </section>

        {/* ================= QUICK ACTIONS ================= */}

        <section
          className="
            rounded-2xl border border-[#EAEAEA]
            bg-white p-5 xl:col-span-2
          "
        >

          <h2 className="text-base font-semibold text-[#222222]">
            Quick Actions
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Access frequently used modules.
          </p>

          <div className="mt-5 space-y-3">

            {quickActions.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={item.title}
                  onClick={() => navigate(item.path)}
                  className="
                    group flex w-full cursor-pointer
                    items-center gap-3 rounded-xl
                    border border-gray-100
                    bg-white p-3 text-left
                    transition-all duration-200
                    hover:border-[#EACDBB]
                    hover:bg-[#FFF8F3]
                  "
                >

                  <div
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-lg bg-[#FFF3EB]
                      text-[#AD4719]
                    "
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-xs font-semibold text-[#333333]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[11px] leading-4 text-gray-500">
                      {item.description}
                    </p>

                  </div>

                  <FiChevronRight
                    size={16}
                    className="shrink-0 text-gray-400 group-hover:text-[#AD4719]"
                  />

                </button>
              );
            })}

          </div>
        </section>

      </div>

      {/* ================= ANALYTICS & REPORTS ================= */}

      <section className="mb-8">

        <h2 className="text-lg font-semibold text-[#222222]">
          Analytics & Reports
        </h2>

        <p className="mb-4 mt-1 text-xs text-gray-500">
          Monitor coding skills and career readiness.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {analytics.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.title}
                onClick={() => navigate(item.path)}
                className="
                  group cursor-pointer rounded-2xl
                  border border-[#EAEAEA]
                  bg-white p-5 text-left
                  transition-all duration-200
                  hover:border-[#EACDBB]
                  hover:shadow-sm
                "
              >

                <div
                  className="
                    flex h-10 w-10 items-center
                    justify-center rounded-xl
                    bg-[#FFF3EB] text-[#AD4719]
                  "
                >
                  <Icon size={20} />
                </div>

                <h3 className="mt-4 text-sm font-semibold text-[#222222]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  {item.description}
                </p>

                <div
                  className="
                    mt-4 flex items-center gap-2
                    text-xs font-medium text-[#AD4719]
                  "
                >
                  View Details

                  <FiArrowUpRight size={14} />
                </div>

              </button>
            );
          })}

        </div>
      </section>

      {/* ================= RECENT ACTIVITY ================= */}

      <section className="rounded-2xl border border-[#EAEAEA] bg-white">

        <div className="flex items-center justify-between border-b border-gray-100 p-5">

          <div>

            <h2 className="text-base font-semibold text-[#222222]">
              Recent Activity
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Latest administrative activities.
            </p>

          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/audit-logs")}
            className="
              cursor-pointer text-xs font-semibold
              text-[#AD4719] hover:underline
            "
          >
            View All
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left text-sm">

            <thead className="border-b border-gray-100 bg-white text-xs text-gray-500">

              <tr>
                <th className="px-5 py-4 font-medium">
                  Activity
                </th>

                <th className="px-5 py-4 font-medium">
                  User
                </th>

                <th className="px-5 py-4 font-medium">
                  Date
                </th>

                <th className="px-5 py-4 font-medium">
                  Status
                </th>
              </tr>

            </thead>

            <tbody>

              {summary?.activity?.map(entry => (
                <tr key={entry.id} className="border-t border-gray-100">
                  <td className="px-5 py-4 capitalize">{entry.action}</td>
                  <td className="px-5 py-4">{entry.user}</td>
                  <td className="whitespace-nowrap px-5 py-4">{new Date(entry.date).toLocaleString("en-IN")}</td>
                  <td className="px-5 py-4 text-green-700">Recorded</td>
                </tr>
              ))}
              {summary && !summary.activity?.length && <tr>

                <td colSpan={4} className="py-12 text-center">

                  <div className="flex flex-col items-center">

                    <div className="mb-3 rounded-full bg-[#FFF3EB] p-4">

                      <FiCheckCircle
                        size={25}
                        className="text-[#AD4719]"
                      />

                    </div>

                    <p className="text-sm text-gray-500">
                      No recent activity available.
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      System activities will appear here.
                    </p>

                  </div>

                </td>

              </tr>}

            </tbody>

          </table>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="mt-8 border-t border-gray-100 py-5">

        <p className="text-center text-xs text-gray-400">
          © {new Date().getFullYear()} CodePulse SRIT.
          All rights reserved.
        </p>

      </footer>

    </div>
  );
};

export default AdminDashboard;