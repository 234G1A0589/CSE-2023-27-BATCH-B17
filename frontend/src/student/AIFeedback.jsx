
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCode, FiTarget, FiActivity, FiCheckCircle,
  FiAlertTriangle, FiSearch, FiEye, FiX,
  FiChevronRight, FiCopy, FiBookOpen,
  FiArrowRight, FiMessageSquare, FiClock,
  FiTrendingUp, FiInfo,
} from "react-icons/fi";

// ================= DUMMY AI FEEDBACK =================

const feedbackRecords = [
  {
    id: "FB001",
    assessmentId: "ASM017",
    assessment: "Coding Practice Assessment",
    question: "Array Sum",
    language: "Python",
    topic: "Arrays and Strings",
    date: "28/11/2026",
    status: "Accepted",
    marks: 20,
    totalMarks: 20,
    quality: 92,
    correctness: 100,
    readability: 90,
    efficiency: 95,
    bestPractices: 83,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) auxiliary",
    summary: "The solution correctly calculates the sum of array elements using an efficient approach.",
    originalCode: `n = int(input())
arr = list(map(int, input().split()))
print(sum(arr))`,
    correctedCode: `n = int(input())
arr = list(map(int, input().split()))

print(sum(arr))`,
    strengths: [
      "Correct implementation.",
      "Efficient use of the built-in sum function.",
      "Simple and readable solution.",
    ],
    errors: [],
    recommendations: [
      "Practice large array inputs.",
      "Understand iterative and built-in summation approaches.",
      "Continue solving intermediate array problems.",
    ],
  },
  {
    id: "FB002",
    assessmentId: "ASM017",
    assessment: "Coding Practice Assessment",
    question: "Linear Search",
    language: "Python",
    topic: "Searching and Sorting",
    date: "28/11/2026",
    status: "Wrong Answer",
    marks: 15,
    totalMarks: 20,
    quality: 68,
    correctness: 75,
    readability: 80,
    efficiency: 75,
    bestPractices: 42,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) auxiliary",
    summary: "The searching logic works for existing targets but returns an incorrect value when the target is absent.",
    originalCode: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return 0

n = int(input())
arr = list(map(int, input().split()))
target = int(input())

print(linear_search(arr, target))`,
    correctedCode: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

n = int(input())
arr = list(map(int, input().split()))
target = int(input())

print(linear_search(arr, target))`,
    strengths: [
      "Correct array traversal.",
      "Correct comparison of target values.",
      "Returns the first occurrence of an existing target.",
    ],
    errors: [
      {
        type: "Logical Error",
        severity: "High",
        line: 5,
        description: "The function returns 0 when the target is missing.",
        solution: "Return -1 instead of 0.",
      },
    ],
    recommendations: [
      "Practice missing-target test cases.",
      "Understand return statements.",
      "Test first and last element conditions.",
      "Practice linear search problems.",
    ],
  },
  {
    id: "FB003",
    assessmentId: "ASM017",
    assessment: "Coding Practice Assessment",
    question: "Binary Search",
    language: "Python",
    topic: "Searching and Sorting",
    date: "28/11/2026",
    status: "Wrong Answer",
    marks: 10,
    totalMarks: 20,
    quality: 55,
    correctness: 50,
    readability: 75,
    efficiency: 60,
    bestPractices: 35,
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1) auxiliary",
    summary: "The solution uses binary search but incorrectly updates the search boundaries.",
    originalCode: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = (low + high) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            high = mid - 1
        else:
            low = mid + 1

    return -1

