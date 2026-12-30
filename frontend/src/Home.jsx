
import { useEffect, useRef, useState } from "react";

import AuthModal from "./AuthModal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import "./Home.css";

gsap.registerPlugin(ScrollTrigger);

const languages = [
  {
    name: "Python",
    number: "01",
    file: "main.py",
    theme: "#c3d5df",
    category: "Programming Fundamentals",
    code: `def binary_search(arr, target):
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

    return -1`,
  },
  {
    name: "Java",
    number: "02",
    file: "Main.java",
    theme: "#d7c7b6",
    category: "Object Oriented Programming",
    code: `public class Main {

    public static void main(String[] args) {

        int[] numbers = {10, 20, 30};

        for (int n : numbers) {
            System.out.println(n);
        }
    }
}`,
  },
  {
    name: "JavaScript",
    number: "03",
    file: "index.js",
    theme: "#ddd5af",
    category: "Web Development",
    code: `const developers = [
    "Vengababu",
    "Maneesha",

];

const result = developers.map(name => {
    return {
        name,
        skill: "JavaScript"
    };
});

console.log(result);`,
  },
  {
    name: "C++",
    number: "04",
    file: "main.cpp",
    theme: "#c5ccd9",
    category: "Competitive Programming",
    code: `#include <iostream>
using namespace std;

int main() {

    int arr[] = {10, 20, 30};

    for (int n : arr) {
        cout << n << endl;
    }

    return 0;
}`,
  },
  {
    name: "SQL",
    number: "05",
    file: "query.sql",
    theme: "#c3d3ca",
    category: "Database Programming",
    code: `SELECT
    student_name,
    department,
    AVG(marks) AS average

FROM students

GROUP BY
    student_name,
    department

ORDER BY average DESC;`,
  },
  {
    name: "Data Structures",
    number: "06",
    file: "stack.py",
    theme: "#d6c8bb",
    category: "Algorithms & Problem Solving",
    code: `class Stack:

    def display_names():
    name1 = "Vengababu"
    name2 = "Maneesha"

    print(name1)
    print(name2)

display_names()`,
  },
];

const features = [
  {
    number: "01",
    icon: "</>",
    title: "Interactive Coding",
    description:
      "Practice programming through interactive exercises and real-world coding challenges.",
  },
  {
    number: "02",
    icon: ">_",
    title: "Online Compiler",
    description:
      "Write and execute programs directly inside a dedicated coding workspace.",
  },
  {
    number: "03",
    icon: "◎",
    title: "Problem Solving",
    description:
      "Improve logical thinking with beginner, intermediate and advanced problems.",
  },
  {
    number: "04",
    icon: "▤",
    title: "Learning Paths",
    description:
      "Explore structured programming concepts from fundamentals to advanced topics.",
  },
  {
    number: "05",
    icon: "↗",
    title: "Progress Tracking",
    description:
      "Monitor your coding journey and understand your learning performance.",
  },
  {
    number: "06",
    icon: "✳",
    title: "Coding Competitions",
    description:
      "Challenge your programming skills through competitive coding activities.",
  },
];
const dsaTopics = [
  [
    { icon: "▦", name: "Arrays" },
    { icon: "≡", name: "Strings" },
    { icon: "▤", name: "Stacks" },
    { icon: "⇥", name: "Queues" },
    { icon: "↔", name: "Linked Lists" },
    { icon: "#", name: "Hashing" },
    { icon: "⌕", name: "Searching" },
    { icon: "⇅", name: "Sorting" },
  ],

  [
    { icon: "♧", name: "Binary Trees" },
    { icon: "⌘", name: "Graphs" },
    { icon: "↻", name: "Recursion" },
    { icon: "△", name: "Heaps" },
    { icon: "▣", name: "Dynamic Programming" },
    { icon: "↶", name: "Backtracking" },
    { icon: "◇", name: "Binary Search Trees" },
    { icon: "◎", name: "Greedy Algorithms" },
  ],

  [
    { icon: "↔", name: "Two Pointers" },
    { icon: "▧", name: "Sliding Window" },
    { icon: "∑", name: "Prefix Sum" },
    { icon: "⊕", name: "Bit Manipulation" },
    { icon: "⌕", name: "Binary Search" },
    { icon: "▥", name: "Matrix" },
    { icon: "⑂", name: "Trie" },
    { icon: "∞", name: "Time Complexity" },
  ],

  [
    { icon: "⇄", name: "Merge Sort" },
    { icon: "⚡", name: "Quick Sort" },
    { icon: "⊞", name: "Breadth First Search" },
    { icon: "↓", name: "Depth First Search" },
    { icon: "◎", name: "Shortest Path" },
    { icon: "▤", name: "Priority Queue" },
    { icon: "⌘", name: "Union Find" },
    { icon: "÷", name: "Divide and Conquer" },
  ],
];

/* =========================================
   LAUREL BADGE
========================================= */

