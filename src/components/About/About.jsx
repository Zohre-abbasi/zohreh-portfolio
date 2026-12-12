import {
  FiLayers,
  FiCode,
  FiMonitor,
  FiBookOpen,
  FiGitBranch,
} from "react-icons/fi";
import styles from "./About.module.css";

function About({ language }) {
  const isEnglish = language === "en";

  const principles = [
    {
      icon: FiLayers,
      title: isEnglish ? "Thoughtful Design" : "طراحی هدفمند",
    },
    {
      icon: FiCode,
      title: isEnglish ? "Clean Code" : "کدنویسی تمیز",
    },
    {
      icon: FiMonitor,
      title: isEnglish ? "Responsive Design" : "طراحی واکنش‌گرا",
    },
    {
      icon: FiBookOpen,
      title: isEnglish ? "Continuous Learning" : "یادگیری مداوم",
    },
  ];

  const journey = [
    {
      title: "HTML & CSS",
      description: isEnglish
        ? "Building the foundation"
        : "ساخت پایه‌های صفحات وب",
    },
    {
      title: "JavaScript",
      description: isEnglish
        ? "Bringing interfaces to life"
        : "ایجاد تعامل و پویایی در صفحات",
    },
    {
      title: "React",
      description: isEnglish
        ? "Component-based development"
        : "توسعه کامپوننت‌محور",
    },
    {
      title: "Next.js",
      description: isEnglish
        ? "Building modern applications"
        : "ساخت اپلیکیشن‌های مدرن",
    },
  ];

  // Vertical curved path for mobile and tablet
  const timelinePath =
    "M220 55 C220 80 40 80 220 110 S400 140 220 165 S40 195 220 220 S400 250 220 275 S40 305 220 330 S220 355 220 385";

  // Horizontal curved path for desktop
  const horizontalTimelinePath =
    "M0 220 C36 220 36 40 73 220 S110 400 146.7 220 S183 40 220 220 S257 400 293.3 220 S330 40 366.7 220 S404 400 440 220";

  return (
    <section
      id="about"
      className={`${styles.about} ${isEnglish ? styles.english : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            <span className={styles.sectionNumber}>01</span>
            <span>{isEnglish ? "ABOUT ME" : "درباره من"}</span>
          </span>

          <div className={styles.subHeading}>
            <h2 dir={isEnglish ? "ltr" : "rtl"}>
              {isEnglish ? "Who Am I?" : "من چه کسی هستم؟"}
            </h2>
            <span className={styles.subHeadingLine} />
          </div>
        </div>

        <div className={styles.introduction}>
          <p className={styles.lead}>
            {isEnglish
              ? "I'm a Front-End Developer passionate about creating meaningful digital experiences."
              : "من یک توسعه‌دهنده فرانت‌اند هستم که به ساخت تجربه‌های دیجیتال کاربردی و جذاب علاقه دارم."}
          </p>

          <p className={styles.description}>
            {isEnglish
              ? "I enjoy turning ideas and designs into responsive, user-friendly interfaces. I focus on writing clean, maintainable code and continuously improving my skills by learning and building real-world projects."
              : "از تبدیل ایده‌ها و طراحی‌ها به رابط‌های کاربری واکنش‌گرا و ساده لذت می‌برم. در کارهایم به کدنویسی تمیز و قابل نگهداری اهمیت می‌دهم و با یادگیری مداوم و ساخت پروژه‌های واقعی، برای بهتر شدن مهارت‌هایم تلاش می‌کنم."}
          </p>
        </div>

        <div className={styles.principles}>
          <div className={styles.subHeading}>
            <h3>{isEnglish ? "What Matters to Me" : "اصول کاری من"}</h3>
            <span className={styles.subHeadingLine} />
          </div>

          <div className={styles.principleGrid}>
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article className={styles.principle} key={item.title}>
                  <Icon className={styles.principleIcon} />
                  <h4>{item.title}</h4>
                  <span className={styles.principleUnderline} />
                </article>
              );
            })}
          </div>
        </div>

        <div className={styles.journey}>
          <div className={styles.subHeading}>
            <h3>{isEnglish ? "My Learning Journey" : "مسیر یادگیری من"}</h3>
            <span className={styles.subHeadingLine} />
          </div>

          <div className={styles.timeline}>
            <div className={styles.timelineTrack} aria-hidden="true">
              <svg viewBox="0 0 440 440" preserveAspectRatio="none">
                {/* Desktop: horizontal curved paths */}
                <path
                  d={horizontalTimelinePath}
                  className={`${styles.timelinePath} ${styles.horizontalPath}`}
                />
                <path
                  d={horizontalTimelinePath}
                  className={`${styles.timelineFlow} ${styles.horizontalPath}`}
                />

                {/* Mobile and tablet: vertical curved paths */}
                <path
                  d={timelinePath}
                  className={`${styles.timelinePath} ${styles.verticalPath}`}
                />
                <path
                  d={timelinePath}
                  className={`${styles.timelineFlow} ${styles.verticalPath}`}
                />
              </svg>
            </div>

            {journey.map((item, index) => (
              <article className={styles.journeyStep} key={item.title}>
                <div className={styles.stepMarker}>
                  <span>{`0${index + 1}`}</span>
                </div>

                <div className={styles.stepContent}>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.toolsNote}>
            <span className={styles.toolsIcon}>
              <FiGitBranch />
            </span>

            <span className={styles.toolsText}>
              {isEnglish
                ? "Working with Git & GitHub throughout the journey"
                : "استفاده از Git و GitHub در تمام مراحل توسعه"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