n = int(input())
arr = list(map(int, input().split()))
target = int(input())
print(binary_search(arr, target))`,
    correctedCode: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = (low + high) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1

n = int(input())
arr = list(map(int, input().split()))
target = int(input())
print(binary_search(arr, target))`,
    strengths: [
      "Correct midpoint calculation.",
      "Correct loop termination condition.",
      "Uses an iterative search approach.",
    ],
    errors: [
      {
        type: "Logical Error",
        severity: "High",
        line: 11,
        description: "Incorrect boundary update when the middle element is smaller than the target.",
        solution: "Update low = mid + 1.",
      },
      {
        type: "Boundary Error",
        severity: "High",
        line: 13,
        description: "Incorrect boundary update when the middle element is larger than the target.",
        solution: "Update high = mid - 1.",
      },
    ],
    recommendations: [
      "Perform binary search dry runs.",
      "Understand sorted array requirements.",
      "Practice updating low and high pointers.",
      "Solve binary search boundary problems.",
    ],
  },
  {
    id: "FB004",
    assessmentId: "ASM017",
    assessment: "Coding Practice Assessment",
    question: "Reverse a String",
    language: "Python",
    topic: "Arrays and Strings",
    date: "28/11/2026",
    status: "Accepted",
    marks: 20,
    totalMarks: 20,
    quality: 95,
    correctness: 100,
    readability: 95,
    efficiency: 95,
    bestPractices: 90,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    summary: "The string reversal solution is correct, concise and readable.",
    originalCode: `text = input()
print(text[::-1])`,
    correctedCode: `text = input()
reversed_text = text[::-1]
print(reversed_text)`,
    strengths: [
      "Correct string slicing.",
      "Concise implementation.",
      "Handles single-character strings.",
    ],
    errors: [],
    recommendations: [
      "Practice palindrome detection.",
      "Explore string manipulation techniques.",
      "Solve more advanced string problems.",
    ],
  },
  {
    id: "FB005",
    assessmentId: "ASM017",
    assessment: "Coding Practice Assessment",
    question: "Maximum Element",
    language: "Python",
    topic: "Arrays and Strings",
    date: "28/11/2026",
    status: "Wrong Answer",
    marks: 15,
    totalMarks: 20,
    quality: 80,
    correctness: 75,
    readability: 90,
    efficiency: 90,
    bestPractices: 65,
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) auxiliary",
    summary: "The solution works for positive integers but fails for arrays containing only negative values.",
    originalCode: `n = int(input())
arr = list(map(int, input().split()))

maximum = 0

for num in arr:
    if num > maximum:
        maximum = num

print(maximum)`,
    correctedCode: `n = int(input())
arr = list(map(int, input().split()))

maximum = arr[0]

for num in arr:
    if num > maximum:
        maximum = num

print(maximum)`,
    strengths: [
      "Efficient array traversal.",
      "Correct comparison operation.",
    ],
    errors: [
      {
        type: "Edge Case Error",
        severity: "Moderate",
        line: 4,
        description: "Initializing maximum to zero fails for all-negative arrays.",
        solution: "Initialize maximum using the first array element, assuming the array is non-empty.",
      },
    ],
    recommendations: [
      "Practice negative-number inputs.",
      "Understand variable initialization.",
      "Test solutions with different input distributions.",
    ],
  },
];

// ================= COMMON STYLES =================

const panel =
  "rounded-xl border border-gray-200 bg-white p-5";

const inputStyle =
  "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719] focus:ring-2 focus:ring-[#AD4719]/10";

const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-5 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";

const secondaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

// ================= HELPER COMPONENTS =================

const qualityLevel = score =>
  score >= 85 ? "Excellent" :
  score >= 70 ? "Good" :
  score >= 50 ? "Average" : "Needs Improvement";

const Badge = ({ value }) => (
  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
    ["Accepted", "Excellent", "Good"].includes(value)
      ? "bg-green-50 text-green-700"
      : ["High", "Wrong Answer", "Needs Improvement"].includes(value)
        ? "bg-red-50 text-red-600"
        : "bg-amber-50 text-amber-700"
  }`}>
    {value}
  </span>
);

const ProgressBar = ({ label, score }) => (
  <div>
    <div className="mb-2 flex justify-between gap-3 text-xs">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-[#AD4719]">{score}%</span>
    </div>
    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full ${
          score >= 80 ? "bg-green-500" :
          score >= 60 ? "bg-[#AD4719]" : "bg-orange-500"
        }`}
        style={{ width: `${score}%` }}
      />
    </div>
  </div>
);

// ================= MAIN COMPONENT =================

