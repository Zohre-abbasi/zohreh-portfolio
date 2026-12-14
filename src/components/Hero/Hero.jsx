import profileImage from "../../assets/images/profile.webp";
import { FiCode } from "react-icons/fi";
import styles from "./Hero.module.css";

function Hero({ language }) {
  const isEnglish = language === "en";

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.visual}>
        <div className={styles.portraitFrame}>
          <div className={styles.photoPlaceholder}>
            <img
              src={profileImage}
              alt={isEnglish ? "Zohreh Abasi" : "زهره عباسی"}
              className={styles.profileImage}
            />
          </div>

          <span className={styles.frameDecoration} />
        </div>

        <div className={styles.glow} />
      </div>
      <div className={styles.content}>
        <span className={styles.eyebrow}>
          <FiCode aria-hidden="true" />
          {isEnglish
            ? "WELCOME TO MY WORLD OF DESIGN & CODE!"
            : "به دنیای طراحی و کدنویسی من خوش آمدید!"}
        </span>

        <h1 className={styles.name}>
          {isEnglish ? (
            <>
              I'm <span>Zohreh Abasi</span>,
            </>
          ) : (
            <>
              سلام، من<span>زهره عباسی</span>هستم،</>
          )}
        </h1>
        <h2 className={styles.title}>
          {isEnglish ? "Frontend Developer." : "توسعه‌دهنده فرانت‌اند."}
        </h2>

        <p className={styles.description}>
          {isEnglish
            ? "I create beautiful, functional and responsive digital experiences with a passion for clean code and thoughtful design."
            : "من با علاقه به طراحی و کدنویسی تمیز، تجربه‌های دیجیتال زیبا، کاربردی و واکنش‌گرا خلق می‌کنم."}
        </p>

        <div className={styles.actions}>
          <a href="#contact" className={styles.primaryButton}>
            {isEnglish ? "Let's Connect" : "ارتباط با من"}
          </a>

          <a href="#about" className={styles.secondaryButton}>
            {isEnglish ? "Discover More" : "بیشتر درباره من"}
          </a>
        </div>

        <div className={styles.signature}>
          <span />
          {isEnglish ? "DESIGN · CODE · CREATE" : "طراحی · کدنویسی · خلاقیت"}
        </div>
      </div>
    </section>
  );
}

export default Hero;
