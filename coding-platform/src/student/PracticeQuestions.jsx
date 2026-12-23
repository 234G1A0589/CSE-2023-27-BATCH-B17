
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiCode, FiSearch, FiCheckCircle, FiTarget,
  FiBookOpen, FiChevronRight, FiPlay, FiX,
  FiSave, FiRefreshCw, FiInfo, FiEye, FiClock,
} from "react-icons/fi";

// ================= DUMMY QUESTION BANK =================

const questions = [
  {
    id: "PQ001",
    title: "Linear Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Easy",
    recommended: true,
    description: "Find the first occurrence of a target element in an array. Print its zero-based index or -1 if it is absent.",
    inputFormat: "First line: array elements separated by spaces.\nSecond line: target.",
    outputFormat: "Print the target index or -1.",
    cases: [["10 20 30 40 50\n30", "2"], ["10 20 30\n50", "-1"]],
    hint: "Traverse the array and compare each element with the target.",
    solution: `arr = list(map(int, input().split()))
target = int(input())

result = -1

for i in range(len(arr)):
    if arr[i] == target:
        result = i
        break

print(result)`,
  },
  {
    id: "PQ002",
    title: "Binary Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Medium",
    recommended: true,
    description: "Find the index of a target in a sorted array of distinct integers using binary search.",
    inputFormat: "First line: sorted array.\nSecond line: target.",
    outputFormat: "Print the target index or -1.",
    cases: [["1 3 5 7 9\n5", "2"], ["2 4 6 8\n10", "-1"]],
    hint: "Compare the middle element with the target and reduce the search range.",
    solution: `arr = list(map(int, input().split()))
target = int(input())

low = 0
high = len(arr) - 1
result = -1

while low <= high:
    mid = (low + high) // 2

    if arr[mid] == target:
        result = mid
        break
    elif arr[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

print(result)`,
  },
  {
    id: "PQ003",
    title: "Bubble Sort",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Medium",
    recommended: true,
    description: "Sort the given array in ascending order using bubble sort.",
    inputFormat: "Space-separated integers.",
    outputFormat: "Print the sorted integers separated by spaces.",
    cases: [["5 3 1 4 2", "1 2 3 4 5"], ["9 2 -1", "-1 2 9"]],
    hint: "Compare adjacent elements and swap them when necessary.",
    solution: `arr = list(map(int, input().split()))

for i in range(len(arr)):
    for j in range(len(arr) - i - 1):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]

print(*arr)`,
  },
  {
    id: "PQ004",
    title: "Swap Values Using Pointers",
    language: "C",
    topic: "Pointers and Memory Management",
    difficulty: "Easy",
    recommended: true,
    description: "Swap two integer values using pointers.",
    inputFormat: "Two space-separated integers.",
    outputFormat: "Print the swapped values separated by a space.",
    cases: [["10 20", "20 10"], ["5 -3", "-3 5"]],
    hint: "Pass the addresses of both variables to a swap function.",
    solution: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    swap(&a, &b);
    printf("%d %d", a, b);
    return 0;
}`,
  },
  {
    id: "PQ005",
    title: "Dynamic Array Allocation",
    language: "C",
    topic: "Pointers and Memory Management",
    difficulty: "Medium",
    recommended: true,
    description: "Allocate memory for N integers dynamically, calculate their sum and release the memory.",
    inputFormat: "First line: N (1 to 1000).\nSecond line: N integers between -1000 and 1000.",
    outputFormat: "Print the sum of all elements.",
    cases: [["5\n1 2 3 4 5", "15"], ["3\n-1 -2 -3", "-6"]],
    hint: "Use malloc to allocate memory and free to release it.",
    solution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, sum = 0;
    if (scanf("%d", &n) != 1 || n < 1 || n > 1000)
        return 1;

    int *arr = malloc(n * sizeof(int));
    if (arr == NULL)
        return 1;

    for (int i = 0; i < n; i++) {
        if (scanf("%d", &arr[i]) != 1) {
            free(arr);
            return 1;
        }
        sum += arr[i];
    }

    printf("%d", sum);
    free(arr);
    return 0;
}`,
  },
  {
    id: "PQ006",
    title: "Even or Odd Number",
    language: "Python",
    topic: "Loops and Conditions",
    difficulty: "Easy",
    recommended: false,
    description: "Determine whether an integer is even or odd.",
    inputFormat: "A single integer.",
    outputFormat: "Print Even or Odd.",
    cases: [["10", "Even"], ["7", "Odd"]],
    hint: "Use the modulo operator to check the remainder.",
    solution: `n = int(input())

if n % 2 == 0:
    print("Even")
else:
    print("Odd")`,
  },
  {
    id: "PQ007",
    title: "Reverse a String",
    language: "Python",
    topic: "Arrays and Strings",
    difficulty: "Easy",
    recommended: false,
    description: "Reverse the given string.",
    inputFormat: "A single string.",
    outputFormat: "Print the reversed string.",
    cases: [["hello", "olleh"], ["codedex", "xed edoc".replace(" ", "")]],
    hint: "Use Python string slicing or a loop.",
    solution: `text = input()
print(text[::-1])`,
  },
  {
    id: "PQ008",
    title: "Student Class Implementation",
    language: "Java",
    topic: "Object-Oriented Programming",
    difficulty: "Medium",
    recommended: false,
    description: "Create a Student class with a name and marks. Create an object and display its details.",
    inputFormat: "First line: student name.\nSecond line: marks.",
    outputFormat: "Print name and marks separated by a space.",
    cases: [["Rahul\n85", "Rahul 85"], ["Sneha\n90", "Sneha 90"]],
    hint: "Create a constructor and use an object to access student details.",
    solution: `import java.util.Scanner;

class Student {
    String name;
    int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String name = sc.nextLine();
        int marks = sc.nextInt();

        Student student = new Student(name, marks);
        System.out.println(student.name + " " + student.marks);
        sc.close();
    }
}`,
  },
  {
    id: "PQ009",
    title: "First Occurrence Using Binary Search",
    language: "Python",
    topic: "Searching and Sorting",
    difficulty: "Hard",
    recommended: true,
    description: "Find the first occurrence of a target in a sorted array that may contain duplicates.",
    inputFormat: "First line: sorted array.\nSecond line: target.",
    outputFormat: "Print the first occurrence index or -1.",
    cases: [["1 2 2 2 5\n2", "1"], ["1 3 5\n4", "-1"]],
    hint: "After finding the target, continue searching the left half.",
    solution: `arr = list(map(int, input().split()))
target = int(input())

low = 0
high = len(arr) - 1
result = -1

while low <= high:
    mid = (low + high) // 2

    if arr[mid] == target:
        result = mid
        high = mid - 1
    elif arr[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

print(result)`,
  },
  {
    id: "PQ010",
    title: "Temperature Conversion",
    language: "Python",
    topic: "Variables and Data Types",
    difficulty: "Easy",
    recommended: false,
    description: "Convert Celsius temperature into Fahrenheit.",
    inputFormat: "A numeric Celsius temperature.",
    outputFormat: "Print Fahrenheit rounded to two decimal places.",
    cases: [["0", "32.00"], ["100", "212.00"]],
    hint: "Use Fahrenheit = Celsius × 9/5 + 32.",
    solution: `celsius = float(input())
fahrenheit = celsius * 9 / 5 + 32
print(f"{fahrenheit:.2f}")`,
  },
];

