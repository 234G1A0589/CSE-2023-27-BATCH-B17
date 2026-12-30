
import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiCode,
  FiClock,
  FiPlay,
  FiSend,
  FiSave,
  FiInfo,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiTerminal,
  FiRefreshCw,
  FiAlertTriangle,
  FiX,
  FiFlag,
  FiClipboard,
  FiArrowLeft,
  FiShield,
  FiLock,
  FiMaximize,
  FiLogOut,
} from "react-icons/fi";

// ================= PROGRAMMING LANGUAGES =================

const programmingLanguages = ["Python", "Java", "C"];

const languageTemplates = {
  Python: `# Write your program here
`,

  Java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        // Write your program here

    }
}
`,

  C: `#include <stdio.h>
#include <stdlib.h>

int main() {

    // Write your program here

    return 0;
}
`,
};

// ================= QUESTION CREATION =================

const createQuestion = (
  id,
  title,
  difficulty,
  marks,
  description,
  inputFormat,
  outputFormat,
  constraints,
  examples
) => ({
  id,
  title,
  difficulty,
  marks,
  description,
  inputFormat,
  outputFormat,
  constraints,
  testCases: examples.map(([input, output], index) => ({
    id: index + 1,
    input,
    output,
  })),
});

// ================= EXAMPLE QUESTIONS =================

const practiceQuestions = [
  createQuestion(
    "DEMO001",
    "Hello World",
    "Easy",
    10,
    'Write a program to print "Hello World" on the screen.',
    "No input is required.",
    "Print Hello World.",
    "Output must match exactly.",
    [["", "Hello World"]]
  ),

  createQuestion(
    "DEMO002",
    "Add Two Numbers",
    "Easy",
    10,
    "Read two integers and print their sum.",
    "Two space-separated integers.",
    "Print the sum of the integers.",
    "-100000 ≤ A, B ≤ 100000",
    [
      ["10 20", "30"],
      ["5 7", "12"],
      ["-5 5", "0"],
    ]
  ),

  createQuestion(
    "DEMO003",
    "Even or Odd Number",
    "Easy",
    10,
    "Determine whether the given integer is even or odd.",
    "A single integer N.",
    "Print Even or Odd.",
    "-100000 ≤ N ≤ 100000",
    [
      ["10", "Even"],
      ["7", "Odd"],
    ]
  ),
];

// ================= LOGICAL PROGRAMMING QUESTIONS =================

const logicalQuestions = [
  createQuestion(
    "Q001",
    "Even or Odd Number",
    "Easy",
    20,
    "Write a program to determine whether the given integer is even or odd.",
    "A single integer N.",
    "Print Even if N is even. Otherwise, print Odd.",
    "-100000 ≤ N ≤ 100000",
    [
      ["10", "Even"],
      ["7", "Odd"],
      ["0", "Even"],
    ]
  ),

  createQuestion(
    "Q002",
    "Sum of Natural Numbers",
    "Easy",
    20,
    "Given a positive integer N, calculate the sum of all natural numbers from 1 to N.",
    "A single positive integer N.",
    "Print the sum of natural numbers.",
    "1 ≤ N ≤ 100000",
    [
      ["5", "15"],
      ["10", "55"],
      ["1", "1"],
    ]
  ),

  createQuestion(
    "Q003",
    "Largest of Three Numbers",
    "Easy",
    20,
    "Given three integers, find and print the largest number.",
    "Three space-separated integers A, B and C.",
    "Print the largest integer.",
    "-100000 ≤ A, B, C ≤ 100000",
    [
      ["10 20 30", "30"],
      ["-5 -2 -10", "-2"],
      ["15 15 10", "15"],
    ]
  ),
];

// ================= SEARCHING QUESTIONS =================

const searchingQuestions = [
  createQuestion(
    "Q004",
    "Linear Search",
    "Easy",
    20,
    "Find the first occurrence of a target element in an array. Print its zero-based index or -1 if the target is not found.",
    "First line: N\nSecond line: N integers\nThird line: Target",
    "Print the index of the target or -1.",
    "1 ≤ N ≤ 100000",
    [
      ["5\n10 20 30 40 50\n30", "2"],
      ["3\n10 20 30\n50", "-1"],
      ["1\n10\n10", "0"],
    ]
  ),

  createQuestion(
    "Q005",
    "Binary Search",
    "Medium",
    20,
    "Find the target element in a sorted array containing distinct integers using binary search.",
    "First line: N\nSecond line: N sorted integers\nThird line: Target",
    "Print the zero-based index or -1.",
    "1 ≤ N ≤ 100000",
    [
      ["5\n1 3 5 7 9\n5", "2"],
      ["4\n2 4 6 8\n10", "-1"],
      ["1\n15\n15", "0"],
    ]
  ),
];

// ================= FUNDAMENTAL QUESTIONS =================

const fundamentalQuestions = [
  createQuestion(
    "J001",
    "Add Two Numbers",
    "Easy",
    20,
    "Read two integers and print their sum.",
    "Two space-separated integers.",
    "Print their sum.",
    "-100000 ≤ A, B ≤ 100000",
    [
      ["10 20", "30"],
      ["-5 2", "-3"],
    ]
  ),

  createQuestion(
    "J002",
    "Even or Odd",
    "Easy",
    20,
    "Determine whether the given number is even or odd.",
    "A single integer.",
    "Print Even or Odd.",
    "-100000 ≤ N ≤ 100000",
    [
      ["8", "Even"],
      ["5", "Odd"],
    ]
  ),

  createQuestion(
    "J003",
    "Maximum of Two Numbers",
    "Easy",
    20,
    "Read two integers and print the larger value.",
    "Two space-separated integers.",
    "Print the maximum value.",
    "-100000 ≤ A, B ≤ 100000",
    [
      ["10 50", "50"],
      ["-5 -2", "-2"],
    ]
  ),

  createQuestion(
    "J004",
    "Factorial of a Number",
    "Easy",
    20,
    "Calculate the factorial of a non-negative integer N.",
    "A single integer N.",
    "Print N factorial.",
    "0 ≤ N ≤ 12",
    [
      ["5", "120"],
      ["0", "1"],
    ]
  ),

  createQuestion(
    "J005",
    "Reverse a String",
    "Easy",
    20,
    "Read a string and print its characters in reverse order.",
    "A single non-empty string.",
    "Print the reversed string.",
    "1 ≤ String length ≤ 1000",
    [
      ["hello", "olleh"],
      ["java", "avaj"],
    ]
  ),
];
// ================= ARRAYS AND STRINGS QUESTIONS =================

const arraysAndStringsQuestions = [
  createQuestion(
    "AS001",
    "Find the Largest Element",
    "Easy",
    20,
    "Given an array of integers, find and print the largest element.",
    "First line: N\nSecond line: N space-separated integers.",
    "Print the largest element.",
    "1 ≤ N ≤ 100000",
    [
      ["5\n10 20 30 40 50", "50"],
      ["4\n-10 -20 -5 -30", "-5"],
      ["1\n100", "100"],
    ]
  ),
  createQuestion(
    "AS002",
    "Palindrome String",
    "Medium",
    20,
    "Check whether the given string reads the same forwards and backwards.",
    "A single non-empty string.",
    "Print Palindrome or Not Palindrome.",
    "1 ≤ String length ≤ 1000. Comparison is case-sensitive.",
    [
      ["madam", "Palindrome"],
      ["hello", "Not Palindrome"],
      ["racecar", "Palindrome"],
    ]
  ),
  createQuestion(
    "AS003",
    "Second Largest Element",
    "Medium",
    20,
    "Find the second largest distinct element in the given array. If it does not exist, print -1.",
    "First line: N\nSecond line: N space-separated integers.",
    "Print the second largest distinct element or -1.",
    "2 ≤ N ≤ 100000\n0 ≤ Array elements ≤ 100000",
    [
      ["5\n10 20 30 40 50", "40"],
      ["5\n10 20 20 30 30", "20"],
      ["3\n5 5 5", "-1"],
    ]
  ),
];
// ================= EXAMPLE QUESTION HINTS =================

const exampleQuestionHints = {
  DEMO001: [
    "Use the output statement available in your selected programming language.",
    "Place Hello World inside double quotation marks to represent a string.",
    "Print the string exactly as specified without any additional text.",
  ],

  DEMO002: [
    "Read two integer values from the input.",
    "Use the addition operator (+) to calculate their sum.",
    "Display the calculated sum without any additional text.",
  ],

  DEMO003: [
    "Read an integer from the input.",
    "Use the modulo operator (%) to find the remainder when divided by 2.",
    "If the remainder is zero, print Even. Otherwise, print Odd.",
  ],
};
// ================= DEFAULT EXAMPLE ASSESSMENT =================

const defaultAssessment = {
  id: "DEMO001",
  title: "Programming Practice",
  topic: "Programming Fundamentals",
  questions: practiceQuestions.length,
  marks: 30,
};

// ================= QUESTION BANK =================

const questionBank = {
  DEMO001: practiceQuestions,
  ASM024: logicalQuestions,
  ASM007: searchingQuestions,
  ASM023: fundamentalQuestions,
  ASM025: arraysAndStringsQuestions,
};
// ================= COMMON STYLES =================

const panel =
  "rounded-xl border border-gray-200 bg-white";

const primaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white hover:bg-[#913A15] disabled:cursor-not-allowed disabled:opacity-50";

const secondaryButton =
  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719] disabled:cursor-not-allowed disabled:opacity-50";

// ================= HELPER FUNCTIONS =================

const formatTimer = (milliseconds) => {
  const seconds = Math.max(
    0,
    Math.ceil(milliseconds / 1000)
  );

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remaining = seconds % 60;

  return [hours, minutes, remaining]
    .map(value => String(value).padStart(2, "0"))
    .join(":");
};

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) ?? fallback : fallback;
  } catch {
    return fallback;
  }
};

const saveStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

const isPositiveTimestamp = value =>
  Number.isFinite(value) && value > 0;

// ================= ROUTE COMPONENT =================

export default function AttendAssessment() {
  const location = useLocation();

  const isSelectedPractice =
  location.state?.mode === "practice";

const isPracticeMode =
  !location.state?.assessment || isSelectedPractice;

const selectedQuestion =
  location.state?.selectedQuestion || null;

  const assessment =
    location.state?.assessment || defaultAssessment;

 return (
  <CodingWorkspace
    key={`${location.key}-${assessment.id}-${isPracticeMode}`}
    assessment={assessment}
    isPracticeMode={isPracticeMode}
    isSelectedPractice={isSelectedPractice}
    selectedQuestion={selectedQuestion}
  />
);
}

// ================= CODING WORKSPACE =================

function CodingWorkspace({
  assessment,
  isPracticeMode,
  isSelectedPractice,
  selectedQuestion,
}) {
  const navigate = useNavigate();

const questions =
  isSelectedPractice && selectedQuestion
    ? [selectedQuestion]
    : questionBank[assessment?.id] || [];

  // ================= STORAGE KEYS =================
const storageKey = isSelectedPractice
  ? `codedex_student_2_practice_${assessment.id}`
  : isPracticeMode
    ? "codedex_student_2_example_workspace"
    : `codedex_student_2_attempt_${assessment.id}`;

  const submittedKey =
    `codedex_student_2_submitted_${assessment.id}`;

  const [savedAttempt] = useState(() =>
    readStorage(storageKey, {})
  );

  // ================= DURATION TIMER =================

  const [startedAt, setStartedAt] = useState(() => {
    if (isPracticeMode) return null;

    if (isPositiveTimestamp(savedAttempt.startedAt)) {
      return savedAttempt.startedAt;
    }

    if (isPositiveTimestamp(assessment.startedAt)) {
      return assessment.startedAt;
    }

    return null;
  });

  const duration = Number(assessment.duration || 0);

  const endTime =
    startedAt === null
      ? null
      : startedAt + duration * 60 * 1000;

  const [now, setNow] = useState(Date.now());

  // ================= QUESTION STATES =================

  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedHints, setExpandedHints] = useState([]);

  const [selectedLanguages, setSelectedLanguages] =
    useState(savedAttempt.selectedLanguages || {});

  const [codes, setCodes] =
    useState(savedAttempt.codes || {});

  const [markedQuestions, setMarkedQuestions] =
    useState(savedAttempt.markedQuestions || []);

  // ================= CONSOLE STATES =================
const [terminalHeight, setTerminalHeight] = useState(155);

const terminalResizeRef = useRef(null);
const codingPanelRef = useRef(null);
  const [consoleTab, setConsoleTab] =
    useState("Test Cases");

  const [selectedTestCase, setSelectedTestCase] =
    useState(0);

  const [customInput, setCustomInput] =
    useState("");

  const [executionResults, setExecutionResults] =
    useState([]);

  const [consoleOutput, setConsoleOutput] =
    useState("Run your code to view output.");

  const [running, setRunning] = useState(false);

  const [saveStatus, setSaveStatus] =
    useState("Ready");

  // ================= MODAL STATES =================

  const [modal, setModal] = useState(null);
  const [practiceLocked, setPracticeLocked] = useState(false);

  const [submitted, setSubmitted] = useState(
    () =>
      !isPracticeMode &&
      Boolean(readStorage(submittedKey, null))
  );

  // ================= SECURITY STATES =================

  const [isFullscreen, setIsFullscreen] =
    useState(Boolean(document.fullscreenElement));

  const [securityBlocked, setSecurityBlocked] =
    useState(
      !isPracticeMode &&
      (
        !document.fullscreenElement ||
        document.hidden ||
        !document.hasFocus()
      )
    );

  const [violations, setViolations] = useState(
    isPracticeMode
      ? 0
      : Number(savedAttempt.violations) || 0
  );

  const [violationMessage, setViolationMessage] =
    useState(
      "Fullscreen mode is mandatory during the assessment."
    );

  const [violationHistory, setViolationHistory] =
    useState(
      !isPracticeMode &&
      Array.isArray(savedAttempt.violationHistory)
        ? savedAttempt.violationHistory
        : []
    );

  const [resuming, setResuming] = useState(false);

  // ================= REFS =================

  const submittedRef = useRef(submitted);
  const runTimer = useRef(null);
  const editorRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const securityActiveRef = useRef(false);
  const intentionalExitRef = useRef(false);
  const resumePendingRef = useRef(false);

  const violationsRef = useRef(violations);
  const violationHistoryRef = useRef(violationHistory);

  // ================= DERIVED DATA =================

  const currentQuestion = questions[activeIndex];
  const currentHints = isPracticeMode
  ? (
      currentQuestion?.hints ||
      exampleQuestionHints[currentQuestion?.id] ||
      []
    ).slice(0, 3)
  : [];

  const remainingTime =
    endTime === null
      ? duration * 60 * 1000
      : Math.max(0, endTime - now);

  const validAssessment = Boolean(
    questions.length &&
    (
      isPracticeMode ||
      (
        Number.isFinite(duration) &&
        duration > 0
      )
    )
  );

  const selectedLanguage =
    selectedLanguages[currentQuestion?.id];

  const currentLanguage =
    programmingLanguages.includes(selectedLanguage)
      ? selectedLanguage
      : "";

  const currentCode = currentLanguage
    ? (
        typeof codes[currentQuestion.id]?.[currentLanguage] === "string"
          ? codes[currentQuestion.id][currentLanguage]
          : languageTemplates[currentLanguage]
      )
    : "";

  const isAnswered = question => {
    const language = selectedLanguages[question.id];

    if (!programmingLanguages.includes(language)) {
      return false;
    }

    const code = codes[question.id]?.[language];

    return Boolean(
      typeof code === "string" &&
      code.trim() &&
      code.trim() !== languageTemplates[language].trim()
    );
  };

  const answeredCount =
    questions.filter(isAnswered).length;

  const unansweredCount =
    questions.length - answeredCount;

  const totalMarks = questions.reduce(
    (sum, question) => sum + question.marks,
    0
  );

  // Example questions are not locked by fullscreen or timer.

const locked =
  submitted ||
  !validAssessment ||
  (isSelectedPractice && practiceLocked) ||
  (
    !isPracticeMode &&
    (
      remainingTime <= 0 ||
      startedAt === null ||
      !isFullscreen ||
      securityBlocked
    )
  );

  const securityEnabled =
    !isPracticeMode &&
    validAssessment &&
    !submitted &&
    startedAt !== null &&
    remainingTime > 0;

  const canEdit = () => {
    if (locked) return false;

    if (isPracticeMode) return true;

    return (
      Boolean(document.fullscreenElement) &&
      !document.hidden &&
      Date.now() < endTime &&
      !securityActiveRef.current
    );
  };

  // ================= SAVE PROGRESS =================

  const saveProgress = () => {
    return saveStorage(storageKey, {
      codes,
      selectedLanguages,
      markedQuestions,
      startedAt,
      violations: violationsRef.current,
      violationHistory: violationHistoryRef.current,
      savedAt: new Date().toISOString(),
    });
  };

  // ================= EXIT FULLSCREEN =================

  const exitFullscreen = async () => {
    if (isPracticeMode) return;

    intentionalExitRef.current = true;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Browser controls fullscreen exit.
    }
  };

  // ================= RESUME FULLSCREEN =================

  const resumeFullscreen = async () => {
    if (
      isPracticeMode ||
      submittedRef.current ||
      resumePendingRef.current
    ) return;

    if (
      endTime !== null &&
      Date.now() >= endTime
    ) {
      submitAssessment(true);
      return;
    }

    resumePendingRef.current = true;
    setResuming(true);

    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }

      if (
        !document.fullscreenElement ||
        document.hidden ||
        !document.hasFocus()
      ) {
        toast.warning(
          "Return to the assessment window."
        );
        return;
      }

      if (startedAt === null) {
        const currentTime = Date.now();

        const success = saveStorage(storageKey, {
          ...readStorage(storageKey, {}),
          startedAt: currentTime,
        });

        if (!success) {
          toast.error("Unable to save assessment start time.");
          await exitFullscreen();
          return;
        }

        setStartedAt(currentTime);
        setNow(currentTime);
      } else if (Date.now() >= endTime) {
        submitAssessment(true);
        return;
      }

      setIsFullscreen(true);
      setSecurityBlocked(false);

      securityActiveRef.current = false;
      intentionalExitRef.current = false;

      toast.success("Assessment workspace unlocked.");

    } catch {
      toast.error("Fullscreen permission is required.");
    } finally {
      resumePendingRef.current = false;
      setResuming(false);
    }
  };

  // ================= SUBMIT ASSESSMENT =================

  const submitAssessment = (automatic = false) => {
    if (
      isPracticeMode ||
      submittedRef.current ||
      !validAssessment ||
      startedAt === null
    ) return;

    if (!automatic && Date.now() >= endTime) {
      automatic = true;
    }

    if (!automatic && !canEdit()) return;

    const usedLanguages = [
      ...new Set(
        questions
          .map(question => selectedLanguages[question.id])
          .filter(language =>
            programmingLanguages.includes(language)
          )
      ),
    ];

    const submission = {
      assessmentId: assessment.id,
      assessmentTitle: assessment.title,
      studentId: 2,
      studentName: "Sneha Reddy",
      rollNumber: "26CSE002",

      language:
        usedLanguages.length === 1
          ? usedLanguages[0]
          : usedLanguages.length > 1
            ? "Multiple Languages"
            : null,

      languages: usedLanguages,

      startedAt,
      duration,

      submittedAt: new Date().toISOString(),

      submissionType:
        automatic ? "Automatic" : "Manual",

      evaluationStatus: "Pending",
      publicationStatus: "Not Published",

      securityViolations: violationsRef.current,

      securityStatus:
        violationsRef.current === 0
          ? "No Violations"
          : "Violations Detected",

      violationHistory: violationHistoryRef.current,

      answers: questions.map(question => ({
        questionId: question.id,
        questionTitle: question.title,

        language:
          selectedLanguages[question.id] || null,

        sourceCode:
          codes[question.id]?.[
            selectedLanguages[question.id]
          ] ?? "",

        attempted: isAnswered(question),

        totalMarks: question.marks,
      })),
    };

    if (!saveStorage(submittedKey, submission)) {
      toast.error(
        "Unable to save submission. Check browser storage.",
        { toastId: "submission-error" }
      );
      return;
    }

    submittedRef.current = true;
    intentionalExitRef.current = true;

    clearTimeout(runTimer.current);

    setRunning(false);
    setSubmitted(true);
    setModal(null);
    setSecurityBlocked(false);

    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Optional cleanup.
    }

    exitFullscreen();

    toast.success(
      automatic
        ? "Duration ended. Assessment submitted locally."
        : "Assessment submitted successfully in demo mode."
    );
  };

  // ================= ASSESSMENT COUNTDOWN =================

  useEffect(() => {
    if (
      isPracticeMode ||
      !validAssessment ||
      submitted ||
      startedAt === null
    ) return;

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);

  }, [
    isPracticeMode,
    validAssessment,
    submitted,
    startedAt,
  ]);

  // ================= AUTOMATIC SUBMISSION =================

  useEffect(() => {
    if (
      !isPracticeMode &&
      validAssessment &&
      startedAt !== null &&
      remainingTime <= 0 &&
      !submitted &&
      !submittedRef.current
    ) {
      submitAssessment(true);
    }

  }, [
    isPracticeMode,
    validAssessment,
    startedAt,
    remainingTime,
    submitted,
    now,
  ]);

  // ================= AUTOSAVE =================

  useEffect(() => {
    if (!validAssessment || submitted) return;

    if (
      !isPracticeMode &&
      (
        startedAt === null ||
        Date.now() >= endTime
      )
    ) return;

    const success = saveProgress();

    setSaveStatus(
      success ? "Autosaved" : "Save Failed"
    );

  }, [
    codes,
    selectedLanguages,
    markedQuestions,
    startedAt,
    violations,
    violationHistory,
    isPracticeMode,
    validAssessment,
    submitted,
    storageKey,
    endTime,
  ]);

  useEffect(() => {
    return () => clearTimeout(runTimer.current);
  }, []);

  // ================= SECURITY MONITORING =================
  // Runs only for timed assessments.

  useEffect(() => {
    if (!securityEnabled) return;

    const registerViolation = (
      message,
      shouldLock = true
    ) => {
      if (
        submittedRef.current ||
        intentionalExitRef.current
      ) return;

      if (
        shouldLock &&
        securityActiveRef.current
      ) return;

      violationsRef.current += 1;

      violationHistoryRef.current = [
        ...violationHistoryRef.current,
        {
          message,
          detectedAt: new Date().toISOString(),
        },
      ];

      setViolations(violationsRef.current);

      setViolationHistory(
        violationHistoryRef.current
      );

      if (shouldLock) {
        securityActiveRef.current = true;

        setSecurityBlocked(true);
        setViolationMessage(message);
        setModal(null);
      }

      const previous = readStorage(storageKey, {});

      saveStorage(storageKey, {
        ...previous,
        startedAt,
        violations: violationsRef.current,
        violationHistory:
          violationHistoryRef.current,
      });

      toast.warning(message, {
        toastId: shouldLock
          ? "security-lock"
          : "restricted-action",
      });
    };

    // ================= FULLSCREEN EXIT =================

    const handleFullscreenChange = () => {
      const fullscreen =
        Boolean(document.fullscreenElement);

      setIsFullscreen(fullscreen);

      if (!fullscreen) {
        registerViolation(
          "Fullscreen exited. Assessment workspace locked."
        );
      }
    };

    // ================= BROWSER TAB SWITCH =================

    const handleVisibilityChange = () => {
      if (document.hidden) {
        registerViolation(
          "Tab switching detected. Assessment locked."
        );
      }
    };

    // ================= WINDOW SWITCH =================

    const handleWindowBlur = () => {
      if (resumePendingRef.current) return;

      registerViolation(
        "Window switching detected. Return to the assessment."
      );
    };

    const handleWindowFocus = () => {
      if (resumePendingRef.current) return;

      if (!document.fullscreenElement) {
        registerViolation(
          "Fullscreen mode exited. Assessment locked."
        );
      }
    };

    // ================= COPY CUT PASTE =================

    const blockClipboard = event => {
      event.preventDefault();
      event.stopImmediatePropagation();

      registerViolation(
        "Copy, cut and paste are not allowed.",
        false
      );
    };

    // ================= RIGHT CLICK =================

    const blockContextMenu = event => {
      event.preventDefault();
      event.stopImmediatePropagation();

      registerViolation(
        "Right-click is disabled during the assessment.",
        false
      );
    };

    // ================= DRAG AND DROP =================

    const blockDrop = event => {
      event.preventDefault();
      event.stopImmediatePropagation();

      registerViolation(
        "Dragging and dropping content is prohibited.",
        false
      );
    };

    // ================= KEYBOARD SHORTCUTS =================

    const blockShortcuts = event => {
      const key = String(
        event.key || ""
      ).toLowerCase();

      const ctrl = event.ctrlKey;
      const meta = event.metaKey;
      const alt = event.altKey;
      const shift = event.shiftKey;

      const windowsKey =
        key === "meta" ||
        key === "os" ||
        event.code === "MetaLeft" ||
        event.code === "MetaRight";

      const restrictedControl =
        (ctrl || meta) &&
        [
          "n",
          "t",
          "w",
          "r",
          "l",
          "c",
          "v",
          "x",
          "u",
          "p",
          "o",
          "tab",
          "pageup",
          "pagedown",
          "escape",
        ].includes(key);

      const restrictedSystem =
        windowsKey ||
        meta ||
        (alt && key === "tab") ||
        (alt && key === "escape") ||
        (alt && key === "f4") ||
        (ctrl && key === "escape");

      const restrictedDeveloper =
        (ctrl || meta) &&
        shift &&
        ["i", "j", "c", "k", "n", "t"].includes(key);

      const restrictedFunction =
        ["f5", "f11", "f12"].includes(key);

      const restrictedClipboard =
        (
          shift &&
          ["insert", "delete"].includes(key)
        ) ||
        (ctrl && key === "insert");

      const restrictedNavigation =
        alt &&
        ["arrowleft", "arrowright"].includes(key);

      if (
        restrictedControl ||
        restrictedSystem ||
        restrictedDeveloper ||
        restrictedFunction ||
        restrictedClipboard ||
        restrictedNavigation
      ) {
        if (event.cancelable) {
          event.preventDefault();
        }

        event.stopPropagation();
        event.stopImmediatePropagation();

        if (event.repeat) return;

        registerViolation(
          "Restricted keyboard shortcut detected.",
          restrictedSystem || key === "tab"
        );
      }
    };

    // ================= PAGE REFRESH WARNING =================

    const handleBeforeUnload = event => {
      if (
        submittedRef.current ||
        intentionalExitRef.current
      ) return;

      event.preventDefault();
      event.returnValue = "";
    };

    // ================= REGISTER EVENTS =================

    const documentEvents = [
      ["fullscreenchange", handleFullscreenChange, false],
      ["visibilitychange", handleVisibilityChange, false],
      ["copy", blockClipboard, true],
      ["cut", blockClipboard, true],
      ["paste", blockClipboard, true],
      ["contextmenu", blockContextMenu, true],
      ["drop", blockDrop, true],
      ["keydown", blockShortcuts, true],
    ];

    documentEvents.forEach(
      ([event, handler, capture]) => {
        document.addEventListener(
          event,
          handler,
          capture
        );
      }
    );

    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);
    window.addEventListener("beforeunload", handleBeforeUnload);

    setIsFullscreen(Boolean(document.fullscreenElement));

    if (
      !document.fullscreenElement ||
      document.hidden ||
      !document.hasFocus()
    ) {
      setSecurityBlocked(true);
    }

    // ================= CLEANUP EVENTS =================

    return () => {
      documentEvents.forEach(
        ([event, handler, capture]) => {
          document.removeEventListener(
            event,
            handler,
            capture
          );
        }
      );

      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };

  }, [
    securityEnabled,
    storageKey,
    startedAt,
  ]);

// ================= PRACTICE SECURITY MONITORING =================

useEffect(() => {
  if (!isSelectedPractice) return;

  const lockPractice = () => {
    setPracticeLocked(true);
  };

  const blockWindowsTab = (event) => {
    const key = String(event.key || "").toLowerCase();

    if (event.metaKey && key === "tab") {
      if (event.cancelable) {
        event.preventDefault();
      }

      event.stopImmediatePropagation();

      lockPractice();
    }
  };

  const handleVisibilityChange = () => {
    if (document.hidden) {
      lockPractice();
    }
  };

  window.addEventListener("blur", lockPractice);

  window.addEventListener(
    "keydown",
    blockWindowsTab,
    true
  );

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  return () => {
    window.removeEventListener("blur", lockPractice);

    window.removeEventListener(
      "keydown",
      blockWindowsTab,
      true
    );

    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  };
}, [isSelectedPractice]);
// ================= TERMINAL RESIZE =================

const startTerminalResize = (event) => {
  if (locked || event.button !== 0) return;

  event.preventDefault();

  terminalResizeRef.current = {
    startY: event.clientY,
    startHeight: terminalHeight,
  };

  event.currentTarget.setPointerCapture(
    event.pointerId
  );
};

const resizeTerminal = (event) => {
  if (!terminalResizeRef.current) return;

  const { startY, startHeight } =
    terminalResizeRef.current;

  const panelHeight =
    codingPanelRef.current?.clientHeight || 650;

  const maxHeight = Math.max(44, panelHeight - 240);

  const newHeight =
    startHeight + startY - event.clientY;

  setTerminalHeight(
    Math.max(44, Math.min(maxHeight, newHeight))
  );
};

const stopTerminalResize = () => {
  terminalResizeRef.current = null;
};
  // ================= LANGUAGE SELECTION =================

  const changeLanguage = language => {
    if (
      !canEdit() ||
      running ||
      !programmingLanguages.includes(language)
    ) return;

    setSelectedLanguages(previous => ({
      ...previous,
      [currentQuestion.id]: language,
    }));

    setExecutionResults([]);

    setConsoleOutput(
      `${language} selected. Write your program.`
    );

    setConsoleTab("Test Cases");
  };

  // ================= UPDATE SOURCE CODE =================

  const updateCode = value => {
    if (
      !canEdit() ||
      running ||
      !currentLanguage
    ) return;

    setCodes(previous => ({
      ...previous,

      [currentQuestion.id]: {
        ...(
          typeof previous[currentQuestion.id] === "object"
            ? previous[currentQuestion.id]
            : {}
        ),

        [currentLanguage]: value,
      },
    }));

    setExecutionResults([]);

    setConsoleOutput(
      "Code changed. Run again to view output."
    );
  };
// ================= QUESTION HINTS =================

const toggleHint = (index) => {
  if (!isPracticeMode || locked) return;

  setExpandedHints(previous =>
    previous.includes(index)
      ? previous.filter(item => item !== index)
      : [...previous, index]
  );
};

useEffect(() => {
  setExpandedHints([]);
}, [currentQuestion?.id]);
  // ================= QUESTION NAVIGATION =================

  const changeQuestion = index => {
    if (
      !canEdit() ||
      running ||
      index < 0 ||
      index >= questions.length
    ) return;

    setActiveIndex(index);
    setSelectedTestCase(0);
    setExecutionResults([]);
    setCustomInput("");

    setConsoleOutput(
      "Run your code to view output."
    );

    setConsoleTab("Test Cases");
  };

  // ================= MARK FOR REVIEW =================

  const toggleReview = () => {
    if (!canEdit()) return;

    const id = currentQuestion.id;

    setMarkedQuestions(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  // ================= MANUAL SAVE =================

  const manualSave = () => {
    if (!canEdit()) return;

    const success = saveProgress();

    setSaveStatus(
      success ? "Saved" : "Save Failed"
    );

    if (success) {
      toast.success("Code saved successfully.");
    } else {
      toast.error("Unable to save code.");
    }
  };

  // ================= RESET CODE =================

  const resetCode = () => {
    if (
      !canEdit() ||
      running ||
      !currentLanguage
    ) return;

    setCodes(previous => ({
      ...previous,

      [currentQuestion.id]: {
        ...(
          typeof previous[currentQuestion.id] === "object"
            ? previous[currentQuestion.id]
            : {}
        ),

        [currentLanguage]:
          languageTemplates[currentLanguage],
      },
    }));

    setExecutionResults([]);
    setConsoleOutput("Code editor reset.");
    setModal(null);

    toast.info("Code reset successfully.");
  };

  // ================= DEMO CODE EXECUTION =================

  const runCode = () => {
    if (!canEdit() || running) return;

    if (!currentLanguage) {
      toast.warning("Select a programming language first.");
      return;
    }

    if (!isAnswered(currentQuestion)) {
      toast.warning("Write your program before running.");
      return;
    }
setRunning(true);
setConsoleTab("Output");
setExecutionResults([]);

setTerminalHeight(prev => {
  const maxHeight = Math.max(
    44,
    (codingPanelRef.current?.clientHeight || 650) - 240
  );

  return Math.min(maxHeight, Math.max(prev, 200));
});
    setConsoleOutput("Preparing demonstration output...");

    runTimer.current = setTimeout(() => {
      if (submittedRef.current) return;

      const results = currentQuestion.testCases.map(
        testCase => ({
          ...testCase,
          actualOutput: null,
          status: "Not Evaluated",
        })
      );

      setExecutionResults(results);

      setConsoleOutput(
        `Language: ${currentLanguage}\n\n` +
        "Execution Status: Not Evaluated\n\n" +
        "Demo Mode: Source code has not been executed.\n" +
        "Actual compilation and execution require backend integration."
      );

      setRunning(false);

      toast.info("Demo execution completed.");

    }, 700);
  };

  // ================= CUSTOM INPUT =================

  const runCustomInput = () => {
    if (!canEdit() || running) return;

    if (!currentLanguage) {
      toast.warning("Select a programming language first.");
      return;
    }

    if (!isAnswered(currentQuestion)) {
      toast.warning("Write your program first.");
      return;
    }

    setConsoleTab("Output");
    setExecutionResults([]);

    setConsoleOutput(
      `Language: ${currentLanguage}\n\n` +
      `Custom Input:\n${customInput || "(Empty input)"}\n\n` +
      "Actual execution requires backend integration."
    );

    toast.info("Custom input prepared.");
  };

  // ================= EXIT ASSESSMENT =================

  const handleExitAssessment = async () => {
    if (isPracticeMode) return;

    if (Date.now() >= endTime) {
      submitAssessment(true);
      return;
    }

    if (!canEdit()) return;

    if (!saveProgress()) {
      toast.error(
        "Unable to save progress before exiting."
      );
      return;
    }

    intentionalExitRef.current = true;

    clearTimeout(runTimer.current);

    await exitFullscreen();

    navigate("/student/assigned-assessments", {
      replace: true,
    });
  };

  // ================= EDITOR KEYBOARD HANDLER =================

  const handleEditorKeyDown = event => {
    if (
      event.key !== "Tab" ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey ||
      !canEdit() ||
      running
    ) return;

    event.preventDefault();

    const element = event.currentTarget;
    const start = element.selectionStart;
    const end = element.selectionEnd;

    updateCode(
      currentCode.substring(0, start) +
      "    " +
      currentCode.substring(end)
    );

    requestAnimationFrame(() => {
      element.selectionStart =
        element.selectionEnd = start + 4;
    });
  };

  // ================= INVALID ASSESSMENT =================

  if (!validAssessment) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-white">

        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="light"
        />

        <section className={`${panel} max-w-lg p-10 text-center`}>

          <FiAlertTriangle
            size={45}
            className="mx-auto mb-4 text-[#AD4719]"
          />

          <h2 className="text-xl font-bold text-gray-800">
            Assessment Unavailable
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Questions are not available for this assessment.
          </p>

          <button
            onClick={async () => {
              await exitFullscreen();

              navigate("/student/assigned-assessments");
            }}
            className={`${primaryButton} mx-auto mt-6`}
          >
            <FiArrowLeft />
            View Assigned Assessments
          </button>

        </section>
      </div>
    );
  }

  // ================= SUBMISSION SUCCESS =================

  if (submitted) {
    const savedSubmission =
      readStorage(submittedKey, {});

    const submittedAnswers =
      savedSubmission.answers || [];

    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-white">

        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="light"
          style={{ zIndex: 10000 }}
        />

        <section className={`${panel} w-full max-w-lg p-8 text-center`}>

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
            <FiCheckCircle size={45} />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-gray-800">
            Assessment Submitted
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            {assessment.title}
          </p>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Your solutions have been submitted locally.
            Evaluation and faculty result publication
            require backend integration.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">

            {[
              ["Total Questions", questions.length],
              [
                "Answered",
                submittedAnswers.filter(
                  answer => answer.attempted
                ).length,
              ],
              ["Total Marks", totalMarks],
              [
                "Security Violations",
                savedSubmission.securityViolations ?? violations,
              ],
            ].map(([label, value]) => (

              <div
                key={label}
                className="rounded-lg bg-[#FFF3EB] p-4"
              >
                <p className="text-xs text-gray-500">
                  {label}
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#AD4719]">
                  {value}
                </h3>
              </div>

            ))}

          </div>

          <button
            onClick={() =>
              navigate("/student/assigned-assessments", {
                replace: true,
              })
            }
            className={`${primaryButton} mt-6 w-full`}
          >
            Back to Assigned Assessments
          </button>

        </section>
      </div>
    );
  }

  // ================= MAIN CODING WORKSPACE =================

  return (
    <div
      className={
        isPracticeMode
          ? "relative flex h-[calc(100dvh-56px)] min-h-[650px] w-full flex-col overflow-hidden bg-white text-gray-800"
          : "fixed inset-0 z-[9000] flex h-dvh w-full flex-col overflow-hidden bg-gray-50 text-gray-800"
      }
    >

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        theme="light"
        style={{ zIndex: 100000 }}
      />

{/* ================= PRACTICE SECURITY POPUP ================= */}

{isSelectedPractice && practiceLocked && (
  <div
    className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
  >
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 text-center shadow-xl">

      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
        <FiAlertTriangle size={32} />
      </div>

      <h2 className="text-xl font-bold text-gray-800">
        Restricted Activity Detected
      </h2>

      <p className="mt-3 text-sm leading-6 text-gray-500">
        Window switching or leaving the coding workspace
        is not allowed during practice.
      </p>

      <p className="mt-3 text-sm font-medium text-red-600">
        Your coding workspace has been temporarily locked.
      </p>

      <button
        onClick={() => {
          if (
            document.hidden ||
            !document.hasFocus()
          ) return;

          setPracticeLocked(false);

          toast.success("Practice workspace unlocked.");
        }}
        className={`${primaryButton} mt-6 w-full`}
      >
        <FiLock size={17} />
        Resume Practice
      </button>

    </div>
  </div>
)}
      {/* ================= TOP HEADER ================= */}

      <header className="shrink-0 border-b border-gray-200 bg-white px-5 py-3">

        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* LOGO */}

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#AD4719] text-white">
              <FiCode size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide text-[#AD4719]">
                CODEDEX
              </h1>

              <p className="text-xs text-gray-500">
                {assessment.title}
              </p>
            </div>

          </div>

          {/* MODE AND SECURITY STATUS */}

          <div className="flex flex-wrap items-center gap-3">

          {isPracticeMode ? (

              <span className="rounded-lg bg-[#FFF3EB] px-3 py-2 text-xs font-semibold text-[#AD4719]">
                {isSelectedPractice ? "Practice Mode" : "Example Mode"}
              </span>

            ) : (

              <>
                <span className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                  locked
                    ? "bg-red-50 text-red-600"
                    : "bg-green-50 text-green-700"
                }`}>

                  <FiShield size={15} />

                  {locked
                    ? "Workspace Locked"
                    : "Security Monitoring Active"}

                </span>

                <span className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">
                  Violations: {violations}
                </span>
              </>

            )}

            <span className="flex items-center gap-2 text-xs text-gray-500">

              <FiSave className="text-[#AD4719]" />

              {saveStatus}

            </span>

          </div>

          {/* TIMER AND SUBMISSION - ASSESSMENT ONLY */}

          {!isPracticeMode && (

            <div className="flex flex-wrap items-center gap-3">

              <div className={`flex items-center gap-3 rounded-lg border px-4 py-2 ${
                remainingTime < 300000
                  ? "border-red-200 bg-red-50 text-red-600"
                  : "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
              }`}>

                <FiClock size={22} />

                <div>
                  <p className="text-[10px] font-semibold">
                    TIME REMAINING
                  </p>

                  <h3 className="font-mono text-lg font-bold">
                    {formatTimer(remainingTime)}
                  </h3>
                </div>

              </div>

              <button
                disabled={locked || running}
                onClick={() => setModal("submit")}
                className={primaryButton}
              >
                <FiSend size={16} />
                Submit Assessment
              </button>

              <button
                disabled={locked || running}
                onClick={() => setModal("exit")}
                title="Exit Assessment"
                className={secondaryButton}
              >
                <FiLogOut size={17} />
              </button>

            </div>

          )}

        </div>

      </header>

      {/* ================= QUESTION NAVIGATION ================= */}

      <section className="shrink-0 border-b border-gray-200 bg-white px-5 py-3">

        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* QUESTION SELECTION */}

          <div className="flex flex-wrap items-center gap-3">

            <button
              disabled={
                activeIndex === 0 ||
                locked ||
                running
              }
              onClick={() =>
                changeQuestion(activeIndex - 1)
              }
              aria-label="Previous question"
              className={secondaryButton}
            >
              <FiChevronLeft size={19} />
            </button>

            <select
              value={activeIndex}
              disabled={locked || running}
              onChange={event =>
                changeQuestion(Number(event.target.value))
              }
              aria-label="Select question"
              className="min-w-[200px] max-w-full cursor-pointer rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium outline-none focus:border-[#AD4719]"
            >

              {questions.map((question, index) => (

                <option
                  key={question.id}
                  value={index}
                >
                  {index + 1}. {question.title}

                  {isAnswered(question)
                    ? " - Answered"
                    : ""}
                </option>

              ))}

            </select>

            <button
              disabled={
                activeIndex === questions.length - 1 ||
                locked ||
                running
              }
              onClick={() =>
                changeQuestion(activeIndex + 1)
              }
              aria-label="Next question"
              className={secondaryButton}
            >
              <FiChevronRight size={19} />
            </button>

          </div>

          {/* QUESTION NUMBER BUTTONS */}

          <div className="flex flex-wrap gap-2">

            {questions.map((question, index) => (

              <button
                key={question.id}
                disabled={locked || running}
                onClick={() => changeQuestion(index)}
                className={`relative h-9 w-9 cursor-pointer rounded-lg border text-xs font-semibold ${
                  activeIndex === index
                    ? "border-[#AD4719] bg-[#AD4719] text-white"
                    : isAnswered(question)
                      ? "border-green-200 bg-green-50 text-green-700"
                      : "border-gray-200 bg-gray-50 text-gray-600"
                }`}
              >

                {index + 1}

                {markedQuestions.includes(question.id) && (
                  <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border border-white bg-amber-400" />
                )}

              </button>

            ))}

          </div>

          {/* PROGRESS INFORMATION */}

          <div className="flex flex-wrap items-center gap-4 text-xs">

            <span className="text-green-600">
              Answered: <strong>{answeredCount}</strong>
            </span>

            <span className="text-gray-500">
              Unanswered: <strong>{unansweredCount}</strong>
            </span>

            {!isPracticeMode && (
              <span className="text-amber-600">
                Review: <strong>{markedQuestions.length}</strong>
              </span>
            )}

          </div>

        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100">

          <div
            className="h-full rounded-full bg-[#AD4719] transition-all duration-500"
            style={{
              width: `${answeredCount / questions.length * 100}%`,
            }}
          />

        </div>

      </section>

      {/* ================= CODING PLATFORM ================= */}

      <main
        inert={!isPracticeMode && locked ? true : undefined}
        className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-y-auto p-3 lg:grid-cols-12 lg:overflow-hidden"
      >

        {/* ================= LEFT PROBLEM PANEL ================= */}

        <section className={`${panel} flex min-h-0 flex-col overflow-hidden lg:col-span-5`}>

          <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-4 py-3">

            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <FiClipboard className="text-[#AD4719]" />
              Problem Statement
            </h2>

            <span className="text-xs text-gray-500">
              {activeIndex + 1}/{questions.length}
            </span>

          </div>

          {/* QUESTION CONTENT */}

          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto codedex-sidebar-scroll p-5">

            <div>

              <h2 className="text-xl font-bold">
                {activeIndex + 1}. {currentQuestion.title}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-2">

                <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                  currentQuestion.difficulty === "Easy"
                    ? "bg-green-50 text-green-700"
                    : currentQuestion.difficulty === "Medium"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-red-50 text-red-600"
                }`}>
                  {currentQuestion.difficulty}
                </span>

                {!isPracticeMode && (
                  <span className="rounded-full bg-[#FFF3EB] px-3 py-1.5 text-xs font-medium text-[#AD4719]">
                    {currentQuestion.marks} Marks
                  </span>
                )}

                {isAnswered(currentQuestion) && (
                  <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs text-green-700">
                    Answered
                  </span>
                )}

              </div>

            </div>

            {[
              ["Description", currentQuestion.description],
              ["Input Format", currentQuestion.inputFormat],
              ["Output Format", currentQuestion.outputFormat],
              ["Constraints", currentQuestion.constraints],
            ].map(([label, value]) => (

              <div key={label}>

                <h3 className="mb-2 text-sm font-semibold">
                  {label}
                </h3>

                <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
                  {value}
                </p>

              </div>

            ))}

            {/* SAMPLE TEST CASES */}

            <section>

              <h3 className="mb-4 text-sm font-semibold">
                Sample Test Cases
              </h3>

              <div className="space-y-4">

                {currentQuestion.testCases.map(
                  (testCase, index) => (

                    <div
                      key={testCase.id}
                      className="overflow-hidden rounded-xl border border-gray-200"
                    >

                      <div className="border-b border-gray-100 bg-gray-50 p-3 text-xs font-semibold">
                        Example {index + 1}
                      </div>

                      <div className="grid grid-cols-2 divide-x divide-gray-200">

                        <div className="min-w-0 p-4">

                          <p className="mb-2 text-xs font-semibold text-gray-500">
                            Input
                          </p>

                          <pre className="whitespace-pre-wrap break-words text-xs">
                            {testCase.input || "(No input)"}
                          </pre>

                        </div>

                        <div className="min-w-0 p-4">

                          <p className="mb-2 text-xs font-semibold text-gray-500">
                            Expected Output
                          </p>

                          <pre className="whitespace-pre-wrap break-words text-xs">
                            {testCase.output}
                          </pre>

                        </div>

                      </div>

                    </div>

                  )
                )}

                           </div>

            </section>

            {/* ================= QUESTION HINTS ================= */}

            {isPracticeMode && currentHints.length > 0 && (

              <section>

                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">

                  <FiInfo
                      size={16}
                      className="text-[#AD4719]"
                    />
                  Hints
                </h3>
                <div className="overflow-hidden rounded-xl border border-gray-200">
                  {currentHints.map((hint, index) => (
                    <div
                      key={index}
                      className={
                        index !== currentHints.length - 1
                          ? "border-b border-gray-200"
                          : ""
                      }
                    >

                      <button
                        type="button"
                        disabled={locked}
                        aria-expanded={expandedHints.includes(index)}
                        onClick={() => toggleHint(index)}
                        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-700 disabled:cursor-not-allowed"
                      >

                        <span>Hint {index + 1}</span>

                        <FiChevronRight
                          size={17}
                          className={`text-gray-500 transition-transform duration-200 ${
                            expandedHints.includes(index)
                              ? "rotate-90"
                              : ""
                          }`}
                        />

                      </button>

                      {expandedHints.includes(index) && (

                        <div className="border-t border-gray-100 bg-gray-50 px-4 py-4">

                          <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">

                            {hint}

                          </p>

                        </div>

                      )}

                    </div>

                  ))}

                </div>

              </section>

            )}

          </div>


          {/* MARK FOR REVIEW - ASSESSMENT ONLY */}

          {!isPracticeMode && (

            <div className="shrink-0 border-t border-gray-200 p-4">

              <button
                disabled={locked}
                onClick={toggleReview}
                className={`${secondaryButton} w-full ${
                  markedQuestions.includes(currentQuestion.id)
                    ? "border-amber-200 bg-amber-50 text-amber-700"
                    : ""
                }`}
              >

                <FiFlag size={16} />

                {markedQuestions.includes(currentQuestion.id)
                  ? "Remove Review Mark"
                  : "Mark for Review"}

              </button>

            </div>

          )}

        </section>

        {/* ================= RIGHT CODING PANEL ================= */}

            <div
            ref={codingPanelRef}
            className="flex min-h-[650px] min-w-0 flex-col gap-0 lg:col-span-7 lg:min-h-0"
          >

          {/* ================= CODE EDITOR ================= */}

          <section className={`${panel} flex min-h-[230px] flex-1 flex-col overflow-hidden`}>

            {/* EDITOR HEADER */}

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-3">

              <h2 className="flex items-center gap-2 text-sm font-semibold">

                <FiCode className="text-[#AD4719]" />

                Code Editor

              </h2>

              <div className="flex flex-wrap items-center gap-2">

                {/* LANGUAGE SELECTION */}

                <select
                  value={currentLanguage}
                  disabled={locked || running}
                  onChange={event =>
                    changeLanguage(event.target.value)
                  }
                  aria-label="Select programming language"
                  className="min-w-[150px] cursor-pointer rounded-lg border border-[#EACDBB] bg-[#FFF3EB] px-4 py-2.5 text-xs font-semibold text-[#AD4719] outline-none"
                >

                  <option value="" disabled>
                    Select Language
                  </option>

                  {programmingLanguages.map(language => (

                    <option
                      key={language}
                      value={language}
                    >
                      {language}
                    </option>

                  ))}

                </select>

                <button
                  disabled={
                    locked ||
                    running ||
                    !currentLanguage
                  }
                  onClick={() => setModal("reset")}
                  title="Reset Code"
                  className={secondaryButton}
                >
                  <FiRefreshCw size={15} />
                </button>

              </div>

            </div>

            {/* ================= EDITOR BODY ================= */}

            {!currentLanguage ? (

              <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-gray-50 p-6 text-center">

                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF3EB] text-[#AD4719]">
                  <FiCode size={30} />
                </div>

                <h3 className="text-base font-semibold">
                  Select Programming Language
                </h3>

                <p className="mt-2 max-w-sm text-xs leading-6 text-gray-500">
                  Choose your preferred programming language
                  from the dropdown above to start writing
                  your solution.
                </p>

              </div>

            ) : (

              <div className="flex min-h-0 flex-1 overflow-hidden bg-gray-50">

                {/* LINE NUMBERS */}

                <div className="w-12 shrink-0 select-none overflow-hidden border-r border-gray-200 bg-gray-100 py-4 text-right">

                  <div
                    ref={lineNumbersRef}
                    className="px-3 font-mono text-sm leading-7 text-gray-400"
                  >

                    {currentCode.split("\n").map((_, index) => (

                      <div key={index}>
                        {index + 1}
                      </div>

                    ))}

                  </div>

                </div>

                {/* SOURCE CODE EDITOR */}

                <textarea
                  key={`${currentQuestion.id}-${currentLanguage}`}
                  ref={editorRef}
                  value={currentCode}
                  readOnly={locked || running}
                  spellCheck={false}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  aria-label="Source code editor"
                  wrap="off"
                  onChange={event =>
                    updateCode(event.target.value)
                  }
                  onScroll={event => {
                    if (lineNumbersRef.current) {
                      lineNumbersRef.current.style.transform =
                        `translateY(-${event.currentTarget.scrollTop}px)`;
                    }
                  }}
                  onKeyDown={handleEditorKeyDown}
                  className="min-h-0 w-full flex-1 resize-none overflow-auto bg-gray-50 p-4 font-mono text-sm leading-7 text-gray-800 outline-none codedex-sidebar-scroll"
                />

              </div>

            )}

            {/* EDITOR FOOTER */}
              <div className="relative flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-gray-200 p-3">

                <div
                  onPointerDown={startTerminalResize}
                  onPointerMove={resizeTerminal}
                  onPointerUp={stopTerminalResize}
                  onPointerCancel={stopTerminalResize}
                  onLostPointerCapture={stopTerminalResize}
                  className="absolute inset-x-0 -top-[3px] z-30 h-[7px] cursor-ns-resize touch-none select-none bg-transparent"
                />

                <div className="flex flex-wrap gap-3 text-xs text-gray-500">

                <span>
                  {currentLanguage || "No language selected"}
                </span>

                <span>
                  Lines: {
                    currentLanguage
                      ? currentCode.split("\n").length
                      : 0
                  }
                </span>

                <span>UTF-8</span>

              </div>

              <div className="flex gap-2">

                <button
                  disabled={locked || running}
                  onClick={manualSave}
                  className={secondaryButton}
                >
                  <FiSave size={15} />
                  Save
                </button>

                <button
                  disabled={
                    locked ||
                    running ||
                    !currentLanguage
                  }
                  onClick={runCode}
                  className={primaryButton}
                >
                  <FiPlay size={15} />

                  {running
                    ? "Running..."
                    : "Run Code"}

                </button>

              </div>

            </div>

          </section>

          {/* ================= TEST CASE CONSOLE ================= */}

        

           <section
            className={`${panel} relative flex shrink-0 flex-col overflow-hidden`}
            style={{
              height: `${terminalHeight}px`,
            }}
          >
            {/* Invisible border resize area */}

          

            {/* CONSOLE TABS */}

            <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-gray-200 px-3 hide-scrollbar">

              {[
                ["Test Cases", FiClipboard],
                ["Custom Input", FiCode],
                ["Output", FiTerminal],
              ].map(([tab, Icon]) => (

                <button
                  key={tab}
                  disabled={locked}
                  onClick={() => setConsoleTab(tab)}
                  className={`flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold ${
                    consoleTab === tab
                      ? "border-[#AD4719] text-[#AD4719]"
                      : "border-transparent text-gray-500"
                  }`}
                >

                  <Icon size={15} />

                  {tab}

                </button>

              ))}

            </div>

            <div className="min-h-0 flex-1 overflow-y-auto codedex-sidebar-scroll p-4">

              {/* ================= TEST CASES ================= */}

              {consoleTab === "Test Cases" && (

                <>
                  <div className="mb-4 flex flex-wrap gap-2">

                    {currentQuestion.testCases.map(
                      (_, index) => (

                        <button
                          key={index}
                          disabled={locked}
                          onClick={() =>
                            setSelectedTestCase(index)
                          }
                          className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-medium ${
                            selectedTestCase === index
                              ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                              : "border-gray-200 text-gray-600"
                          }`}
                        >
                          Case {index + 1}
                        </button>

                      )
                    )}

                  </div>

                  <div className="grid grid-cols-2 gap-4">

                    <div className="min-w-0 rounded-lg bg-gray-50 p-4">

                      <p className="mb-3 text-xs font-semibold text-gray-500">
                        Input
                      </p>

                      <pre className="whitespace-pre-wrap break-words font-mono text-sm">
                        {
                          currentQuestion.testCases[
                            selectedTestCase
                          ]?.input || "(No input)"
                        }
                      </pre>

                    </div>

                    <div className="min-w-0 rounded-lg bg-gray-50 p-4">

                      <p className="mb-3 text-xs font-semibold text-gray-500">
                        Expected Output
                      </p>

                      <pre className="whitespace-pre-wrap break-words font-mono text-sm">
                        {
                          currentQuestion.testCases[
                            selectedTestCase
                          ]?.output
                        }
                      </pre>

                    </div>

                  </div>
                </>

              )}

              {/* ================= CUSTOM INPUT ================= */}

              {consoleTab === "Custom Input" && (

                <>
                  <textarea
                    value={customInput}
                    disabled={locked || running}
                    onChange={event =>
                      setCustomInput(event.target.value)
                    }
                    placeholder="Enter custom input..."
                    rows={4}
                    className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-4 font-mono text-sm outline-none focus:border-[#AD4719]"
                  />

                  <button
                    disabled={
                      locked ||
                      running ||
                      !currentLanguage
                    }
                    onClick={runCustomInput}
                    className={`${primaryButton} mt-3`}
                  >
                    <FiPlay size={15} />
                    Run Custom Input
                  </button>
                </>

              )}

              {/* ================= OUTPUT ================= */}

              {consoleTab === "Output" && (

                <div className="space-y-4">

                  <pre className="whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 font-mono text-xs leading-6">
                    {consoleOutput}
                  </pre>

                  {executionResults.map((result, index) => (

                    <div
                      key={result.id}
                      className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
                    >

                      <span className="text-xs font-medium">
                        Test Case {index + 1}
                      </span>

                      <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs text-gray-600">
                        {result.status}
                      </span>

                    </div>

                  ))}

                </div>

              )}

            </div>

          </section>

        </div>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-gray-200 bg-white px-5 py-2 text-[11px] text-gray-500">

        {isPracticeMode ? (

          <>
            <span>
              CODEDEX · Example Questions
            </span>

            <span>
              Unlimited Practice Time
            </span>
          </>

        ) : (

          <>
            <span>
              Assessment ID: {assessment.id}

              {" · "}

              Duration: {duration} Minutes

              {" · "}

              Total Marks: {totalMarks}
            </span>

            <span className="flex items-center gap-2">
              <FiShield className="text-[#AD4719]" />
              Security Monitoring Enabled
            </span>
          </>

        )}

      </footer>

      {/* ================= CONFIRMATION MODALS ================= */}

      {modal && (

        <div
          onClick={() => setModal(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4"
        >

          <div
            role="dialog"
            aria-modal="true"
            onClick={event => event.stopPropagation()}
            className="w-full max-w-[500px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white p-6 shadow-xl"
          >

            <div className="flex items-center justify-between gap-3">

              <h2 className="text-lg font-bold">

                {modal === "submit"
                  ? "Submit Assessment"
                  : modal === "reset"
                    ? "Reset Code"
                    : "Exit Assessment"}

              </h2>

              <button
                onClick={() => setModal(null)}
                aria-label="Close confirmation"
                className="cursor-pointer text-gray-400 hover:text-gray-800"
              >
                <FiX size={22} />
              </button>

            </div>

            <div className="my-5 rounded-xl bg-[#FFF8F3] p-4">

              <FiAlertTriangle
                size={30}
                className="mb-3 text-[#AD4719]"
              />

              <p className="text-sm leading-6 text-gray-600">

                {modal === "submit"
                  ? "Are you sure you want to submit your assessment? You cannot edit your answers after submission."
                  : modal === "reset"
                    ? "Are you sure you want to reset the code for the current question and selected language?"
                    : "Leaving the workspace will not pause your assessment timer. Your progress will be saved locally."}

              </p>

            </div>

            {modal === "submit" && (

              <div className="mb-5 grid grid-cols-3 gap-3">

                {[
                  ["Answered", answeredCount],
                  ["Unanswered", unansweredCount],
                  ["Violations", violations],
                ].map(([label, value]) => (

                  <div
                    key={label}
                    className="rounded-lg border border-gray-200 p-3 text-center"
                  >

                    <p className="text-xs text-gray-500">
                      {label}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-[#AD4719]">
                      {value}
                    </h3>

                  </div>

                ))}

              </div>

            )}

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setModal(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              <button
                disabled={locked}
                onClick={() => {
                  if (modal === "submit") {
                    submitAssessment(false);
                  } else if (modal === "reset") {
                    resetCode();
                  } else {
                    handleExitAssessment();
                  }
                }}
                className={primaryButton}
              >

                {modal === "submit"
                  ? "Confirm Submission"
                  : modal === "reset"
                    ? "Reset Code"
                    : "Confirm Exit"}

              </button>

            </div>

          </div>

        </div>

      )}

      {/* ================= SECURITY WARNING ================= */}
      {/* Displays only during actual assessments. */}

      {!isPracticeMode &&
        !submitted &&
        (
          securityBlocked ||
          !isFullscreen ||
          startedAt === null
        ) && (

        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/20 backdrop-blur-[3px] p-4">

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Assessment security warning"
            className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-red-200 bg-white p-8 text-center shadow-2xl"
          >

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600">
              <FiLock size={38} />
            </div>

            <h2 className="text-2xl font-bold text-red-600">

              {startedAt === null
                ? "Fullscreen Required"
                : "Assessment Locked"}

            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-600">
              {violationMessage}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">

              <div className="rounded-xl border border-red-100 bg-red-50 p-4">

                <p className="text-xs font-semibold text-red-600">
                  SECURITY VIOLATIONS
                </p>

                <h3 className="mt-2 text-3xl font-bold text-red-600">
                  {violations}
                </h3>

              </div>

              <div className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-4">

                <p className="text-xs font-semibold text-[#AD4719]">
                  TIME REMAINING
                </p>

                <h3 className="mt-2 font-mono text-xl font-bold text-[#AD4719]">
                  {formatTimer(remainingTime)}
                </h3>

              </div>

            </div>

            <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4 text-left">

              <h3 className="mb-3 text-sm font-semibold">
                Assessment Security Rules
              </h3>

              <div className="space-y-2 text-xs leading-6 text-gray-600">
                <p>• Do not switch browser tabs or windows.</p>
                <p>• Do not open another browser window.</p>
                <p>• Do not copy, cut or paste content.</p>
                <p>• Do not exit fullscreen mode.</p>
                <p>• Restricted actions are recorded.</p>
              </div>

            </div>

            <p className="mt-5 text-xs font-medium leading-6 text-red-500">

              {startedAt === null
                ? "Enter fullscreen to start your assessment."
                : "Your assessment timer continues running. Return to fullscreen to continue."}

            </p>

            <button
              disabled={resuming}
              onClick={resumeFullscreen}
              className={`${primaryButton} mt-6 w-full`}
            >

              <FiMaximize size={18} />

              {resuming
                ? "Entering Fullscreen..."
                : startedAt === null
                  ? "Start Coding"
                  : "Return to Fullscreen"}

            </button>

          </div>

        </div>

      )}

    </div>
  );
}
