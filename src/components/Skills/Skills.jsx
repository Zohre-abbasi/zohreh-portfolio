import {
  FiMonitor,
  FiGitBranch,
  FiGithub,
  FiCpu,
  FiLayout,
} from "react-icons/fi";

import { FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiNextdotjs, SiJavascript, SiFigma } from "react-icons/si";

import styles from "./Skills.module.css";

function Skills({ language }) {
  const isEnglish = language === "en";

  const technologies = [
    {
      name: "React",
      label: isEnglish ? "UI Library" : "کتابخانه رابط کاربری",
      icon: FaReact,
      className: styles.react,
    },
    {
      name: "Next.js",
      label: isEnglish ? "React Framework" : "فریم‌ورک React",
      icon: SiNextdotjs,
      className: styles.next,
    },
    {
      name: "HTML",
      label: isEnglish ? "Markup" : "ساختار صفحات",
      icon: FaHtml5,
      className: styles.html,
    },
    {
      name: "CSS",
      label: isEnglish ? "Styling" : "استایل‌دهی",
      icon: FaCss3Alt,
      className: styles.css,
    },
  ];

  const tools = [
    {
      name: "Git",
      icon: FiGitBranch,
    },
    {
      name: "GitHub",
      icon: FiGithub,
    },
    {
      name: "Figma",
      icon: SiFigma,
    },
    {
      name: isEnglish ? "AI Tools" : "ابزارهای AI",
      icon: FiCpu,
    },
  ];

  return (
    <section
      id="skills"
      className={`${styles.skills} ${isEnglish ? styles.english : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <span className={styles.eyebrow}>
            <span className={styles.sectionNumber}>02</span>
            <span>{isEnglish ? "MY SKILLS" : "مهارت‌های من"}</span>
          </span>

          <div className={styles.introContent}>
            <h2 dir={isEnglish ? "ltr" : "rtl"}>
              {isEnglish ? (
                <>
                  Tools for <span>Creativity.</span>
                </>
              ) : (
                <>
                  ابزارهایی برای <span>خلق ایده‌ها</span>
                </>
              )}
            </h2>

            <p>
              {isEnglish
                ? "The technologies and tools I use to turn ideas into functional digital experiences."
                : "تکنولوژی‌ها و ابزارهایی که با کمک آن‌ها ایده‌ها را به تجربه‌های دیجیتال کاربردی تبدیل می‌کنم."}
            </p>
          </div>
        </div>

        <div className={styles.skillLayout}>
          <article className={styles.featuredSkill}>
            <div className={styles.featuredTop}>
              <span className={styles.skillCategory}>
                {isEnglish ? "CORE TECHNOLOGY" : "تکنولوژی محوری"}
              </span>

              {/* <SiJavascript className={styles.featuredIcon} /> */}
              <span className={styles.featuredIcon}>JS</span>
            </div>

            <div className={styles.javascriptMark} aria-hidden="true">
              JS
            </div>

            <div className={styles.featuredBottom}>
              <div>
                <h3>JavaScript</h3>

                <p>
                  {isEnglish
                    ? "The language behind interactive experiences."
                    : "زبان اصلی برای ساخت تجربه‌های تعاملی و پویا."}
                </p>
              </div>

              <span className={styles.featuredIndex}>01 / 05</span>
            </div>
          </article>

          <div className={styles.technologyArea}>
            <div className={styles.areaHeading}>
              <span>{isEnglish ? "TECHNOLOGIES" : "تکنولوژی‌ها"}</span>
              <span className={styles.areaLine} />
            </div>

            <div className={styles.technologyGrid}>
              {technologies.map((technology, index) => {
                const Icon = technology.icon;

                return (
                  <article
                    className={`${styles.technology} ${technology.className}`}
                    key={technology.name}
                  >
                    <span className={styles.technologyIndex}>0{index + 2}</span>

                    <div className={styles.technologyContent}>
                      <h3>{technology.name}</h3>
                      <p>{technology.label}</p>
                    </div>

                    <Icon
                      className={styles.technologyIcon}
                      aria-hidden="true"
                    />
                  </article>
                );
              })}
            </div>
          </div>

          <article className={styles.responsiveSkill}>
            <div className={styles.responsiveIcon}>
              <FiMonitor />
            </div>

            <div>
              <span className={styles.skillCategory}>
                {isEnglish ? "DESIGN APPROACH" : "رویکرد طراحی"}
              </span>

              <h3>{isEnglish ? "Responsive Web Design" : "طراحی واکنش‌گرا"}</h3>

              <p>
                {isEnglish
                  ? "Interfaces that adapt to different screen sizes."
                  : "طراحی رابط‌هایی سازگار با اندازه‌های مختلف صفحه‌نمایش."}
              </p>
            </div>
          </article>

          <div className={styles.toolsArea}>
            <div className={styles.areaHeading}>
              <span>
                {isEnglish ? "TOOLS & WORKFLOW" : "ابزارها و گردش کار"}
              </span>

              <span className={styles.areaLine} />
            </div>

            <div className={styles.toolsList}>
              {tools.map((tool) => {
                const Icon = tool.icon;

                return (
                  <div className={styles.toolItem} key={tool.name}>
                    <Icon className={styles.toolIcon} />
                    <span>{tool.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.closingNote}>
            <FiLayout />

            <span>
              {isEnglish
                ? "Always learning. Always building."
                : "همیشه در حال یادگیری، همیشه در حال ساختن."}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
