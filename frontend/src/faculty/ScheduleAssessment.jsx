
import { useState, useEffect } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCalendar,
  FiClock,
  FiClipboard,
  FiUsers,
  FiPlus,
  FiSearch,
  FiEye,
  FiEdit2,
  FiX,
  FiCheckCircle,
  FiXCircle,
  FiChevronRight,
  FiAlertTriangle,
  FiInfo,
  FiCode,
} from "react-icons/fi";

// ================= DUMMY ASSESSMENTS =================

const availableAssessments = [
  {
    id: "ASM006",
    title: "Python Data Structures",
    language: "Python",
    difficulty: "Medium",
    duration: 60,
    totalQuestions: 3,
    totalMarks: 50,
    assignedStudents: 2,
    studentIds: [1, 7],
    department: "CSE",
    year: "1",
    section: "A",
    status: "Ready",
  },
  {
    id: "ASM002",
    title: "Java OOP Coding Assessment",
    language: "Java",
    difficulty: "Medium",
    duration: 90,
    totalQuestions: 4,
    totalMarks: 100,
    assignedStudents: 55,
    studentIds: Array.from(
      { length: 55 },
      (_, index) => index + 101
    ),
    department: "CSE",
    year: "2",
    section: "A",
    status: "Ready",
  },
  {
    id: "ASM001",
    title: "Python Fundamentals Assessment",
    language: "Python",
    difficulty: "Easy",
    duration: 60,
    totalQuestions: 5,
    totalMarks: 100,
    assignedStudents: 60,
    studentIds: [
      1,
      7,
      ...Array.from(
        { length: 58 },
        (_, index) => index + 201
      ),
    ],
    department: "CSE",
    year: "1",
    section: "A",
    status: "Ready",
  },
];

// ================= DUMMY SCHEDULES =================

const initialSchedules = [
  {
    id: "SCH001",
    assessmentId: "ASM002",
    date: "2026-12-03",
    startTime: "11:00",
    instructions: "Students must complete the assessment within the allotted duration.",
    cancelled: false,
    createdAt: "01/12/2026",
  },
  {
    id: "SCH002",
    assessmentId: "ASM001",
    date: "2026-11-25",
    startTime: "10:00",
    instructions: "Read all coding questions carefully before submitting.",
    cancelled: false,
    createdAt: "20/11/2026",
  },
];

// ================= INITIAL FORM =================

const initialForm = {
  assessmentId: "",
  date: "",
  startTime: "",
  instructions: "",
};

// ================= HELPER FUNCTIONS =================

const getAssessment = (assessmentId) =>
  availableAssessments.find(
    (item) => item.id === assessmentId
  );

const getLocalDate = () => {

  const date = new Date();

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getStartDateTime = (date, startTime) => {

  if (!date || !startTime) {
    return null;
  }

  const value = new Date(
    `${date}T${startTime}:00`
  );

  return Number.isNaN(value.getTime())
    ? null
    : value;
};

const getEndDateTime = (
  date,
  startTime,
  duration
) => {

  const start = getStartDateTime(
    date,
    startTime
  );

  if (!start) return null;

  return new Date(
    start.getTime() + duration * 60000
  );
};

const formatDate = (date) => {

  if (!date) return "Not Scheduled";

  return new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (dateTime) => {

  if (!dateTime) return "--";

  return dateTime.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );
};

const formatDateTime = (dateTime) => {

  if (!dateTime) return "--";

  return dateTime.toLocaleString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );
};

const getScheduleStatus = (
  schedule,
  currentTime
) => {

  if (schedule.cancelled) {
    return "Cancelled";
  }

  const assessment = getAssessment(
    schedule.assessmentId
  );

  if (!assessment) {
    return "Unknown";
  }

  const start = getStartDateTime(
    schedule.date,
    schedule.startTime
  );

  const end = getEndDateTime(
    schedule.date,
    schedule.startTime,
    assessment.duration
  );

  if (!start || !end) {
    return "Unknown";
  }

  if (currentTime < start) {
    return "Upcoming";
  }

  if (currentTime >= end) {
    return "Completed";
  }

  return "Ongoing";
};

// ================= MAIN COMPONENT =================