function Laurel({ right = false }) {
  return (
    <svg
      className={`laurel ${right ? "laurel-right" : ""}`}
      viewBox="0 0 48 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M38 94 C8 80 5 42 17 5"
        stroke="currentColor"
        strokeWidth="1.6"
      />

      {Array.from({ length: 9 }).map((_, i) => {
        const y = 10 + i * 9;
        const x = 8 + Math.pow(i - 3, 2) * 0.5;

        return (
          <g key={i}>
            <ellipse
              cx={x}
              cy={y}
              rx="3"
              ry="7"
              fill="currentColor"
              transform={`rotate(-28 ${x} ${y})`}
            />

            <ellipse
              cx={x + 11}
              cy={y + 4}
              rx="3"
              ry="7"
              fill="currentColor"
              transform={`rotate(45 ${x + 11} ${y + 4})`}
            />
          </g>
        );
      })}
    </svg>
  );
}

/* =========================================
   CODING PREVIEW COMPONENT
========================================= */
function CodingPreview({ item }) {

  return (

    <div
      className="coding-preview"
      style={{ "--card-theme": item.theme }}
    >

      {/* Preview Navigation */}

      <div className="preview-navbar">

        <strong className="preview-animated-logo">
          <AnimatedText text="CODEDEX." />
        </strong>

        <div className="preview-nav-links">
          <span>Learn</span>
          <span>Practice</span>
          <span>Explore</span>
        </div>

        <span>↗</span>

      </div>


      {/* Preview Content */}

      <div className="preview-main">

        <div className="preview-title">

          <small>DEVELOP YOUR SKILLS</small>

          <h3>{item.name}</h3>

          <p>{item.category}</p>

        </div>


        {/* Code Editor */}

        <div className="editor-window">

          <div className="editor-header">

            <div className="editor-dots">
              <i />
              <i />
              <i />
            </div>

            <span>{item.file}</span>

            <span>〈/〉</span>

          </div>


          <div className="editor-code">

            {item.code.split("\n").map((line, index) => (

              <div
                className="editor-line"
                key={index}
              >

                <span className="line-count">
                  {index + 1}
                </span>

                <span
                  className={
                    index % 3 === 0
                      ? "code-highlight"
                      : ""
                  }
                >
                  {line || " "}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* Preview Footer */}

        <div className="preview-bottom">

          <span>Think. Code. Create.</span>

          <span>Explore Now ↗</span>

        </div>

      </div>

    </div>

  );

}

/* =========================================
   DIAGONAL MOVING CARDS
========================================= */

function MovingCards({ reverse = false }) {
  return (
    <div
      className={`moving-track ${
        reverse ? "moving-reverse" : ""
      }`}
    >
      {[0, 1].map((group) => (
        <div
          className="moving-group"
          key={group}
          aria-hidden={group === 1}
        >
          {languages.map((item) => (
            <div className="moving-card" key={item.name}>
              <CodingPreview item={item} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* =========================================
   HOME PAGE
========================================= */
function ScrollProgress({ progress = 0, onScrollTop }) {
  return (
    <button
      type="button"
      className="scroll-progress-button"
      onClick={onScrollTop}
      aria-label="Scroll to top"
      title={`${Math.round(progress * 100)}%`}
    >
      <svg
        className="progress-ring"
        viewBox="0 0 60 60"
      >
        {/* Background circle */}

        <circle
          cx="30"
          cy="30"
          r="26"
          fill="none"
          stroke="#444444"
          strokeWidth="1.5"
        />

        {/* Dynamic progress circle */}

        <circle
          cx="30"
          cy="30"
          r="26"
          fill="none"
          stroke="#f07838"
          strokeWidth="2.5"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - progress * 100}
          strokeLinecap="round"
        />
      </svg>

      {/* Up arrow */}

      <span className="scroll-arrow">↑</span>
    </button>
  );
}

function DSATopics() {
  return (
    <section
      className="dsa-section"
      id="dsa"
    >

      {/* Section Heading */}

      <div className="dsa-heading reveal-left">

        <span className="dsa-label">
          MASTER PROBLEM SOLVING
        </span>
        <h2 className="scroll-heading">

          <AnimatedText text="Data Structures &" />

          <br />

          <AnimatedText text="Algorithms" />

        </h2>

        <p>
          Explore essential programming concepts,
          strengthen your logical thinking and
          become a better problem solver.
        </p>

      </div>

      {/* Animated Topic Rows */}

      <div className="dsa-marquee-container">

        {dsaTopics.map((topics, rowIndex) => (

          <div
            className={`dsa-marquee-row ${
              rowIndex % 2 === 0
                ? "dsa-left-to-right"
                : "dsa-right-to-left"
            }`}
            key={rowIndex}
          >

            <div className="dsa-marquee-track">

              {[0, 1].map((groupIndex) => (

                <div
                  className="dsa-marquee-group"
                  key={groupIndex}
                  aria-hidden={groupIndex === 1}
                >

                  {topics.map((topic) => (

                    <div
                      className="dsa-topic-card"
                      key={topic.name}
                    >

                      <span className="dsa-topic-icon">
                        {topic.icon}
                      </span>

                      <span className="dsa-topic-name">
                        {topic.name}
                      </span>

                    </div>

                  ))}

                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
/* =========================================
   LETTER BY LETTER ANIMATION COMPONENT
========================================= */
/* =========================================
   PREVIEW NAVBAR LOGO ANIMATION
========================================= */

gsap.utils.toArray(
  ".showcase-card .preview-animated-logo"
).forEach((logo) => {

  const letters = logo.querySelectorAll(
    ".animated-letter"
  );

  if (!letters.length) return;

  repeatReveal(
    logo,

    letters,

    {
      xPercent: -100,
      yPercent: 100,
      opacity: 0,
    },

    {
      xPercent: 0,
      yPercent: 0,
      opacity: 1,

      duration: 0.65,
      stagger: 0.06,
    }
  );

});
function AnimatedText({ text }) {
  return (
    <span
      className="animated-text"
      aria-label={text}
    >
      {text.split(" ").map((word, wordIndex) => (

        <span
          className="animated-word"
          key={wordIndex}
          aria-hidden="true"
        >

          {Array.from(word).map((letter, letterIndex) => (

            <span
              className="letter-mask"
              key={letterIndex}
            >

              <span className="animated-letter">
                {letter}
              </span>

            </span>

          ))}

          {wordIndex !== text.split(" ").length - 1 && (
            <span className="animated-space">
              &nbsp;
            </span>
          )}

        </span>

      ))}
    </span>
  );
}

/* =========================================
   REPEATABLE NUMBER COUNTING ANIMATION
========================================= */

function AnimatedCounter({ value = 6 }) {

  const counterRef = useRef(null);

  useEffect(() => {

    const element = counterRef.current;

    if (!element) return;

    const counter = {
      number: 0,
    };

    const formatNumber = (number) => {
      return String(Math.floor(number)).padStart(2, "0");
    };

    // Accessibility support

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      element.textContent = formatNumber(value);
      return;
    }

    // Counting animation

    const animation = gsap.fromTo(

      counter,

      {
        number: 0,
      },

      {
        number: value,

        duration: 0.5,

        ease: "none",

        paused: true,

        onUpdate: () => {

          element.textContent =
            formatNumber(counter.number);

        },

        onComplete: () => {

          element.textContent =
            formatNumber(value);

        },

      }

    );

    // Repeat when scrolling up or down

    const trigger = ScrollTrigger.create({

      trigger: element,

      start: "top 90%",

      end: "bottom 10%",

      onEnter: () => {

        animation.restart();

      },

      onEnterBack: () => {

        animation.restart();

      },

      onLeave: () => {

        animation.progress(1).pause();

      },

      onLeaveBack: () => {

        animation.pause(0);

      },

    });

    // Cleanup

    return () => {

      trigger.kill();

      animation.kill();

    };

  }, [value]);

  return (

    <div className="section-number">

      <span
        className="counting-number"
        ref={counterRef}
      >
        00
      </span>

      <span className="counting-plus">
        +
      </span>

    </div>

  );

}
export default function Home() {
  const root = useRef(null);

  const lenisRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 1.5,
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }
  };

useEffect(() => {

  /* =========================================
     REDUCED MOTION CHECK
  ========================================= */

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* =========================================
     DYNAMIC SCROLL PROGRESS
  ========================================= */

  const updateScrollProgress = () => {

    const scrollTop = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress =
      scrollHeight > 0
        ? scrollTop / scrollHeight
        : 0;

    setScrollProgress(
      Math.max(0, Math.min(1, progress))
    );

  };

  window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    updateScrollProgress
  );

  updateScrollProgress();


  /* =========================================
     REDUCED MOTION ACCESSIBILITY
  ========================================= */

  if (reduceMotion) {

    return () => {

      window.removeEventListener(
        "scroll",
        updateScrollProgress
      );

      window.removeEventListener(
        "resize",
        updateScrollProgress
      );

    };

  }


  /* =========================================
     LENIS SMOOTH SCROLLING
  ========================================= */

  const lenis = new Lenis({

    duration: 1.3,
    smoothWheel: true,
    anchors: true,

  });

  lenisRef.current = lenis;

  const handleLenisScroll = () => {

    ScrollTrigger.update();

    updateScrollProgress();

  };

  lenis.on("scroll", handleLenisScroll);

  const updateLenis = (time) => {

    lenis.raf(time * 1000);

  };

  gsap.ticker.add(updateLenis);


  /* =========================================
     GSAP ANIMATION CONTEXT
  ========================================= */

  const context = gsap.context(() => {


    /* =========================================
       PRELOADER AND HERO ANIMATION
    ========================================= */

    const intro = gsap.timeline();

    intro

      .from(".loader-letter", {

        x: -60,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power3.out",

      })

      .to(".page-loader", {

        xPercent: 100,
        duration: 1,
        ease: "power4.inOut",

      })

      .set(".page-loader", {

        display: "none",

      })

      .from(".main-header", {

        y: -30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",

      })

      .from(
        ".hero-badge",

        {
          x: -70,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },

        "-=0.4"
      )

      .fromTo(
  ".hero-scroll-heading .animated-letter",

  {
    xPercent: -100,
    yPercent: 110,
    opacity: 0,
    rotate: 6,
  },

  {
    xPercent: 0,
    yPercent: 0,
    opacity: 1,
    rotate: 0,

    duration: 0.9,
    stagger: 0.035,

    ease: "power4.out",
  },

  "-=0.6"
)

      .from(
        ".hero-description",

        {
          x: -60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },

        "-=0.9"
      )

      .from(
        ".hero-actions",

        {
          x: -60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        },

        "-=0.7"
      );


/* =========================================
   HERO SIDE CARDS SCROLL ANIMATION
========================================= */

const leftCard = root.current.querySelector(
  ".hero-card-left"
);

const rightCard = root.current.querySelector(
  ".hero-card-right"
);

if (leftCard && rightCard) {

  // Initial card positions

  gsap.set(leftCard, {
    x: -450,
    opacity: 0,
  });

  gsap.set(rightCard, {
    x: 450,
    opacity: 0,
  });


  // Initial entrance animation

  const cardEntrance = gsap.timeline({
    paused: true,
  });

  cardEntrance

    .to(leftCard, {
      x: 0,
      opacity: 1,
      duration: 1.8,
      ease: "power4.out",
    })

    .to(
      rightCard,
      {
        x: 0,
        opacity: 1,
        duration: 1.8,
        ease: "power4.out",
      },
      "<"
    );


  // Scroll-controlled card movement

  const cardScroll = gsap.timeline({

    paused: true,

    defaults: {
      ease: "none",
    },

  });

  cardScroll

    .fromTo(
      leftCard,
      {
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1,
      },
      {
        x: -350,
        y: 80,
        opacity: 0,
        scale: 0.85,
        immediateRender: false,
        duration: 1,
      }
    )

    .fromTo(
      rightCard,
      {
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1,
      },
      {
        x: 350,
        y: 80,
        opacity: 0,
        scale: 0.85,
        immediateRender: false,
        duration: 1,
      },
      "<"
    );


  // Connect scrolling with card movement

  const heroCardTrigger = ScrollTrigger.create({

    trigger: ".hero-section",

    start: "top top",

    end: "+=650",

    onUpdate: (self) => {

      cardEntrance.pause();
      cardScroll.progress(self.progress);

    },
    onLeaveBack: () => {
      cardEntrance.pause();
      cardScroll.progress(0);
    },
  });
  intro.call(() => {
    if (heroCardTrigger.progress === 0) {
      cardEntrance.restart();
    } else {
      cardScroll.progress(
        heroCardTrigger.progress
      );

    }
  });

}
    /* =========================================
       COMMON REPEATABLE ANIMATION FUNCTION
    ========================================= */

    const repeatReveal = (
      element,
      targets,
      fromValues,
      toValues = {}
    ) => {

      if (!element || !targets) return;

      const animation = gsap.fromTo(

        targets,

        fromValues,

        {

          ...toValues,

          paused: true,

          ease: "power4.out",

          overwrite: "auto",

        }

      );

      ScrollTrigger.create({

        trigger: element,

        start: "top 90%",

        end: "bottom 10%",

        onEnter: () => {
          animation.restart();
        },

        onEnterBack: () => {
          animation.restart();
        },

        onLeave: () => {
          animation.progress(1).pause();
        },

        onLeaveBack: () => {
          animation.progress(0).pause();
        },

      });

    };


    /* =========================================
       LETTER BY LETTER HEADING ANIMATIONS
    ========================================= */
/* =========================================
   REPEATABLE HERO TEXT ANIMATION
========================================= */

const heroHeading = root.current.querySelector(
  ".hero-scroll-heading"
);

if (heroHeading) {

  const heroLetters = heroHeading.querySelectorAll(
    ".animated-letter"
  );

  ScrollTrigger.create({

    trigger: heroHeading,

    start: "top bottom",

    end: "bottom top",

    onEnterBack: () => {

      if (intro.isActive()) return;

      gsap.fromTo(

        heroLetters,

        {
          xPercent: -100,
          yPercent: 110,
          opacity: 0,
          rotate: 6,
        },

        {
          xPercent: 0,
          yPercent: 0,
          opacity: 1,
          rotate: 0,

          duration: 0.9,
          stagger: 0.035,

          ease: "power4.out",

          overwrite: "auto",
        }

      );

    },

  });

}
    gsap.utils.toArray(
  ".scroll-heading:not(.premium-feature-heading .scroll-heading)"
)
      .forEach((heading) => {

        const letters = heading.querySelectorAll(
          ".animated-letter"
        );

        if (!letters.length) return;

        repeatReveal(

          heading,

          letters,

          {

            yPercent: 110,
            opacity: 0,
            rotate: 5,

          },

          {

            yPercent: 0,
            opacity: 1,
            rotate: 0,

            duration: 0.85,
            stagger: 0.025,

          }

        );

      });


    /* =========================================
       SECTION LABEL ANIMATIONS
    ========================================= */

    gsap.utils.toArray(
      ".section-caption:not(.premium-feature-heading .section-caption), .dsa-label"
    ).forEach((element) => {

      repeatReveal(

        element,

        element,

        {

          x: -60,
          opacity: 0,

        },

        {

          x: 0,
          opacity: 1,
          duration: 0.9,

        }

      );

    });


    /* =========================================
       DESCRIPTION TEXT ANIMATIONS
    ========================================= */

    gsap.utils.toArray(

      ".section-heading:not(.premium-feature-heading) p, "+
      ".dsa-heading p, " +
      ".learning-content p, " +
      ".footer-content p"

    ).forEach((paragraph) => {

      repeatReveal(

        paragraph,

        paragraph,

        {

          y: 35,
          opacity: 0,

        },

        {

          y: 0,
          opacity: 1,
          duration: 1,

        }

      );

    });


    /* =========================================
       PROGRAMMING LANGUAGE CARD ANIMATIONS
    ========================================= */

    gsap.utils.toArray(".showcase-card")
      .forEach((card, index) => {

        repeatReveal(

          card,

          card,

          {

            x: -80,
            y: 35,
            opacity: 0,
            scale: 0.96,

          },

          {

            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,

            duration: 1.15,

            delay: (index % 3) * 0.12,

          }

        );

      });


    /* =========================================
       DSA ANIMATED ROW ENTRANCE
    ========================================= */

    gsap.utils.toArray(".dsa-marquee-row")
      .forEach((row, index) => {

        repeatReveal(

          row,

          row,

          {

            x: index % 2 === 0 ? -100 : 100,

            opacity: 0,

          },

          {

            x: 0,
            opacity: 1,

            duration: 1.2,

            delay: index * 0.1,

          }

        );

      });


/* =========================================
   PREMIUM FEATURE HEADING ANIMATION
========================================= */

const featureHeading = root.current.querySelector(
  ".premium-feature-heading"
);

if (featureHeading) {

  const featureLetters = featureHeading.querySelectorAll(
    ".animated-letter"
  );

  const featureCaption = featureHeading.querySelector(
    ".section-caption"
  );

  const featureDescription = featureHeading.querySelector(
    "p"
  );

  const featureTimeline = gsap.timeline({

    paused: true,

    defaults: {
      ease: "power4.out",
      overwrite: "auto",
    },

  });

  // Caption animation

  featureTimeline.fromTo(

    featureCaption,

    {
      x: -60,
      opacity: 0,
    },

    {
      x: 0,
      opacity: 1,
      duration: 0.8,
    }

  );

  // Letter-by-letter animation

  featureTimeline.fromTo(

    featureLetters,

    {
      xPercent: -100,
      yPercent: 100,
      opacity: 0,
      rotate: 8,
    },

    {
      xPercent: 0,
      yPercent: 0,
      opacity: 1,
      rotate: 0,
      duration: 0.9,
      stagger: 0.035,
    },

    "-=0.4"

  );

  // Description animation

  featureTimeline.fromTo(

    featureDescription,

    {
      y: 30,
      opacity: 0,
    },

    {
      y: 0,
      opacity: 1,
      duration: 0.8,
    },

    "-=0.4"

  );

  // Repeat animation on every viewport entry

  ScrollTrigger.create({

    trigger: featureHeading,

    start: "top 90%",

    end: "bottom 10%",

    onEnter: () => {
      featureTimeline.restart();
    },

    onEnterBack: () => {
      featureTimeline.restart();
    },

    onLeave: () => {
      featureTimeline.progress(1).pause();
    },

    onLeaveBack: () => {
      featureTimeline.pause(0);
    },

  });

}
/* =========================================
   PREMIUM FEATURE ENTRANCE ANIMATION
========================================= */

gsap.utils.toArray(".premium-feature-viewport")
  .forEach((viewport) => {

    repeatReveal(
      viewport,
      viewport,
      {
        x: -80,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
      }
    );

  });

    /* =========================================
       LEARNING SECTION PREVIEW ANIMATION
    ========================================= */

    gsap.utils.toArray(".learning-preview")
      .forEach((preview) => {

        repeatReveal(

          preview,

          preview,

          {

            x: 100,
            opacity: 0,
            scale: 0.95,

          },

          {

            x: 0,
            opacity: 1,
            scale: 1,

            duration: 1.3,

          }

        );

      });


    /* =========================================
       BUTTON ENTRANCE ANIMATIONS
    ========================================= */

    gsap.utils.toArray(

      ".learning-section .primary-button, " +
      ".main-footer .primary-button"

    ).forEach((button) => {

      repeatReveal(

        button,

        button,

        {

          x: -45,
          opacity: 0,

        },

        {

          x: 0,
          opacity: 1,
          duration: 0.9,

        }

      );

    });


    /* =========================================
       FOOTER LOGO ANIMATION
    ========================================= */

/* =========================================
   PREMIUM FOOTER ANIMATIONS
========================================= */


/* Footer eyebrow letter animation */

gsap.utils.toArray(".footer-eyebrow")
  .forEach((element) => {

    const letters = element.querySelectorAll(
      ".animated-letter"
    );

    if (!letters.length) return;

    repeatReveal(

      element,

      letters,

      {
        xPercent: -100,
        yPercent: 100,
        opacity: 0,
      },

      {
        xPercent: 0,
        yPercent: 0,
        opacity: 1,

        duration: 0.8,
        stagger: 0.025,
      }

    );

  });


/* =========================================
   FOOTER DESCRIPTION ANIMATION
========================================= */

gsap.utils.toArray(".footer-description")
  .forEach((paragraph) => {

    repeatReveal(

      paragraph,

      paragraph,

      {
        y: 35,
        opacity: 0,
      },

      {
        y: 0,
        opacity: 1,
        duration: 1,
      }

    );

  });


/* =========================================
   FOOTER CTA BUTTON ANIMATION
========================================= */

gsap.utils.toArray(".footer-start-button")
  .forEach((button) => {

    repeatReveal(

      button,

      button,

      {
        x: -50,
        opacity: 0,
        scale: 0.95,
      },

      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
      }

    );

  });


/* =========================================
   FOOTER COLUMN STAGGERED ANIMATION
========================================= */

gsap.utils.toArray(".premium-footer-main")
  .forEach((footerMain) => {

    const columns = footerMain.querySelectorAll(
      ".premium-footer-column"
    );

    if (!columns.length) return;

    repeatReveal(

      footerMain,

      columns,

      {
        x: -65,
        y: 25,
        opacity: 0,
      },

      {
        x: 0,
        y: 0,
        opacity: 1,

        duration: 1.1,
        stagger: 0.16,
      }

    );

  });


/* =========================================
   LARGE CODEDEX BRAND LETTER ANIMATION
========================================= */

gsap.utils.toArray(".premium-footer-brand")
  .forEach((brand) => {

    const letters = brand.querySelectorAll(
      ".animated-letter"
    );

    if (!letters.length) return;

    repeatReveal(

      brand,

      letters,

      {
        yPercent: 120,
        opacity: 0,
        rotate: 8,
      },

      {
        yPercent: 0,
        opacity: 1,
        rotate: 0,

        duration: 1.4,
        stagger: 0.09,
      }

    );

  });


/* =========================================
   COPYRIGHT BAR ANIMATION
========================================= */
gsap.utils.toArray(".premium-footer-bottom")
  .forEach((bottomBar) => {
    repeatReveal(
      bottomBar,
      bottomBar.children,
      {
        y: 25,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
      }
    );
  });
  }, root);


  /* =========================================
     REFRESH SCROLL TRIGGER
  ========================================= */

  ScrollTrigger.refresh();

  updateScrollProgress();


  /* =========================================
     CLEANUP FUNCTION
  ========================================= */

  return () => {

    context.revert();

    gsap.ticker.remove(updateLenis);

    window.removeEventListener(
      "scroll",
      updateScrollProgress
    );

    window.removeEventListener(
      "resize",
      updateScrollProgress
    );

    lenis.off("scroll", handleLenisScroll);

    lenis.destroy();

    lenisRef.current = null;

  };

}, []);


  return (
    <main className="codedex-home" ref={root}>

      {/* =====================================
          PRELOADER
      ===================================== */}

      <div className="page-loader">
        <div className="loader-logo">
          {"CODEDEX".split("").map((letter, index) => (
            <span className="loader-letter" key={index}>
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="hero-section" id="home">

        <div className="hero-grid" />

        {/* NAVIGATION */}

        <header className="main-header">

          <nav className="desktop-navigation">
            <a href="#demos" className="active-link">
              Demos
            </a>

            <a href="#features">
              Features
            </a>
          </nav>

          <a href="#home" className="brand-logo">
            <span className="brand-icon"></span>
            CODEDEX
          </a>

          <button
  onClick={() => setIsAuthOpen(true)}
  className="rounded-full bg-[#131313] px-8 py-4
             text-sm font-bold text-white"
>
  START CODING ↗
</button>

          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </header>

        {menuOpen && (
          <div className="mobile-navigation">
            <a
              href="#demos"
              onClick={() => setMenuOpen(false)}
            >
              Demos
            </a>

            <a
              href="#features"
              onClick={() => setMenuOpen(false)}
            >
              Features
            </a>

            <a
              href="#learn"
              onClick={() => setMenuOpen(false)}
            >
              Documentation
            </a>
          </div>
        )}

        {/* LEFT PREVIEW CARD */}

  

        <div className="hero-card hero-card-left">
        <div className="isometric-card">
            <CodingPreview item={languages[0]} />
        </div>
        </div>

        {/* RIGHT SIDE - JAVASCRIPT */}

        <div className="hero-card hero-card-right">
        <div className="isometric-card">
            <CodingPreview item={languages[2]} />
        </div>
        </div>

        {/* HERO CONTENT */}

        <div className="hero-content">

          <div className="hero-badge">
            <Laurel />

            <div className="badge-text">
              <strong>{"#1"}</strong>
              <span>Rising</span>
              <span>Star</span>
            </div>

            <Laurel right />
          </div>

          <h1 className="hero-title hero-scroll-heading">

            <span className="hero-text-row">
              <AnimatedText text="Modern & Creative" />
            </span>

            <span className="hero-text-row">
              <AnimatedText text="Programming & Coding" />
            </span>

            <span className="hero-text-row">
              <AnimatedText text="Platform" />
            </span>

          </h1>

          <p className="hero-description">
            CodeDex offers you lots of interactive
            programming challenges,
            <br className="desktop-break" />
            with which you can build your coding skills.
          </p>

          <div className="hero-actions">
            <a href="#demos" className="primary-button">
              EXPLORE PLATFORM

              <span>↗</span>
            </a>
          </div>

        </div>

        {/* CONTINUOUS MOVING PREVIEWS */}

        <div className="hero-moving-gallery" aria-hidden="true">

          <div className="gallery-row gallery-row-one">
            <MovingCards />
          </div>

          <div className="gallery-row gallery-row-two">
            <MovingCards reverse />
          </div>

        </div>

        <div className="hero-bottom-fade" />

      </section>

    {/* =========================================
    PROGRAMMING LANGUAGES SECTION
========================================= */}

<section className="showcase-section" id="demos">

  {/* Section Heading */}

  <div className="section-heading">

   <AnimatedCounter value={languages.length} />

    <span className="section-caption">
      EXPLORE OUR PROGRAMMING LANGUAGES
    </span>

    <h2 className="scroll-heading">

      <AnimatedText text="Modern & Creative" />

      <br />

      <AnimatedText text="Programming Experiences" />

    </h2>

    <p>
      Choose your favorite programming language
      and begin your developer journey.
    </p>

  </div>

  {/* Programming Cards */}

  <div className="showcase-grid">

    {languages.map((item) => (

      <article
        className="showcase-card"
        key={item.name}
      >

        <a
          href="#learn"
          className="showcase-image"
        >

          <CodingPreview item={item} />

          <div className="showcase-hover">
            EXPLORE LANGUAGE ↗
          </div>

        </a>

      </article>

    ))}

  </div>

</section>

{/* DSA ANIMATED TOPICS SECTION */}

<DSATopics />

      {/* =====================================
          FEATURES
      ===================================== */}

     
{/* =========================================
    PROFESSIONAL FEATURES SECTION
========================================= */}

<section className="features-section" id="features">

  {/* Section Heading */}

  <div className="section-heading premium-feature-heading">

  <span className="section-caption">
    POWERFUL PLATFORM FEATURES
  </span>

  <h2 className="scroll-heading">

    <AnimatedText text="Everything You Need" />

    <br />

    <AnimatedText text="To Become a Developer" />

  </h2>

  <p>
    Modern tools designed to improve the way
    you learn and practice programming.
  </p>

</div>


  {/* Single Row Moving Cards */}

  <div className="premium-feature-viewport">

    <div className="premium-feature-track">

      {[0, 1].map((groupIndex) => (

        <div
          className="premium-feature-group"
          key={groupIndex}
          aria-hidden={groupIndex === 1}
        >

          {features.map((feature) => (

            <article
              className="premium-feature-card"
              key={feature.number}
            >

              {/* Card Top Visual */}

              <div className="premium-feature-visual">

                <span className="premium-feature-number">
                  {feature.number}.
                </span>

                <div className="premium-feature-icon">
                  {feature.icon}
                </div>

                <div className="premium-decoration-one" />

                <div className="premium-decoration-two" />

              </div>


              {/* Card Content */}

              <div className="premium-feature-content">

                <h3>
                  {feature.title}
                </h3>

                <p>
                  {feature.description}
                </p>


                {/* Card Bottom */}

                <div className="premium-feature-bottom">

                  <a
                    href="#learn"
                    tabIndex={groupIndex === 1 ? -1 : 0}
                  >
                    Discover More
                  </a>

                  <a
                    href="#learn"
                    className="premium-feature-arrow"
                    aria-label={`Explore ${feature.title}`}
                    tabIndex={groupIndex === 1 ? -1 : 0}
                  >
                    ↗
                  </a>

                </div>

              </div>

            </article>

          ))}

        </div>

      ))}

    </div>

  </div>

</section>


      {/* =====================================
          LEARNING SECTION
      ===================================== */}

      <section className="learning-section" id="learn">

        <div className="learning-content reveal-left">

          <span className="section-caption">
            DESIGNED FOR EVERY DEVELOPER
          </span>

          <h2 className="scroll-heading">

            <AnimatedText text="Learn." />
            <br />
            <AnimatedText text="Practice." />
            <br />
            <span className="orange-text">
              <AnimatedText text="Create." />
            </span>
          </h2>

          <p>
            Start with programming fundamentals and
            gradually build your problem-solving skills
            through interactive coding experiences.
          </p>

          <a href="#demos" className="primary-button">
            START LEARNING <span>↗</span>
          </a>

        </div>

        <div className="learning-preview reveal-right">
          <CodingPreview item={languages[5]} />
        </div>

      </section>

      {/* =====================================
          FOOTER
      ===================================== */}

     
{/* =========================================
    PREMIUM CODEDEX FOOTER
========================================= */}

<footer className="main-footer premium-footer" id="footer">

  {/* Small Background Grids */}

  <div className="premium-footer-grid" />


  {/* =====================================
      FOOTER CALL TO ACTION
  ===================================== */}

  <div className="premium-footer-cta">

    <div className="footer-eyebrow">

      <span className="footer-pulse-dot" />

      <AnimatedText
        text="YOUR NEXT CHAPTER STARTS HERE"
      />

    </div>

    <h2 className="scroll-heading">

      <AnimatedText
        text="Your Future Begins"
      />

      <br />

      <AnimatedText
        text="With a Line of Code."
      />

    </h2>

    <p className="footer-description">

      Every great developer starts with a single
      line of code.

      <br />

      Learn consistently. Think creatively.
      Build confidently.

    </p>

    <a
      href="#demos"
      className="footer-start-button"
    >

      <span>START YOUR JOURNEY</span>

      <span className="footer-button-arrow">
        ↗
      </span>

    </a>

  </div>


  {/* =====================================
      FOOTER NAVIGATION
  ===================================== */}

  <div className="premium-footer-main">


    {/* BRAND INFORMATION */}

    <div className="premium-footer-column footer-about">

      <a
        href="#home"
        className="footer-brand-name"
      >

        <span className="footer-brand-icon">
          {"</>"}
        </span>

        <AnimatedText text="CODEDEX" />

      </a>

      <p>

        A modern learning platform built for
        aspiring developers and passionate
        problem solvers.

      </p>

      <div className="footer-brand-tags">

        <span>Think.</span>

        <span>Code.</span>

        <span>Create.</span>

      </div>

    </div>


    {/* EXPLORE LINKS */}

    <div className="premium-footer-column">

      <h4>Explore</h4>

      <div className="premium-footer-links">

        <a href="#home">Home</a>

        <a href="#demos">Programming Languages</a>

        <a href="#dsa">DSA Topics</a>

        <a href="#features">Platform Features</a>

        <a href="#learn">Learning Paths</a>

      </div>

    </div>


    {/* PROGRAMMING LINKS */}

    <div className="premium-footer-column">

      <h4>Learn Programming</h4>

      <div className="premium-footer-links">

        <a href="#demos">Python</a>

        <a href="#demos">Java</a>

        <a href="#demos">JavaScript</a>

        <a href="#demos">C++</a>

        <a href="#demos">SQL</a>

      </div>

    </div>


    {/* PLATFORM LINKS */}

    <div className="premium-footer-column">

      <h4>Platform</h4>

      <div className="premium-footer-links">

        <a href="#features">Interactive Coding</a>

        <a href="#features">Online Compiler</a>

        <a href="#dsa">Problem Solving</a>

        <a href="#features">Progress Tracking</a>

        <a href="#features">Coding Competitions</a>

      </div>

    </div>

  </div>


  {/* =====================================
      LARGE ANIMATED BRANDING
  ===================================== */}

  <div className="premium-footer-brand-wrapper">

  <div className="footer-brand-track">

    {[0, 1].map((groupIndex) => (

      <div
        className="footer-brand-group"
        key={groupIndex}
        aria-hidden={groupIndex === 1}
      >

        {[0, 1, 2].map((index) => (

          <div
            className="premium-footer-brand"
            key={index}
          >
            <AnimatedText text="CODEDEX." />
          </div>

        ))}

      </div>

    ))}

  </div>

</div>


  {/* =====================================
      FOOTER COPYRIGHT
  ===================================== */}

  <div className="premium-footer-bottom">

    <p>
      © {new Date().getFullYear()} CodeDex
      All rights reserved.
    </p>

    <div className="footer-status">

      <span className="footer-status-dot" />

      Built for Developers

    </div>

    <div className="footer-bottom-message">

      Think. Code. Create.

    </div>

  </div>

</footer>
<AuthModal
  isOpen={isAuthOpen}
  onClose={() => setIsAuthOpen(false)}
/>

    <ScrollProgress
  progress={scrollProgress}
  onScrollTop={scrollToTop}
/>
    </main>
  );
}