// ================= PRACTICE QUESTION HINTS =================

const practiceQuestionHints = {
  PQ001: [
    "Use a loop to traverse all elements of the array.",
    "Compare each array element with the target value.",
    "Print the index of the first matching element. If no match exists, print -1.",
  ],

  PQ002: [
    "Binary search works on a sorted array.",
    "Maintain low and high positions and calculate the middle index.",
    "Compare the middle element with the target and reduce the search range until the target is found.",
  ],

  PQ003: [
    "Compare adjacent elements in the array.",
    "Swap two adjacent elements when they are in the wrong order.",
    "Repeat the process until all elements are sorted in ascending order.",
  ],

  PQ004: [
    "Think about how memory addresses are used to access variables.",
    "Pass the addresses of both integers to a swap function when using C.",
    "Use a temporary variable to exchange the values stored at those addresses.",
  ],

  PQ005: [
    "Read the number of elements before creating the array.",
    "In C, allocate the required memory using malloc and check whether allocation succeeds.",
    "Calculate the sum of all elements and release the allocated memory using free.",
  ],

  PQ006: [
    "Read a single integer from the input.",
    "Calculate the remainder when the integer is divided by 2.",
    "A remainder of zero indicates an even number. Otherwise, the number is odd.",
  ],

  PQ007: [
    "Read the complete input string.",
    "Traverse the string starting from its last character.",
    "Collect the characters in reverse order and display the resulting string.",
  ],

  PQ008: [
    "Create a Student class containing name and marks properties.",
    "Use a constructor to initialize the properties.",
    "Create a Student object and display its name and marks.",
  ],

  PQ009: [
    "Use binary search because the input array is sorted.",
    "Store the middle index whenever the target is found.",
    "Continue searching the left half to find an earlier occurrence of the target.",
  ],

  PQ010: [
    "Read the Celsius temperature as a numeric value.",
    "Multiply the temperature by 9/5 and add 32.",
    "Format the calculated Fahrenheit temperature to two decimal places.",
  ],
};
// ================= COMMON STYLES =================

