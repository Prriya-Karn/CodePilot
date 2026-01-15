import React, { useEffect } from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import styles from "./index.module.css";
import { Typewriter } from "react-simple-typewriter";
import HomepageFeatures from "../components/HomepageFeatures";
import ScrollToTopButton from "../components/ScrollToTopButton";
import ScrollProgressBar from "../components/ScrollProgressBar";
import { Analytics } from "@vercel/analytics/react";
import { ArrowBigLeftDashIcon, ArrowBigRightIcon } from "lucide-react";
import { editorConfig } from "../editor.config";
import { skillConfig } from "../skill.config";
// Insert course data at the top of the file
const courses = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Learn HTML, CSS, JavaScript, and modern frameworks to build stunning websites and web applications.",
    icon: require("lucide-react").Code,
    color: styles.courseBlue,
    level: "Beginner to Advanced",
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    description:
      "Master AI technologies including ChatGPT, DALL-E, and learn to build AI-powered applications.",
    icon: require("lucide-react").Brain,
    color: styles.coursePurple,
    level: "Intermediate",
  },
  {
    id: "data-structure",
    title: "Data Structures & Algorithms",
    description:
      "Build strong programming foundations with essential data structures and algorithmic thinking.",
    icon: require("lucide-react").Database,
    color: styles.courseGreen,
    level: "Beginner to Intermediate",
  },
  {
    id: "blockchain-development",
    title: "Blockchain Development",
    description:
      "Explore cryptocurrency, smart contracts, and decentralized applications on various blockchain platforms.",
    icon: require("lucide-react").Link,
    color: styles.courseOrange,
    level: "Advanced",
  },
];