export default function AIFeedback() {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [assessmentFilter, setAssessmentFilter] = useState(
    location.state?.assessmentId || "All"
  );
  const [languageFilter, setLanguageFilter] = useState("All");
  const [qualityFilter, setQualityFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [modalTab, setModalTab] = useState("Overview");

  const average = key => Math.round(
    feedbackRecords.reduce((sum, item) => sum + item[key], 0) /
    feedbackRecords.length
  );

  const allErrors = feedbackRecords.flatMap(item => item.errors);

  const stats = [
    ["Analyzed Solutions", feedbackRecords.length, FiCode],
    ["Average Code Quality", `${average("quality")}%`, FiActivity],
    ["Correct Solutions", feedbackRecords.filter(
      item => item.status === "Accepted"
    ).length, FiCheckCircle],
    ["Identified Errors", allErrors.length, FiAlertTriangle],
    ["Excellent Solutions", feedbackRecords.filter(
      item => item.quality >= 85
    ).length, FiTrendingUp],
  ];

  const filtered = feedbackRecords.filter(item =>
    `${item.question} ${item.assessment} ${item.topic}`
      .toLowerCase().includes(search.trim().toLowerCase()) &&
    (assessmentFilter === "All" || item.assessmentId === assessmentFilter) &&
    (languageFilter === "All" || item.language === languageFilter) &&
    (qualityFilter === "All" || qualityLevel(item.quality) === qualityFilter)
  );

  const clearFilters = () => {
    setSearch("");
    setAssessmentFilter("All");
    setLanguageFilter("All");
    setQualityFilter("All");
  };

  const openDetails = item => {
    setSelected(item);
    setModalTab("Overview");
  };

  const closeDetails = () => {
    setSelected(null);
    setModalTab("Overview");
  };

  const copyCode = async code => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied successfully.");
    } catch {
      toast.error("Unable to copy code.");
    }
  };

  const practiceTopic = topic => {
    navigate("/student/practice-questions", {
      state: { topic },
    });
  };

  return (
    <div className="min-h-full w-full bg-white text-gray-800">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= HEADER ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">AI Feedback</span>
      </div>

      <div className="mb-7">
        <h1 className="text-3xl font-bold">AI Feedback</h1>
        <p className="mt-2 text-sm text-gray-500">
          Understand coding mistakes and improve your solutions with personalized feedback.
        </p>
      </div>

      {/* ================= STATISTICS ================= */}

      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-5">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className={panel}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-gray-500">{label}</p>
                <h2 className="mt-3 text-3xl font-bold">{value}</h2>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= INFORMATION ================= */}

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">
        <FiInfo size={21} className="shrink-0 text-[#AD4719]" />
        <div>
          <h3 className="text-sm font-semibold text-[#AD4719]">
            Personalized Coding Feedback
          </h3>
          <p className="mt-2 text-xs leading-6 text-gray-600">
            Review correctness, readability, efficiency, coding practices,
            error explanations and recommended solutions.
          </p>
          <p className="mt-1 text-xs text-[#AD4719]">
            Demo Mode: Feedback uses predefined analysis records.
          </p>
        </div>
      </div>

      {/* ================= ANALYTICS ================= */}

      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        <section className={panel}>
          <h2 className="font-semibold">Code Quality Analysis</h2>
          <p className="mt-1 text-xs text-gray-500">
            Average scores across analyzed solutions.
          </p>

          <div className="mt-6 space-y-6">
            {[
              ["Correctness", "correctness"],
              ["Readability", "readability"],
              ["Efficiency", "efficiency"],
              ["Best Practices", "bestPractices"],
            ].map(([label, key]) => (
              <ProgressBar key={key} label={label} score={average(key)} />
            ))}
          </div>
        </section>

        <section className={panel}>
          <h2 className="font-semibold">Common Coding Errors</h2>

          <div className="mt-5 space-y-3">
            {[...new Set(allErrors.map(error => error.type))].map(type => (
              <div key={type}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                <span className="flex items-center gap-2 text-sm text-gray-700">
                  <FiAlertTriangle className="text-orange-500" />
                  {type}
                </span>
                <span className="font-bold text-[#AD4719]">
                  {allErrors.filter(error => error.type === type).length}
                </span>
              </div>
            ))}
          </div>

          <button onClick={() => navigate("/student/error-patterns")}
            className={`${secondaryButton} mt-5 w-full`}>
            View Error Patterns <FiArrowRight size={15} />
          </button>
        </section>

      </div>

      {/* ================= FILTERS ================= */}

      <section className={`${panel} mb-6`}>
        <h2 className="font-semibold">Question-wise Feedback</h2>

        <div className="mt-5 flex flex-wrap gap-3">

          <div className="relative min-w-[200px] flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search question or topic..."
              className={`${inputStyle} w-full pl-10`}
            />
          </div>

          <select value={assessmentFilter}
            onChange={e => setAssessmentFilter(e.target.value)}
            className={inputStyle}>
            <option value="All">All Assessments</option>

            {assessmentFilter !== "All" && !feedbackRecords.some(
              item => item.assessmentId === assessmentFilter
            ) && (
              <option value={assessmentFilter}>{assessmentFilter}</option>
            )}

            {Array.from(new Map(feedbackRecords.map(item => [
              item.assessmentId, item.assessment
            ]))).map(([id, title]) => (
              <option key={id} value={id}>{title}</option>
            ))}
          </select>

          <select value={languageFilter}
            onChange={e => setLanguageFilter(e.target.value)}
            className={inputStyle}>
            <option value="All">All Languages</option>
            <option>Python</option>
            <option>Java</option>
            <option>C</option>
          </select>

          <select value={qualityFilter}
            onChange={e => setQualityFilter(e.target.value)}
            className={inputStyle}>
            <option value="All">All Quality Levels</option>
            <option>Excellent</option>
            <option>Good</option>
            <option>Average</option>
            <option>Needs Improvement</option>
          </select>

          <button onClick={clearFilters} className={secondaryButton}>
            Clear Filters
          </button>

        </div>
      </section>

      {/* ================= FEEDBACK CARDS ================= */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {filtered.map(item => (
          <section key={item.id} className={`${panel} hover:border-[#EACDBB]`}>

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                  <FiCode size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">{item.question}</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.assessment}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {item.language} · {item.date}
                  </p>
                </div>
              </div>

              <Badge value={item.status} />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                ["Marks", `${item.marks}/${item.totalMarks}`],
                ["Code Quality", `${item.quality}%`],
                ["Errors", item.errors.length],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">{label}</p>
                  <h3 className="mt-2 text-xl font-bold text-[#AD4719]">{value}</h3>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-6 text-gray-600">
              {item.summary}
            </p>

            <div className="mt-5">
              <ProgressBar label="Overall Code Quality" score={item.quality} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-500">
              <span className="rounded-lg bg-gray-50 px-3 py-2">
                Time: {item.timeComplexity}
              </span>
              <span className="rounded-lg bg-gray-50 px-3 py-2">
                Space: {item.spaceComplexity}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
              <button onClick={() => openDetails(item)} className={primaryButton}>
                <FiEye size={16} /> View AI Feedback
              </button>

              <button onClick={() => practiceTopic(item.topic)}
                className={secondaryButton}>
                <FiBookOpen size={16} /> Practice Topic
              </button>
            </div>

          </section>
        ))}

      </div>

      {!filtered.length && (
        <div className={`${panel} py-16 text-center`}>
          <FiMessageSquare size={40} className="mx-auto mb-4 text-[#AD4719]" />
          <h3 className="font-semibold">No AI Feedback Found</h3>
          <p className="mt-2 text-sm text-gray-500">
            No feedback is available for the selected assessment or filters.
          </p>
          <button onClick={clearFilters}
            className="mt-4 cursor-pointer text-sm font-semibold text-[#AD4719]">
            Clear Filters
          </button>
        </div>
      )}

      <p className="mt-6 text-xs text-gray-500">
        Showing {filtered.length} of {feedbackRecords.length} feedback records
      </p>

      {/* ================= FEEDBACK DETAILS MODAL ================= */}

      {selected && (
        <div onClick={closeDetails}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">

          <div role="dialog" aria-modal="true" aria-label="AI feedback details"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[950px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl">

            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-bold">AI Code Analysis</h2>
                <p className="mt-1 text-xs text-gray-500">{selected.question}</p>
              </div>
              <button onClick={closeDetails} aria-label="Close popup"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50">
                <FiX size={23} />
              </button>
            </div>

            {/* MODAL TABS */}

            <div className="flex gap-2 overflow-x-auto hide-scrollbar border-b border-gray-100 px-5">
              {["Overview", "Code Comparison", "Error Analysis",
                "Complexity", "Recommendations"].map(tab => (
                <button key={tab} onClick={() => setModalTab(tab)}
                  className={`shrink-0 cursor-pointer border-b-2 px-4 py-4 text-xs font-semibold ${
                    modalTab === tab
                      ? "border-[#AD4719] text-[#AD4719]"
                      : "border-transparent text-gray-500"
                  }`}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="space-y-6 p-6">

              {/* ================= OVERVIEW ================= */}

              {modalTab === "Overview" && (
                <>
                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-gray-500">Overall Code Quality</p>
                        <h2 className="mt-2 text-4xl font-bold text-[#AD4719]">
                          {selected.quality}%
                        </h2>
                      </div>
                      <Badge value={qualityLevel(selected.quality)} />
                    </div>
                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {selected.summary}
                    </p>
                  </div>

                  <section className={panel}>
                    <h3 className="mb-5 font-semibold">Quality Breakdown</h3>
                    <div className="space-y-5">
                      {[
                        ["Correctness", selected.correctness],
                        ["Readability", selected.readability],
                        ["Efficiency", selected.efficiency],
                        ["Best Practices", selected.bestPractices],
                      ].map(([label, score]) => (
                        <ProgressBar key={label} label={label} score={score} />
                      ))}
                    </div>
                  </section>

                  <section className={panel}>
                    <h3 className="mb-4 font-semibold">Solution Strengths</h3>
                    <div className="space-y-3">
                      {selected.strengths.map(item => (
                        <div key={item}
                          className="flex items-start gap-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                          <FiCheckCircle className="mt-1 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {/* ================= CODE COMPARISON ================= */}

              {modalTab === "Code Comparison" && (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {[
                    ["Your Submitted Code", selected.originalCode],
                    ["Recommended Code", selected.correctedCode],
                  ].map(([title, code]) => (
                    <section key={title} className="min-w-0 overflow-hidden rounded-xl border border-gray-200">
                      <div className="flex items-center justify-between gap-3 border-b border-gray-200 bg-[#FFF3EB] p-4">
                        <h3 className="text-sm font-semibold text-[#AD4719]">{title}</h3>
                        <button onClick={() => copyCode(code)}
                          title="Copy Code" aria-label={`Copy ${title}`}
                          className="cursor-pointer text-[#AD4719]">
                          <FiCopy size={18} />
                        </button>
                      </div>
                      <pre className="max-h-[450px] overflow-auto hide-scrollbar bg-gray-50 p-4 font-mono text-xs leading-7">
                        {code}
                      </pre>
                    </section>
                  ))}
                </div>
              )}

              {/* ================= ERROR ANALYSIS ================= */}

              {modalTab === "Error Analysis" && (
                <>
                  {selected.errors.length ? (
                    <div className="space-y-4">
                      {selected.errors.map((error, index) => (
                        <section key={index} className={panel}>
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="flex items-center gap-2 font-semibold text-red-600">
                              <FiAlertTriangle /> {error.type}
                            </h3>
                            <Badge value={error.severity} />
                          </div>

                          <p className="mt-3 text-xs font-semibold text-gray-500">
                            Line Number: {error.line}
                          </p>

                          <p className="mt-3 text-sm leading-6 text-gray-600">
                            {error.description}
                          </p>

                          <div className="mt-4 rounded-lg bg-green-50 p-4">
                            <h4 className="text-xs font-semibold text-green-700">
                              Recommended Correction
                            </h4>
                            <p className="mt-2 text-sm text-green-700">
                              {error.solution}
                            </p>
                          </div>
                        </section>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-green-50 p-10 text-center text-green-700">
                      <FiCheckCircle size={40} className="mx-auto mb-4" />
                      No errors identified in this sample analysis.
                    </div>
                  )}
                </>
              )}

              {/* ================= COMPLEXITY ================= */}

              {modalTab === "Complexity" && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      ["Time Complexity", selected.timeComplexity],
                      ["Space Complexity", selected.spaceComplexity],
                    ].map(([label, value]) => (
                      <div key={label} className={panel}>
                        <FiClock size={24} className="mb-4 text-[#AD4719]" />
                        <p className="text-xs text-gray-500">{label}</p>
                        <h3 className="mt-3 text-2xl font-bold text-[#AD4719]">
                          {value}
                        </h3>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
                    <h3 className="font-semibold text-[#AD4719]">
                      Complexity Explanation
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {selected.timeComplexity === "O(log n)"
                        ? "Binary search reduces the search space by half during each iteration."
                        : "The algorithm processes elements in proportion to the input size."}
                      {" "}
                      {selected.spaceComplexity === "O(n)"
                        ? "Additional memory grows with the input size."
                        : "The algorithm uses constant auxiliary memory, excluding input storage."}
                    </p>
                  </div>
                </>
              )}

              {/* ================= RECOMMENDATIONS ================= */}

              {modalTab === "Recommendations" && (
                <section>
                  <h3 className="mb-5 font-semibold">Personalized Learning Plan</h3>

                  <div className="space-y-3">
                    {selected.recommendations.map((item, index) => (
                      <div key={item}
                        className="flex items-center gap-3 rounded-xl border border-gray-200 p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] font-bold text-[#AD4719]">
                          {index + 1}
                        </div>
                        <p className="text-sm text-gray-600">{item}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
                    <h3 className="flex items-center gap-2 font-semibold text-[#AD4719]">
                      <FiTarget /> Recommended Practice Topic
                    </h3>
                    <p className="mt-3 text-sm">{selected.topic}</p>
                    <button onClick={() => practiceTopic(selected.topic)}
                      className={`${primaryButton} mt-4`}>
                      Start Practice <FiArrowRight size={16} />
                    </button>
                  </div>
                </section>
              )}

              {/* ================= FOOTER ================= */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                <button onClick={closeDetails} className={secondaryButton}>
                  Close
                </button>
                <button onClick={() => practiceTopic(selected.topic)}
                  className={primaryButton}>
                  <FiBookOpen size={16} /> Practice Recommended Questions
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
