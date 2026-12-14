import { FiArrowUp } from "react-icons/fi";
import styles from "./Footer.module.css";

function Footer({ language }) {
  const isEnglish = language === "en";
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className={styles.footer} dir={isEnglish ? "ltr" : "rtl"}>
      <div className={styles.container}>
        <div className={styles.mainContent}>
          <div className={styles.brand}>
            <span className={styles.brandName}>ZOHREH ABASI</span>
            <span className={styles.brandCaption}>
              {isEnglish ? "FRONT-END DEVELOPER" : "توسعه‌دهنده فرانت‌اند"}
            </span>
          </div>

          <div className={styles.message}>
            <p>
              {isEnglish ? "Thanks for being here." : "ممنون که همراه من بودی."}
            </p>
            <span>
              {isEnglish
                ? "Every great idea starts somewhere."
                : "هر ایده بزرگی از یک نقطه شروع می‌شود."}
            </span>
          </div>

          <button
            type="button"
            className={styles.backToTop}
            onClick={handleBackToTop}
            aria-label={isEnglish ? "Back to top" : "بازگشت به بالای صفحه"}
          >
            <FiArrowUp />
            <span>{isEnglish ? "BACK TO TOP" : "بازگشت به بالا"}</span>
          </button>
        </div>

        <div className={styles.bottomBar}>
          <span>
            © {currentYear} Zohreh Abasi.
            {isEnglish ? " All rights reserved." : " تمامی حقوق محفوظ است."}
          </span>

          <span className={styles.credit}>
            {isEnglish ? "Made with love" : "طراحی شده با عشق"}
            <span aria-hidden="true">♥</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
