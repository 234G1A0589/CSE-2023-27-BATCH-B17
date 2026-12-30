
import { useEffect, useRef, useState } from "react";

import AuthModal from "./AuthModal";
import { useHomeMotion, useScrollProgress } from "./useHomeMotion";
import "./Home.css";
import "./homeMotion.css";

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
          CodePulse SRIT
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
function ScrollProgress() {
  const button = useRef(null);
  const ring = useRef(null);
  useScrollProgress(button, ring);
  return (
    <button
      type="button"
      className="scroll-progress-button"
      ref={button}
      onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
      aria-label="Scroll to top"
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
          ref={ring}
          strokeDashoffset="100"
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
function AnimatedText({ text, perLetter = false }) {
  const words = text.split(" ");
  let index = 0;
  return (
    <span className="animated-text" aria-label={text}>
      {words.map((word, wordIndex) => (
        <span className="animated-word" key={wordIndex} aria-hidden="true">
          {perLetter ? Array.from(word).map((letter, letterIndex) => (
            <span className="letter-mask" key={letterIndex}>
              <span className="animated-letter" style={{ "--letter": index++ }}>{letter}</span>
            </span>
          )) : <span className="letter-mask">{word}</span>}
          {wordIndex < words.length - 1 && <span className="animated-space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

function AnimatedCounter({ value }) {
  const counter = useRef(null);
  useEffect(() => {
    const node = counter.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || reduced.matches) return;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting || reduced.matches) {
        node.textContent = String(value).padStart(2, "0");
        return;
      }
      let count = 0;
      node.textContent = "00";
      timer = setInterval(() => {
        count++;
        node.textContent = String(count).padStart(2, "0");
        if (count >= value) clearInterval(timer);
      }, 420 / value);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [value]);

  return (
    <div className="section-number">
      <span className="counting-number" ref={counter}>{String(value).padStart(2, "0")}</span>
      <span className="counting-plus">+</span>
    </div>
  );
}

export default function Home({ onLogin, notice, openLogin }) {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(openLogin);
  const [intro] = useState(() => !openLogin && !window.location.hash && window.scrollY === 0);
  useHomeMotion(root);

  return (
    <main className="codepulse-home" ref={root} data-intro={intro} data-auth-open={isAuthOpen}>

      {/* =====================================
          PRELOADER
      ===================================== */}

      <div className="page-loader">
        <div className="loader-logo">
          {"CodePulse SRIT".split("").map((letter, index) => (
            <span className="loader-letter" style={{ "--letter": index }} key={index}>
              {letter === " " ? "\u00a0" : letter}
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
            CodePulse SRIT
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
              <AnimatedText perLetter text="Modern & Creative" />
            </span>

            <span className="hero-text-row">
              <AnimatedText perLetter text="Programming & Coding" />
            </span>

            <span className="hero-text-row">
              <AnimatedText perLetter text="Platform" />
            </span>

          </h1>

          <p className="hero-description">
            CodePulse SRIT offers you lots of interactive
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
    PREMIUM CodePulse SRIT FOOTER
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

        CodePulse SRIT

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
            CodePulse SRIT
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
      © {new Date().getFullYear()} CodePulse SRIT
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
{isAuthOpen && (
  <AuthModal
    onLogin={onLogin}
    notice={notice}
    onClose={() => setIsAuthOpen(false)}
  />
)}

      <ScrollProgress />
    </main>
  );
}
