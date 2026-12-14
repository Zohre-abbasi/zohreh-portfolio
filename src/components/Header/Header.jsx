import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import styles from "./Header.module.css";

function Header({ language, setLanguage }) {
  const isEnglish = language === "en";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { id: "home", label: isEnglish ? "Home" : "خانه" },
    { id: "about", label: isEnglish ? "About" : "درباره من" },
    { id: "skills", label: isEnglish ? "Skills" : "مهارت‌ها" },
    { id: "certificates", label: isEnglish ? "Certificates" : "مدارک" },
    { id: "contact", label: isEnglish ? "Contact" : "ارتباط با من" },
  ];

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let currentSection = sections[0];

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          currentSection = section;
        }
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  const handleNavigation = (id, event) => {
    setActiveSection(id);
    setIsMenuOpen(false);

    if (id === "home") {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const handleLanguageChange = () => {
    setLanguage(isEnglish ? "fa" : "en");
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a
          href="#home"
          className={styles.logo}
          onClick={(event) => handleNavigation("home", event)}
        >
          zohreh<span>.</span>
        </a>

        <nav
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}
          aria-label={isEnglish ? "Main navigation" : "منوی اصلی"}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${styles.navLink} ${
                activeSection === item.id ? styles.active : ""
              }`}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={(event) => handleNavigation(item.id, event)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.languageButton}
            onClick={handleLanguageChange}
            aria-label={
              isEnglish ? "Switch to Persian" : "تغییر زبان به انگلیسی"
            }
          >
            {isEnglish ? "FA" : "EN"}
          </button>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setIsMenuOpen((prev) => !prev)}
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
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
