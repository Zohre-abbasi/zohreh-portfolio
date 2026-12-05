import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import styles from "./Header.module.css";

function Header({ language, setLanguage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const isEnglish = language === "en";

  const toggleLanguage = () => {
    setLanguage(isEnglish ? "fa" : "en");
    closeMenu();
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo} onClick={closeMenu}>
          zohreh<span>.</span>
        </a>

        <nav
          id="main-navigation"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}
        >
          <a href="#home" onClick={closeMenu}>
            {isEnglish ? "Home" : "خانه"}
          </a>
          <a href="#about" onClick={closeMenu}>
            {isEnglish ? "About" : "درباره من"}
          </a>
          <a href="#skills" onClick={closeMenu}>
            {isEnglish ? "Skills" : "مهارت‌ها"}
          </a>
          <a href="#certificates" onClick={closeMenu}>
            {isEnglish ? "Certificates" : "مدارک"}
          </a>
          <a href="#contact" onClick={closeMenu}>
            {isEnglish ? "Contact" : "ارتباط با من"}
          </a>
        </nav>

        <div className={styles.actions}>
          <button
            className={styles.language}
            type="button"
            onClick={toggleLanguage}
          >
            {isEnglish ? "FA" : "EN"}
          </button>

          <button
            className={styles.menuButton}
            type="button"
            aria-label={
              isMenuOpen
                ? isEnglish
                  ? "Close menu"
                  : "بستن منو"
                : isEnglish
                  ? "Open menu"
                  : "باز کردن منو"
            }
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