const ScheduleAssessment = () => {

  // ================= STATES =================

  const [schedules, setSchedules] =
    useState(initialSchedules);

  const [currentTime, setCurrentTime] =
    useState(new Date());

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [languageFilter, setLanguageFilter] =
    useState("All");

  const [showFormModal, setShowFormModal] =
    useState(false);

  const [editingId, setEditingId] =
    useState(null);

  const [formData, setFormData] =
    useState(initialForm);

  const [selectedSchedule, setSelectedSchedule] =
    useState(null);

  const [cancelSchedule, setCancelSchedule] =
    useState(null);

  // ================= AUTOMATIC STATUS UPDATE =================

  useEffect(() => {

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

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
    disabled:cursor-not-allowed
    disabled:opacity-40
  `;

  const modalOverlay = `
    fixed inset-0 z-[9999] flex items-center
    justify-center bg-black/20
    backdrop-blur-[2px] p-4
  `;

  // ================= PREPARE SCHEDULE DATA =================

  const scheduleRows = schedules
    .map((item) => ({
      ...item,
      assessment: getAssessment(
        item.assessmentId
      ),
      status: getScheduleStatus(
        item,
        currentTime
      ),
    }))
    .filter((item) => item.assessment);

  const selectedAssessment =
    getAssessment(formData.assessmentId);

  const calculatedEndTime =
    selectedAssessment
      ? getEndDateTime(
          formData.date,
          formData.startTime,
          selectedAssessment.duration
        )
      : null;

  // ================= STATISTICS =================

  const stats = [
    {
      title: "Total Schedules",
      value: schedules.length,
      icon: FiCalendar,
      color: "text-[#AD4719]",
      background: "bg-[#FFF3EB]",
    },
    {
      title: "Upcoming",
      value: scheduleRows.filter(
        (item) => item.status === "Upcoming"
      ).length,
      icon: FiClock,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Ongoing",
      value: scheduleRows.filter(
        (item) => item.status === "Ongoing"
      ).length,
      icon: FiClipboard,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Completed",
      value: scheduleRows.filter(
        (item) => item.status === "Completed"
      ).length,
      icon: FiCheckCircle,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Cancelled",
      value: scheduleRows.filter(
        (item) => item.status === "Cancelled"
      ).length,
      icon: FiXCircle,
      color: "text-red-500",
      background: "bg-red-50",
    },
  ];

  // ================= STATUS STYLES =================

  const getStatusStyle = (status) => {

    switch (status) {

      case "Upcoming":
        return "bg-blue-50 text-blue-700";

      case "Ongoing":
        return "bg-amber-50 text-amber-700";

      case "Completed":
        return "bg-green-50 text-green-700";

      case "Cancelled":
        return "bg-red-50 text-red-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // ================= SCHEDULABLE ASSESSMENTS =================

  const schedulableAssessments =
    availableAssessments.filter(
      (assessment) =>
        assessment.status === "Ready" &&
        assessment.assignedStudents > 0 &&
        !schedules.some(
          (schedule) =>
            schedule.assessmentId === assessment.id &&
            schedule.id !== editingId &&
            !schedule.cancelled
        )
    );

  // ================= OPEN SCHEDULE MODAL =================

  const openScheduleModal = (
    assessmentId = ""
  ) => {

    setEditingId(null);

    setFormData({
      ...initialForm,
      assessmentId,
      date: getLocalDate(),
    });

    setShowFormModal(true);
  };

  // ================= OPEN RESCHEDULE MODAL =================

  const handleReschedule = (schedule) => {

    if (
      getScheduleStatus(
        schedule,
        new Date()
      ) !== "Upcoming"
    ) {

      toast.warning(
        "Only upcoming assessments can be rescheduled."
      );

      return;
    }

    setEditingId(schedule.id);

    setFormData({
      assessmentId: schedule.assessmentId,
      date: schedule.date,
      startTime: schedule.startTime,
      instructions: schedule.instructions,
    });

    setShowFormModal(true);
  };

  // ================= CLOSE FORM MODAL =================

  const closeFormModal = () => {

    setShowFormModal(false);

    setEditingId(null);

    setFormData(initialForm);
  };

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= CHECK SCHEDULE CONFLICT =================

  const findScheduleConflict = (
    assessment,
    newStart,
    newEnd
  ) => {

    return schedules.find((schedule) => {

      if (
        schedule.id === editingId ||
        schedule.cancelled
      ) {
        return false;
      }

      const existingAssessment =
        getAssessment(
          schedule.assessmentId
        );

      if (!existingAssessment) {
        return false;
      }

      const existingStart =
        getStartDateTime(
          schedule.date,
          schedule.startTime
        );

      const existingEnd =
        getEndDateTime(
          schedule.date,
          schedule.startTime,
          existingAssessment.duration
        );

      if (!existingStart || !existingEnd) {
        return false;
      }

      const timeOverlap =
        newStart < existingEnd &&
        newEnd > existingStart;

      const sharedStudents =
        assessment.studentIds.some(
          (id) =>
            existingAssessment.studentIds.includes(id)
        );

      return timeOverlap && sharedStudents;
    });
  };

  // ================= SAVE SCHEDULE =================

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !selectedAssessment ||
      !formData.date ||
      !formData.startTime
    ) {

      toast.error(
        "Please select an assessment, date and start time."
      );

      return;
    }

    if (
      selectedAssessment.assignedStudents <= 0
    ) {

      toast.warning(
        "Assign students before scheduling this assessment."
      );

      return;
    }

    if (editingId) {

      const existingSchedule =
        schedules.find(
          (item) => item.id === editingId
        );

      if (
        !existingSchedule ||
        getScheduleStatus(
          existingSchedule,
          new Date()
        ) !== "Upcoming"
      ) {

        toast.error(
          "This assessment can no longer be rescheduled."
        );

        return;
      }
    }

    const start = getStartDateTime(
      formData.date,
      formData.startTime
    );

    const end = getEndDateTime(
      formData.date,
      formData.startTime,
      selectedAssessment.duration
    );

    if (!start || !end) {

      toast.error(
        "Please enter a valid date and time."
      );

      return;
    }

    if (start <= new Date()) {

      toast.error(
        "Assessment start time must be in the future."
      );

      return;
    }

    const alreadyScheduled =
      schedules.some(
        (schedule) =>
          schedule.assessmentId ===
            formData.assessmentId &&
          schedule.id !== editingId &&
          !schedule.cancelled
      );

    if (alreadyScheduled) {

      toast.warning(
        "This assessment has already been scheduled."
      );

      return;
    }

    const conflict = findScheduleConflict(
      selectedAssessment,
      start,
      end
    );

    if (conflict) {

      const conflictingAssessment =
        getAssessment(
          conflict.assessmentId
        );

      toast.error(
        `Schedule conflicts with ${conflictingAssessment.title} for shared students.`
      );

      return;
    }

    const scheduleData = {
      assessmentId: formData.assessmentId,
      date: formData.date,
      startTime: formData.startTime,
      instructions: formData.instructions.trim(),
      cancelled: false,
    };

    if (editingId) {

      setSchedules((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...scheduleData,
              }
            : item
        )
      );

      toast.success(
        "Assessment rescheduled successfully."
      );

    } else {

      setSchedules((prev) => {

        const nextId =
          Math.max(
            2,
            ...prev.map(
              (item) =>
                Number(
                  item.id.replace("SCH", "")
                ) || 0
            )
          ) + 1;

        return [
          ...prev,
          {
            id: `SCH${String(nextId).padStart(3, "0")}`,
            ...scheduleData,
            createdAt:
              new Date().toLocaleDateString("en-GB"),
          },
        ];
      });

      toast.success(
        "Assessment scheduled successfully."
      );
    }

    closeFormModal();
  };

  // ================= CANCEL SCHEDULE =================

  const confirmCancelSchedule = () => {

    if (!cancelSchedule) return;

    const existingSchedule =
      schedules.find(
        (item) =>
          item.id === cancelSchedule.id
      );

    if (
      !existingSchedule ||
      getScheduleStatus(
        existingSchedule,
        new Date()
      ) !== "Upcoming"
    ) {

      toast.warning(
        "Only upcoming assessments can be cancelled."
      );

      setCancelSchedule(null);

      return;
    }

    setSchedules((prev) =>
      prev.map((item) =>
        item.id === cancelSchedule.id
          ? {
              ...item,
              cancelled: true,
            }
          : item
      )
    );

    toast.success(
      "Assessment schedule cancelled successfully."
    );

    setCancelSchedule(null);
  };

  // ================= FILTER SCHEDULES =================

  const filteredSchedules =
    scheduleRows.filter((item) => {

      const searchValue =
        search.trim().toLowerCase();

      const matchesSearch =
        item.assessment.title
          .toLowerCase()
          .includes(searchValue) ||
        item.assessmentId
          .toLowerCase()
          .includes(searchValue) ||
        item.id
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

      const matchesLanguage =
        languageFilter === "All" ||
        item.assessment.language === languageFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesLanguage
      );
    });

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {

    setSearch("");

    setStatusFilter("All");

    setLanguageFilter("All");
  };

  // ================= UNSCHEDULED ASSESSMENTS =================

  const unscheduledAssessments =
    availableAssessments.filter(
      (assessment) =>
        assessment.status === "Ready" &&
        assessment.assignedStudents > 0 &&
        !schedules.some(
          (schedule) =>
            schedule.assessmentId === assessment.id &&
            !schedule.cancelled
        )
    );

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
          Schedule Assessment
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-[#222222]">
            Schedule Assessment
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Configure assessment dates, timings and student schedules.
          </p>

        </div>

        <button
          type="button"
          onClick={() => openScheduleModal()}
          className={primaryButton}
        >

          <FiPlus size={18} />

          Schedule Assessment

        </button>

      </div>

      {/* ================= STATISTICS ================= */}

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
                    ${item.color} ${item.background}
                  `}
                >
                  <Icon size={21} />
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

        <div className="flex-1">

          <h3 className="text-sm font-semibold text-[#AD4719]">
            Assessment Scheduling Guidelines
          </h3>

          <p className="mt-1 text-xs leading-6 text-gray-600">
            Only assessments with assigned students can be
            scheduled. End time is calculated automatically
            using the assessment duration. Upcoming assessments
            can be rescheduled or cancelled.
          </p>

          <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#AD4719]">

            <FiClock size={14} />

            Current Local Time: {formatDateTime(currentTime)}

          </p>

        </div>

      </div>

      {/* ================= UNSCHEDULED ASSESSMENTS ================= */}

      <section className="mb-7 rounded-xl border border-gray-200 bg-white p-5">

        <div className="flex items-center justify-between gap-3">

          <div>

            <h2 className="text-lg font-semibold text-gray-800">
              Ready to Schedule
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Assessments with assigned students awaiting scheduling.
            </p>

          </div>

          <span
            className="
              rounded-lg bg-[#FFF3EB] px-3 py-2
              text-xs font-semibold text-[#AD4719]
            "
          >
            {unscheduledAssessments.length} Available
          </span>

        </div>

        {unscheduledAssessments.length > 0 ? (

          <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">

            {unscheduledAssessments.map((assessment) => (

              <div
                key={assessment.id}
                className="
                  rounded-xl border border-gray-200
                  p-5 transition-all hover:border-[#EACDBB]
                "
              >

                <div className="flex items-start gap-3">

                  <div
                    className="
                      flex h-12 w-12 shrink-0 items-center
                      justify-center rounded-xl
                      bg-[#FFF3EB] text-[#AD4719]
                    "
                  >
                    <FiClipboard size={22} />
                  </div>

                  <div className="flex-1">

                    <h3 className="text-sm font-semibold text-gray-800">
                      {assessment.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {assessment.id} · {assessment.language}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">

                      {assessment.department} · Year{" "}
                      {assessment.year} · Section{" "}
                      {assessment.section}

                    </p>

                  </div>

                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-xs text-gray-500">

                  <span className="flex items-center gap-1.5">

                    <FiUsers size={15} />

                    {assessment.assignedStudents} Students

                  </span>

                  <span className="flex items-center gap-1.5">

                    <FiClock size={15} />

                    {assessment.duration} Minutes

                  </span>

                  <span className="flex items-center gap-1.5">

                    <FiCode size={15} />

                    {assessment.totalQuestions} Questions

                  </span>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    openScheduleModal(assessment.id)
                  }
                  className="
                    mt-5 flex cursor-pointer items-center
                    gap-2 text-xs font-semibold
                    text-[#AD4719] hover:underline
                  "
                >

                  <FiCalendar size={15} />

                  Schedule Now

                </button>

              </div>

            ))}

          </div>

        ) : (

          <div className="mt-5 rounded-lg border border-dashed border-gray-200 bg-gray-50 py-10 text-center">

            <FiCheckCircle
              size={28}
              className="mx-auto mb-3 text-green-600"
            />

            <p className="text-sm font-medium text-gray-600">
              No assessments are waiting to be scheduled.
            </p>

          </div>

        )}

      </section>

      {/* ================= SCHEDULE TABLE ================= */}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="border-b border-gray-100 p-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Assessment Schedules
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Manage existing assessment schedules.
          </p>

          {/* ================= FILTERS ================= */}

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
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search assessment schedules..."
                aria-label="Search assessment schedules"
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
                cursor-pointer rounded-lg
                border border-gray-200 bg-white
                px-4 py-3 text-sm text-gray-600
                outline-none focus:border-[#AD4719]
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
                cursor-pointer rounded-lg
                border border-gray-200 bg-white
                px-4 py-3 text-sm text-gray-600
                outline-none focus:border-[#AD4719]
              "
            >

              <option value="All">All Status</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>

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

        <div className="overflow-x-auto codedex-sidebar-scroll">

          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="border-b border-gray-200 bg-white">

              <tr className="text-xs text-gray-500">

                {[
                  "S.No",
                  "Assessment",
                  "Date",
                  "Start Time",
                  "End Time",
                  "Students",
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

              {filteredSchedules.length > 0 ? (

                filteredSchedules.map((item, index) => {

                  const start = getStartDateTime(
                    item.date,
                    item.startTime
                  );

                  const end = getEndDateTime(
                    item.date,
                    item.startTime,
                    item.assessment.duration
                  );

                  return (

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
                          {item.assessment.title}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {item.assessmentId} ·{" "}
                          {item.assessment.language}
                        </p>

                      </td>

                      <td className="px-5 py-4 text-xs text-gray-600">
                        {formatDate(item.date)}
                      </td>

                      <td className="px-5 py-4 text-xs text-gray-600">
                        {formatTime(start)}
                      </td>

                      <td className="px-5 py-4 text-xs text-gray-600">

                        {formatTime(end)}

                        {start &&
                          end &&
                          start.toDateString() !==
                            end.toDateString() && (

                            <p className="mt-1 text-[10px] text-gray-400">
                              Next day
                            </p>

                          )}

                      </td>

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-2 text-gray-600">

                          <FiUsers size={15} />

                          {item.assessment.assignedStudents}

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

                          {/* View */}

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedSchedule(item)
                            }
                            title="View Schedule"
                            aria-label={`View ${item.assessment.title}`}
                            className={`
                              ${actionButton}
                              text-blue-600 hover:bg-blue-50
                              hover:border-blue-200
                            `}
                          >
                            <FiEye size={16} />
                          </button>

                          {/* Reschedule */}

                          <button
                            type="button"
                            disabled={item.status !== "Upcoming"}
                            onClick={() =>
                              handleReschedule(item)
                            }
                            title="Reschedule Assessment"
                            aria-label={`Reschedule ${item.assessment.title}`}
                            className={`
                              ${actionButton}
                              text-[#AD4719]
                              hover:bg-[#FFF3EB]
                              hover:border-[#EACDBB]
                            `}
                          >
                            <FiEdit2 size={15} />
                          </button>

                          {/* Cancel */}

                          <button
                            type="button"
                            disabled={item.status !== "Upcoming"}
                            onClick={() =>
                              setCancelSchedule(item)
                            }
                            title="Cancel Schedule"
                            aria-label={`Cancel ${item.assessment.title}`}
                            className={`
                              ${actionButton}
                              text-red-500 hover:bg-red-50
                              hover:border-red-200
                            `}
                          >
                            <FiXCircle size={16} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  );

                })

              ) : (

                <tr>

                  <td
                    colSpan={8}
                    className="px-5 py-16 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <div
                        className="
                          mb-4 flex h-16 w-16 items-center
                          justify-center rounded-2xl
                          bg-[#FFF3EB] text-[#AD4719]
                        "
                      >
                        <FiCalendar size={30} />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No Schedules Found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Schedule an assessment or change your filters.
                      </p>

                      <button
                        type="button"
                        onClick={
                          schedules.length === 0
                            ? () => openScheduleModal()
                            : clearFilters
                        }
                        className="
                          mt-4 cursor-pointer text-sm
                          font-semibold text-[#AD4719]
                          hover:underline
                        "
                      >

                        {schedules.length === 0
                          ? "Schedule Assessment"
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

            Showing {filteredSchedules.length} of{" "}
            {schedules.length} assessment schedules

          </p>

        </div>

      </section>

      {/* ================= SCHEDULE / RESCHEDULE MODAL ================= */}

      {showFormModal && (

        <div
          className={modalOverlay}
          onClick={closeFormModal}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="schedule-form-title"
            className="
              w-full max-w-[750px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* ================= MODAL HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="schedule-form-title"
                  className="text-xl font-bold text-gray-800"
                >

                  {editingId
                    ? "Reschedule Assessment"
                    : "Schedule New Assessment"}

                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Configure assessment date and start time.
                </p>

              </div>

              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Close schedule form"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>

            </div>

            {/* ================= FORM ================= */}

            <form
              noValidate
              onSubmit={handleSubmit}
              className="space-y-6 p-6"
            >

              {/* ================= SELECT ASSESSMENT ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  1. Select Assessment
                </h3>

                <label
                  htmlFor="assessmentId"
                  className={labelStyle}
                >

                  Assessment
                  <span className="ml-1 text-red-500">*</span>

                </label>

                <select
                  id="assessmentId"
                  name="assessmentId"
                  value={formData.assessmentId}
                  onChange={handleChange}
                  disabled={Boolean(editingId)}
                  className={`
                    ${inputStyle} cursor-pointer
                    disabled:cursor-not-allowed
                    disabled:bg-gray-50
                  `}
                >

                  <option value="">
                    Select Assessment
                  </option>

                  {schedulableAssessments.map((assessment) => (

                    <option
                      key={assessment.id}
                      value={assessment.id}
                    >

                      {assessment.title} - {assessment.language}

                    </option>

                  ))}

                </select>

                {schedulableAssessments.length === 0 && (

                  <p className="mt-2 text-xs text-amber-600">
                    No assessments are currently available for scheduling.
                  </p>

                )}

                {/* ================= ASSESSMENT INFORMATION ================= */}

                {selectedAssessment && (

                  <div
                    className="
                      mt-5 rounded-xl border border-[#EACDBB]
                      bg-[#FFF8F3] p-5
                    "
                  >

                    <h3 className="mb-4 text-sm font-semibold text-[#AD4719]">
                      Assessment Information
                    </h3>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                      {[
                        {
                          label: "Language",
                          value: selectedAssessment.language,
                        },
                        {
                          label: "Difficulty",
                          value: selectedAssessment.difficulty,
                        },
                        {
                          label: "Duration",
                          value: `${selectedAssessment.duration} Min`,
                        },
                        {
                          label: "Total Questions",
                          value: selectedAssessment.totalQuestions,
                        },
                        {
                          label: "Total Marks",
                          value: selectedAssessment.totalMarks,
                        },
                        {
                          label: "Assigned Students",
                          value: selectedAssessment.assignedStudents,
                        },
                      ].map((item) => (

                        <div
                          key={item.label}
                          className="
                            rounded-lg border border-[#F1DFD3]
                            bg-white p-3
                          "
                        >

                          <p className="text-xs text-gray-500">
                            {item.label}
                          </p>

                          <p className="mt-2 text-sm font-semibold text-[#AD4719]">
                            {item.value}
                          </p>

                        </div>

                      ))}

                    </div>

                  </div>

                )}

              </section>

              {/* ================= DATE AND TIME ================= */}

              <section className="border-t border-gray-100 pt-6">

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  2. Configure Date and Time
                </h3>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="scheduleDate"
                      className={labelStyle}
                    >

                      Assessment Date
                      <span className="ml-1 text-red-500">*</span>

                    </label>

                    <input
                      id="scheduleDate"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={getLocalDate()}
                      className={inputStyle}
                      required
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="scheduleStartTime"
                      className={labelStyle}
                    >

                      Start Time
                      <span className="ml-1 text-red-500">*</span>

                    </label>

                    <input
                      id="scheduleStartTime"
                      type="time"
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleChange}
                      className={inputStyle}
                      required
                    />

                  </div>

                  <div>

                    <label className={labelStyle}>
                      Assessment Duration
                    </label>

                    <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">

                      {selectedAssessment
                        ? `${selectedAssessment.duration} Minutes`
                        : "Select Assessment"}

                    </div>

                  </div>

                  <div>

                    <label className={labelStyle}>
                      Calculated End Time
                    </label>

                    <div
                      className="
                        rounded-lg border border-[#EACDBB]
                        bg-[#FFF8F3] px-4 py-3
                        text-sm font-semibold text-[#AD4719]
                      "
                    >

                      {calculatedEndTime
                        ? formatDateTime(calculatedEndTime)
                        : "Automatically Calculated"}

                    </div>

                  </div>

                </div>

                <p className="mt-3 text-xs text-gray-500">
                  End time is automatically calculated from the start
                  time and assessment duration. All times use your
                  browser's local time zone.
                </p>

              </section>

              {/* ================= ADDITIONAL INSTRUCTIONS ================= */}

              <section className="border-t border-gray-100 pt-6">

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  3. Additional Instructions
                </h3>

                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  placeholder="Enter scheduling instructions for students (optional)..."
                  aria-label="Additional scheduling instructions"
                  rows={4}
                  className={`${inputStyle} resize-none`}
                />

              </section>

              {/* ================= SCHEDULE SUMMARY ================= */}

              {selectedAssessment &&
                formData.date &&
                formData.startTime &&
                calculatedEndTime && (

                  <section
                    className="
                      rounded-xl border border-[#EACDBB]
                      bg-[#FFF8F3] p-5
                    "
                  >

                    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#AD4719]">

                      <FiCalendar size={17} />

                      Schedule Summary

                    </h3>

                    <div className="space-y-3 text-sm">

                      <div className="flex flex-wrap justify-between gap-2">

                        <span className="text-gray-500">
                          Assessment
                        </span>

                        <span className="font-semibold text-gray-800">
                          {selectedAssessment.title}
                        </span>

                      </div>

                      <div className="flex flex-wrap justify-between gap-2">

                        <span className="text-gray-500">
                          Starts At
                        </span>

                        <span className="font-semibold text-gray-800">

                          {formatDateTime(
                            getStartDateTime(
                              formData.date,
                              formData.startTime
                            )
                          )}

                        </span>

                      </div>

                      <div className="flex flex-wrap justify-between gap-2">

                        <span className="text-gray-500">
                          Ends At
                        </span>

                        <span className="font-semibold text-gray-800">
                          {formatDateTime(calculatedEndTime)}
                        </span>

                      </div>

                      <div className="flex flex-wrap justify-between gap-2">

                        <span className="text-gray-500">
                          Assigned Students
                        </span>

                        <span className="font-semibold text-gray-800">
                          {selectedAssessment.assignedStudents}
                        </span>

                      </div>

                    </div>

                  </section>

                )}

              {/* ================= FORM FOOTER ================= */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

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

                  <FiCalendar size={17} />

                  {editingId
                    ? "Save New Schedule"
                    : "Confirm Schedule"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= VIEW SCHEDULE MODAL ================= */}

      {selectedSchedule && (

        <div
          className={modalOverlay}
          onClick={() => setSelectedSchedule(null)}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="schedule-details-title"
            className="
              w-full max-w-[750px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            {/* ================= HEADER ================= */}

            <div className="flex items-center justify-between border-b border-gray-100 p-6">

              <div>

                <h2
                  id="schedule-details-title"
                  className="text-xl font-bold text-gray-800"
                >
                  Assessment Schedule Details
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {selectedSchedule.id}
                </p>

              </div>

              <button
                type="button"
                onClick={() => setSelectedSchedule(null)}
                aria-label="Close schedule details"
                className="
                  cursor-pointer rounded-lg p-2
                  text-gray-400 hover:bg-gray-50
                  hover:text-gray-800
                "
              >
                <FiX size={23} />
              </button>

            </div>

            {/* ================= BODY ================= */}

            <div className="space-y-6 p-6">

              <div
                className="
                  rounded-xl border border-[#EACDBB]
                  bg-[#FFF8F3] p-5
                "
              >

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <h3 className="text-xl font-bold text-gray-800">
                    {selectedSchedule.assessment.title}
                  </h3>

                  <span
                    className={`
                      rounded-full px-3 py-1.5
                      text-xs font-semibold
                      ${getStatusStyle(
                        getScheduleStatus(
                          selectedSchedule,
                          currentTime
                        )
                      )}
                    `}
                  >

                    {getScheduleStatus(
                      selectedSchedule,
                      currentTime
                    )}

                  </span>

                </div>

                <p className="mt-2 text-sm text-gray-500">

                  {selectedSchedule.assessmentId} ·{" "}
                  {selectedSchedule.assessment.language}

                </p>

              </div>

              {/* ================= TIMING DETAILS ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Assessment Timing
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {[
                    {
                      label: "Assessment Date",
                      value: formatDate(selectedSchedule.date),
                    },
                    {
                      label: "Duration",
                      value: `${selectedSchedule.assessment.duration} Minutes`,
                    },
                    {
                      label: "Start Date & Time",
                      value: formatDateTime(
                        getStartDateTime(
                          selectedSchedule.date,
                          selectedSchedule.startTime
                        )
                      ),
                    },
                    {
                      label: "End Date & Time",
                      value: formatDateTime(
                        getEndDateTime(
                          selectedSchedule.date,
                          selectedSchedule.startTime,
                          selectedSchedule.assessment.duration
                        )
                      ),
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

              {/* ================= ACADEMIC DETAILS ================= */}

              <section>

                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Student and Assessment Information
                </h3>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

                  {[
                    {
                      label: "Department",
                      value: selectedSchedule.assessment.department,
                    },
                    {
                      label: "Year & Section",
                      value: `Year ${selectedSchedule.assessment.year} - ${selectedSchedule.assessment.section}`,
                    },
                    {
                      label: "Assigned Students",
                      value: selectedSchedule.assessment.assignedStudents,
                    },
                    {
                      label: "Total Questions",
                      value: selectedSchedule.assessment.totalQuestions,
                    },
                    {
                      label: "Total Marks",
                      value: selectedSchedule.assessment.totalMarks,
                    },
                    {
                      label: "Scheduled On",
                      value: selectedSchedule.createdAt,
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

              {/* ================= INSTRUCTIONS ================= */}

              <section>

                <h3 className="mb-3 text-sm font-semibold text-gray-800">
                  Scheduling Instructions
                </h3>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">

                  <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">

                    {selectedSchedule.instructions ||
                      "No additional instructions provided."}

                  </p>

                </div>

              </section>

              {/* ================= FOOTER ================= */}

              <div className="flex justify-end border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => setSelectedSchedule(null)}
                  className={secondaryButton}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= CANCEL CONFIRMATION MODAL ================= */}

      {cancelSchedule && (

        <div
          className={modalOverlay}
          onClick={() => setCancelSchedule(null)}
        >

          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-schedule-title"
            className="
              w-full max-w-[450px] max-h-[90vh]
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
              id="cancel-schedule-title"
              className="text-xl font-bold text-gray-800"
            >
              Cancel Assessment Schedule
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">

              Are you sure you want to cancel the schedule for{" "}

              <strong className="text-gray-800">
                {cancelSchedule.assessment.title}
              </strong>

              ?

            </p>

            <p className="mt-3 text-xs leading-5 text-gray-500">

              The assessment and assigned students will remain
              unchanged. You can create a new schedule later.

            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-3">

              <button
                type="button"
                onClick={() => setCancelSchedule(null)}
                className={secondaryButton}
              >
                Go Back
              </button>

              <button
                type="button"
                onClick={confirmCancelSchedule}
                className="
                  cursor-pointer rounded-lg bg-red-600
                  px-5 py-2.5 text-sm font-semibold
                  text-white transition-all hover:bg-red-700
                "
              >
                Confirm Cancellation
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
};

export default ScheduleAssessment;