const panel = "rounded-xl border border-gray-200 bg-white p-5";

const inputStyle =
  "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719]";

const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";

const secondaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

const storageKey = "codedex_student_2_practice_progress";

const readProgress = () => {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
};

const starterCode = {
  Python: "# Write your solution here\n",
  Java: "public class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}",
  C: "#include <stdio.h>\n\nint main() {\n    // Write your solution here\n    return 0;\n}",
};

const Badge = ({ value }) => (
  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
    ["Easy", "Practiced"].includes(value)
      ? "bg-green-50 text-green-700"
      : value === "Hard"
        ? "bg-red-50 text-red-600"
        : ["Medium", "In Progress"].includes(value)
          ? "bg-amber-50 text-amber-700"
          : "bg-gray-100 text-gray-600"
  }`}>
    {value}
  </span>
);

// ================= MAIN COMPONENT =================

export default function PracticeQuestions() {
  const location = useLocation();
  const navigate = useNavigate();

  const [progress, setProgress] = useState(readProgress);
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState(location.state?.topic || "All");
  const [language, setLanguage] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [tab, setTab] = useState("All");
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [caseIndex, setCaseIndex] = useState(0);
  const [output, setOutput] = useState("");
  const [customInput, setCustomInput] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  const topics = [...new Set(questions.map(q => q.topic))];

  const getStatus = q =>
    progress[q.id]?.completed
      ? "Practiced"
      : progress[q.id]?.code?.trim() &&
        progress[q.id].code.trim() !== starterCode[q.language].trim()
        ? "In Progress"
        : "Not Started";

  const practiced = questions.filter(q => getStatus(q) === "Practiced").length;
  const inProgress = questions.filter(q => getStatus(q) === "In Progress").length;
  const recommended = questions.filter(q => q.recommended).length;

  const stats = [
    ["Available Questions", questions.length, FiBookOpen],
    ["Recommended", recommended, FiTarget],
    ["Practiced", practiced, FiCheckCircle],
    ["In Progress", inProgress, FiClock],
    ["Practice Progress", `${Math.round(practiced / questions.length * 100)}%`, FiCode],
  ];

  const filtered = questions.filter(q =>
    `${q.title} ${q.topic}`.toLowerCase().includes(search.trim().toLowerCase()) &&
    (topic === "All" || q.topic === topic) &&
    (language === "All" || q.language === language) &&
    (difficulty === "All" || q.difficulty === difficulty) &&
    (
      tab === "All" ||
      (tab === "Recommended" && q.recommended) ||
      (tab === "Practiced" && getStatus(q) === "Practiced") ||
      (tab === "In Progress" && getStatus(q) === "In Progress")
    )
  );

  const clearFilters = () => {
    setSearch("");
    setTopic("All");
    setLanguage("All");
    setDifficulty("All");
    setTab("All");
  };

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      toast.warning("Browser storage is unavailable.");
    }
  }, [progress]);

  const openQuestion = q => {
    setSelected(q);
    setCode(progress[q.id]?.code ?? starterCode[q.language]);
    setShowHint(false);
    setShowSolution(false);
    setCaseIndex(0);
    setOutput("");
    setCustomInput("");
    setUseCustom(false);
    setResetConfirm(false);
  };

  const updateCode = value => {
    setCode(value);
    setOutput("");
    setProgress(prev => ({
      ...prev,
      [selected.id]: {
        ...prev[selected.id],
        code: value,
        completed: false,
      },
    }));
  };

  const closeQuestion = () => {
    setSelected(null);
    setResetConfirm(false);
  };

  const hasCode = () =>
    code.trim() && code.trim() !== starterCode[selected.language].trim();

  const saveCode = () => {
    setProgress(prev => ({
      ...prev,
      [selected.id]: {
        ...prev[selected.id],
        code,
      },
    }));
    toast.success("Practice code saved in the current session.");
  };

  const runCode = () => {
    if (!hasCode()) {
      toast.warning("Write your solution before running.");
      return;
    }

    const input = useCustom ? customInput : selected.cases[caseIndex][0];

    setOutput(
      `Input:\n${input}\n\n` +
      "Execution Status: Not Evaluated\n\n" +
      "Demo Mode: Actual code execution requires backend integration."
    );

    toast.info("Test input prepared. Code execution is not connected.");
  };

  const markPracticed = () => {
    if (!hasCode()) {
      toast.warning("Write your solution before marking it as practiced.");
      return;
    }

    setProgress(prev => ({
      ...prev,
      [selected.id]: {
        code,
        completed: true,
        practicedAt: new Date().toISOString(),
      },
    }));

    toast.success("Question marked as practiced.");
    closeQuestion();
  };
const openCodingPlatform = (question) => {
  const formattedQuestion = {
    id: question.id,
    title: question.title,
    topic: question.topic,
    difficulty: question.difficulty,
    description: question.description,
    inputFormat: question.inputFormat,
    outputFormat: question.outputFormat,
    constraints: question.constraints || "",
    marks: 0,
  hints: practiceQuestionHints[question.id] || [],
solution: question.solution,

    testCases: question.cases.map(
      ([input, output], index) => ({
        id: index + 1,
        input: input,
        output: output,
      })
    ),
  };

  navigate("/student/attend-assessment", {
    state: {
      mode: "practice",

      assessment: {
        id: `PRACTICE_${question.id}`,
        title: question.title,
        topic: question.topic,
        totalQuestions: 1,
        totalMarks: 0,
        duration: 0,
      },

      selectedQuestion: formattedQuestion,

      returnPath: "/student/practice-questions",
    },
  });
};
  return (
    <div className="min-h-full bg-white text-gray-800">
      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Practice Questions</span>
      </div>

      <h1 className="text-3xl font-bold">Practice Questions</h1>
      <p className="mb-7 mt-2 text-sm text-gray-500">
        Improve your coding skills through personalized programming questions.
      </p>

      {/* STATISTICS */}

      <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-5">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className={panel}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-gray-500">{label}</p>
                <h2 className="mt-3 text-2xl font-bold">{value}</h2>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RECOMMENDATIONS */}

      <div className="mb-7 flex items-start gap-3 rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
        <FiTarget size={23} className="shrink-0 text-[#AD4719]" />
        <div>
          <h2 className="font-semibold text-[#AD4719]">Recommended for You</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Focus on Searching and Sorting and Pointers and Memory Management
            to improve your identified skill gaps.
          </p>
          <button onClick={() => { clearFilters(); setTab("Recommended"); }}
            className={`${primaryButton} mt-4`}>
            View Recommended Questions
          </button>
        </div>
      </div>

      {/* FILTERS */}

      <section className={`${panel} mb-6`}>
        <div className="flex flex-wrap gap-2">
          {["All", "Recommended", "In Progress", "Practiced"].map(item => (
            <button key={item} onClick={() => setTab(item)}
              className={`cursor-pointer rounded-lg border px-4 py-2.5 text-xs font-semibold ${
                tab === item
                  ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                  : "border-gray-200 text-gray-500"
              }`}>
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <div className="relative min-w-[200px] flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search questions..."
              className={`${inputStyle} w-full pl-10`} />
          </div>

          <select value={topic} onChange={e => setTopic(e.target.value)}
            className={`${inputStyle} max-w-full`}>
            <option value="All">All Topics</option>
            {!topics.includes(topic) && topic !== "All" && <option>{topic}</option>}
            {topics.map(item => <option key={item}>{item}</option>)}
          </select>

          <select value={language} onChange={e => setLanguage(e.target.value)}
            className={inputStyle}>
            <option value="All">All Languages</option>
            <option>Python</option><option>Java</option><option>C</option>
          </select>

          <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
            className={inputStyle}>
            <option value="All">All Difficulties</option>
            <option>Easy</option><option>Medium</option><option>Hard</option>
          </select>

          <button onClick={clearFilters} className={secondaryButton}>
            Clear Filters
          </button>
        </div>
      </section>

      {/* QUESTION TABLE */}

      <section className="overflow-hidden rounded-xl border border-gray-200">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold">Practice Question Bank</h2>
          <p className="mt-1 text-xs text-gray-500">{filtered.length} available questions</p>
        </div>

        <div className="overflow-x-auto codedex-sidebar-scroll">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                {["S.No", "Question", "Language", "Topic", "Difficulty", "Status", "Action"].map(item => (
                  <th key={item} className="px-5 py-4 font-semibold">{item}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filtered.map((q, index) => (
                <tr key={q.id} className="border-b border-gray-100 hover:bg-[#FFFBF8]">
                  <td className="px-5 py-4">{index + 1}</td>
                  <td className="px-5 py-4">
                    <p className="font-semibold">{q.title}</p>
                    {q.recommended && (
                      <p className="mt-1 text-xs text-[#AD4719]">Recommended</p>
                    )}
                  </td>
                  <td className="px-5 py-4">{q.language}</td>
                  <td className="px-5 py-4 text-xs">{q.topic}</td>
                  <td className="px-5 py-4"><Badge value={q.difficulty} /></td>
                  <td className="px-5 py-4"><Badge value={getStatus(q)} /></td>
                  <td className="px-5 py-4">
                  <button
                    onClick={() => openCodingPlatform(q)}
                    className={primaryButton}
                  >
                    <FiCode size={16} />
                    Practice
                  </button>
                  </td>
                </tr>
              ))}

              {!filtered.length && (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-gray-500">
                    No questions match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* PRACTICE WORKSPACE MODAL */}

      {selected && (
        <div onClick={closeQuestion}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">

          <div role="dialog" aria-modal="true" aria-label="Practice workspace"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[1250px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl">

            <div className="flex items-center justify-between gap-3 border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold">{selected.title}</h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selected.language} · {selected.topic} · {selected.difficulty}
                </p>
              </div>
              <button onClick={closeQuestion} aria-label="Close popup"
                className="cursor-pointer rounded-lg p-2 text-gray-400 hover:bg-gray-50">
                <FiX size={23} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">

              {/* QUESTION DETAILS */}

              <div className="min-w-0 space-y-5">
                <section className={panel}>
                  <h3 className="mb-4 font-semibold">Problem Statement</h3>

                  {[
                    ["Description", selected.description],
                    ["Input Format", selected.inputFormat],
                    ["Output Format", selected.outputFormat],
                  ].map(([label, value]) => (
                    <div key={label} className="mb-5">
                      <h4 className="mb-2 text-sm font-semibold">{label}</h4>
                      <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">{value}</p>
                    </div>
                  ))}

                  <h3 className="mb-3 font-semibold">Sample Test Cases</h3>

                  {selected.cases.map(([input, expected], i) => (
                    <div key={i} className="mb-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
                      <p className="mb-2 text-xs font-semibold text-[#AD4719]">Example {i + 1}</p>
                      <p className="text-xs text-gray-500">Input</p>
                      <pre className="my-2 whitespace-pre-wrap text-sm">{input}</pre>
                      <p className="text-xs text-gray-500">Expected Output</p>
                      <pre className="mt-2 whitespace-pre-wrap text-sm">{expected}</pre>
                    </div>
                  ))}

                  <button onClick={() => setShowHint(!showHint)}
                    className={secondaryButton}>
                    <FiInfo size={16} /> {showHint ? "Hide Hint" : "Show Hint"}
                  </button>

                  {showHint && (
                    <p className="mt-3 rounded-lg bg-[#FFF8F3] p-4 text-sm leading-6 text-[#AD4719]">
                      {selected.hint}
                    </p>
                  )}
                </section>

                <section className={panel}>
                  <button onClick={() => setShowSolution(!showSolution)}
                    className={secondaryButton}>
                    <FiEye size={16} />
                    {showSolution ? "Hide Solution" : "View Reference Solution"}
                  </button>

                  {showSolution && (
                    <pre className="mt-4 max-h-[400px] overflow-auto rounded-lg bg-gray-50 p-4 font-mono text-xs leading-6">
                      {selected.solution}
                    </pre>
                  )}
                </section>
              </div>

              {/* CODING EDITOR */}

              <div className="min-w-0 space-y-5">
                <section className="overflow-hidden rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between border-b border-gray-100 p-4">
                    <h3 className="flex items-center gap-2 font-semibold">
                      <FiCode className="text-[#AD4719]" /> Code Editor
                    </h3>
                    <span className="text-xs font-semibold text-[#AD4719]">{selected.language}</span>
                  </div>

                  <textarea
                    value={code}
                    spellCheck={false}
                    autoCapitalize="off"
                    onChange={e => updateCode(e.target.value)}
                    aria-label="Practice code editor"
                    onKeyDown={e => {
                      if (e.key === "Tab") {
                        e.preventDefault();
                        const el = e.currentTarget;
                        const start = el.selectionStart;
                        const end = el.selectionEnd;
                        updateCode(code.slice(0, start) + "    " + code.slice(end));
                        requestAnimationFrame(() => {
                          el.selectionStart = el.selectionEnd = start + 4;
                        });
                      }
                    }}
                    className="min-h-[330px] w-full resize-y bg-gray-50 p-4 font-mono text-sm leading-7 outline-none"
                  />

                  <div className="flex flex-wrap gap-2 border-t border-gray-100 p-4">
                    <button onClick={saveCode} className={secondaryButton}>
                      <FiSave size={16} /> Save
                    </button>
                    <button onClick={() => setResetConfirm(true)} className={secondaryButton}>
                      <FiRefreshCw size={16} /> Reset
                    </button>
                    <button onClick={runCode} className={primaryButton}>
                      <FiPlay size={16} /> Run Code
                    </button>
                  </div>

                  {resetConfirm && (
                    <div className="border-t border-gray-200 bg-amber-50 p-4">
                      <p className="text-sm text-amber-800">Replace your code with the starter code?</p>
                      <div className="mt-3 flex gap-2">
                        <button onClick={() => setResetConfirm(false)} className={secondaryButton}>Cancel</button>
                        <button onClick={() => {
                          updateCode(starterCode[selected.language]);
                          setResetConfirm(false);
                          toast.info("Code reset.");
                        }} className={primaryButton}>Confirm Reset</button>
                      </div>
                    </div>
                  )}
                </section>

                {/* TEST CASE CONSOLE */}

                <section className={panel}>
                  <h3 className="mb-4 font-semibold">Test Cases and Output</h3>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {selected.cases.map((_, i) => (
                      <button key={i}
                        onClick={() => {
                          setCaseIndex(i);
                          setUseCustom(false);
                          setOutput("");
                        }}
                        className={`cursor-pointer rounded-lg border px-3 py-2 text-xs ${
                          !useCustom && caseIndex === i
                            ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                            : "border-gray-200"
                        }`}>
                        Case {i + 1}
                      </button>
                    ))}

                    <button onClick={() => { setUseCustom(true); setOutput(""); }}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-xs ${
                        useCustom ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]" : "border-gray-200"
                      }`}>
                      Custom Input
                    </button>
                  </div>

                  {useCustom ? (
                    <textarea value={customInput}
                      onChange={e => { setCustomInput(e.target.value); setOutput(""); }}
                      placeholder="Enter custom input..."
                      rows={3} className={`${inputStyle} w-full font-mono`} />
                  ) : (
                    <div className="rounded-lg bg-gray-50 p-4">
                      <p className="text-xs text-gray-500">Input</p>
                      <pre className="my-2 text-sm">{selected.cases[caseIndex][0]}</pre>
                      <p className="text-xs text-gray-500">Expected Output</p>
                      <pre className="mt-2 text-sm">{selected.cases[caseIndex][1]}</pre>
                    </div>
                  )}

                  <h4 className="mb-2 mt-5 text-sm font-semibold">Execution Output</h4>
                  <pre className="whitespace-pre-wrap rounded-lg border border-gray-200 bg-gray-50 p-4 text-xs leading-6">
                    {output || "Run your code to prepare execution output."}
                  </pre>
                </section>

                <button onClick={markPracticed} className={`${primaryButton} w-full`}>
                  <FiCheckCircle size={17} /> Mark as Practiced
                </button>

                <p className="text-center text-xs text-gray-500">
                  Practice completion is self-reported, not an evaluated result.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