export default function Home(): React.ReactElement {
  useEffect(() => {
    const logoEl = document.querySelector(".navbar__title");

    if (!logoEl) return;

    const handleClick = (e: MouseEvent) => {
      if (window.location.pathname === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    logoEl.addEventListener("click", handleClick);

    return () => {
      logoEl.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <Layout
      title="Launch Your Tech Career in 30 Days"
      description="Master DSA and Full Stack Development in 30 Days"
    >
      <>
        {/* Hero Section */}
        <main className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.statusBadge}>
              <span className={styles.statusIndicator}></span>
              13,73,826+ Learners
            </div>

            <h1 className={styles.heroTitle}>
              The <span className={styles.highlight}>Trainig</span> and{" "}
              <span className={styles.highlight}>Placement</span>{" "}
              Program For Your{" "}
              <span className={styles.highlight}>Career</span>
            </h1>

            <p className={styles.heroSubtitle}>
              Learn DSA, System Design, and Core CS Subjects with personalised roadmaps, expert videos, and practice built for results.
              <div className={styles.items}>
              <li>Curated sheets designed for a better learning experience.</li>
              <li>Detailed videos and editorials to help you master every problem.</li>
              <li>Stay consistent with streaks and leaderboard competition.</li>
              <li>AI-powered instant doubt support for faster learning.</li>
            </div>
           
            </p>

          

            <div className={styles.ctaButtons}>
              <a href="/docs/intro" className={styles.btnPrimary}>
                🔥 Start Your Journey
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </a>
              <a href="#courses-section" className={styles.btnSecondary}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <ArrowBigRightIcon points="5,3 19,12 5,21" />
                </svg>
                See RoadMap
              </a>
            </div>

          
          </div>

          <div className={styles.heroVisual}>
            {/* Floating Elements */}
            
            <div className={styles.floatingElement}>
              <div className={styles.floatingCard}>
                <img src={skillConfig.js.src}
                style={{width:"60px",height:"50px"}}/>
              </div>
            </div>
            <div className={styles.floatingElement}>
              <div className={styles.floatingCard}>
                <img src={skillConfig.react.src}
                style={{width:"60px",height:"50px"}}/>
              </div>
            </div>

             <div className={styles.floatingElement}>
              <div className={styles.floatingCard}>
                <img src={skillConfig.tailwind.src}
                style={{width:"60px",height:"50px"}}/>
              </div>
            </div>

            <div className={styles.demoContainer}>
              <div className={styles.codeEditor}>
                <div className={styles.editorHeader}>
                 
                  
                 
                  
                </div>

                

               <div className={styles.editorContent}>
                {/* Logo centered */}
      <div style={{ textAlign: "center",marginTop:"-60px" }}>
        <img
          src={editorConfig.logo.src}
          alt={editorConfig.logo.alt}
          style={{ width: editorConfig.logo.width, height: editorConfig.logo.height }}
        />
      </div>
             
  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>1</span>
    <span className={styles.comment}>
      // Remove Duplicates from Sorted Array
    </span>
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>2</span>
    <span className={styles.keyword}>class</span>{" "}
    <span className={styles.function}>Solution</span>{" "}
    {"{"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>3</span>
    <span className={styles.keyword}>public</span>:
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>4</span>
    &nbsp;&nbsp;
    <span className={styles.keyword}>int</span>{" "}
    <span className={styles.function}>removeDuplicates</span>(
    <span className={styles.keyword}>vector</span>&lt;
    <span className={styles.keyword}>int</span>&gt;&amp; nums) {"{"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>5</span>
    &nbsp;&nbsp;&nbsp;&nbsp;
    <span className={styles.keyword}>if</span> (nums.size(){" "}
    <span className={styles.operator}>==</span>{" "}
    <span className={styles.number}>0</span>){" "}
    <span className={styles.keyword}>return</span>{" "}
    <span className={styles.number}>0</span>;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>6</span>
    &nbsp;&nbsp;&nbsp;&nbsp;
    <span className={styles.keyword}>int</span> i{" "}
    <span className={styles.operator}>=</span>{" "}
    <span className={styles.number}>0</span>, j{" "}
    <span className={styles.operator}>=</span>{" "}
    <span className={styles.number}>1</span>;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>7</span>
    &nbsp;&nbsp;&nbsp;&nbsp;
    <span className={styles.keyword}>int</span> count{" "}
    <span className={styles.operator}>=</span>{" "}
    <span className={styles.number}>1</span>;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>8</span>
    &nbsp;&nbsp;&nbsp;&nbsp;
    <span className={styles.keyword}>while</span> (j{" "}
    <span className={styles.operator}>&lt;</span> nums.size()) {"{"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>9</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    <span className={styles.keyword}>if</span> (nums[i]{" "}
    <span className={styles.operator}>==</span> nums[j]) {"{"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>10</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;j++;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>11</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"}"}{" "}
    <span className={styles.keyword}>else</span> {"{"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>12</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nums[i{" "}
    <span className={styles.operator}>+</span>{" "}
    <span className={styles.number}>1</span>]{" "}
    <span className={styles.operator}>=</span> nums[j];
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>13</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;i++;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>14</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;j++;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>15</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;count++;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>16</span>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"}"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>17</span>
    &nbsp;&nbsp;&nbsp;&nbsp;{"}"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>18</span>
    &nbsp;&nbsp;&nbsp;&nbsp;
    <span className={styles.keyword}>return</span> count;
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>19</span>
    &nbsp;&nbsp;{"}"}
  </div>

  <div className={styles.codeLine}>
    <span className={styles.lineNumbers}>20</span>
    {"};"}
  </div>

  
</div>

          
          
          
              </div>
            </div>
          </div>
        </main>
      </>

      {/* Popular Courses Section */}
      <section className={styles.coursesSection} id="courses-section">
        <div className={styles.coursesContainer}>
          <div className={styles.coursesHeader}>
            <h2 className={styles.coursesTitle}>Popular Courses</h2>
            <p className={styles.coursesSubtitle}>
              Choose from our comprehensive selection of technology courses
              designed by industry experts
            </p>
          </div>
          <div className={styles.coursesGrid}>
            {courses.map((course, idx) => {
              const Icon = course.icon;
              return (
                <div key={course.id} className={styles.courseCard}>
                  <div
                    className={`${styles.courseIconWrapper} ${course.color}`}
                  >
                    <Icon className={styles.courseIcon} />
                  </div>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <div className={styles.courseMeta}>
                    <span className={styles.courseLevel}>{course.level}</span>
                  </div>
                  <p className={styles.courseDescription}>
                    {course.description}
                  </p>
                  <a
                    href={`/docs/category/${course.id}`}
                    className={styles.courseButton}
                  >
                    Start Course
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <ScrollToTopButton />

      <Analytics />
      <HomepageFeatures />
    </Layout>
  );
}
