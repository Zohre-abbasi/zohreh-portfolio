import {
  FiArrowUpRight,
  FiGithub,
  FiInstagram,
  FiSend,
  FiMail,
  FiShare2,
} from "react-icons/fi";

import styles from "./Contact.module.css";

function Contact({ language }) {
  const isEnglish = language === "en";

  const socialLinks = [
    {
      id: "github",
      label: "GitHub",
      description: isEnglish ? "Explore my projects" : "مشاهده پروژه‌های من",
      href: "https://github.com/Zohre-abbasi",
      icon: <FiGithub />,
    },
    {
      id: "instagram",
      label: "Instagram",
      description: isEnglish ? "Let's stay connected" : "ارتباط در اینستاگرام",
      href: "https://www.instagram.com/donya.lifstyle/",
      icon: <FiInstagram />,
    },
    {
      id: "telegram",
      label: "Telegram",
      description: isEnglish ? "Send me a message" : "ارسال پیام مستقیم",
      href: "https://t.me/Donya1235",
      icon: <FiSend />,
    },
    {
      id: "email",
      label: "Email",
      description: isEnglish ? "Send me an email" : "ارسال ایمیل",
      href: "https://mail.google.com/mail/?view=cm&to=abz45don98@gmail.com",
      icon: <FiMail />,
    },
  ];

  return (
    <section
      id="contact"
      className={styles.contact}
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <div className={styles.container}>
        <div className={styles.topLine}>
          <span className={styles.sectionLabel}>
            <span className={styles.sectionNumber}>04</span>
            {isEnglish ? "GET IN TOUCH" : "ارتباط با من"}
          </span>

          <span className={styles.availability}>
            <span className={styles.statusDot} />
            {isEnglish
              ? "OPEN TO CREATIVE COLLABORATIONS"
              : "آماده همکاری‌های خلاقانه"}
          </span>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.intro}>
            <span className={styles.eyebrow}>
              {isEnglish
                ? "HAVE A PROJECT IN MIND?"
                : "پروژه‌ای توی ذهنت داری؟"}
            </span>

            <h2 className={styles.title}>
              {isEnglish ? (
                <>
                  Let's bring
                  <br />
                  ideas <span>to life.</span>
                </>
              ) : (
                <>
                  بیا ایده‌ها رو
                  <br />
                  <span>واقعی کنیم.</span>
                </>
              )}
            </h2>

            <p className={styles.description}>
              {isEnglish
                ? "I'm always interested in meaningful conversations, creative ideas and new opportunities. Feel free to reach out."
                : "همیشه از گفتگوهای ارزشمند، ایده‌های خلاقانه و فرصت‌های تازه استقبال می‌کنم. خوشحال می‌شوم از طریق راه‌های ارتباطی زیر با من در تماس باشی."}
            </p>
            <div className={styles.signature}>
              <span className={styles.signatureLine} />
              {isEnglish
                ? "LOOKING FORWARD TO HEARING FROM YOU"
                : "منتظر پیامتم."}
            </div>
          </div>

          <div className={styles.socialArea}>
            <span className={styles.socialHeading}>
              <FiShare2 />
              {isEnglish ? "WAYS TO CONNECT WITH ME" : "راه‌های ارتباط با من"}
            </span>
            <div className={styles.socialList}>
              {socialLinks.map((item, index) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  <span className={styles.socialIndex}>0{index + 1}</span>

                  <span className={styles.socialIcon}>{item.icon}</span>

                  <span className={styles.socialText}>
                    <strong>{item.label}</strong>
                    <small>{item.description}</small>
                  </span>

                  <span className={styles.linkArrow}>
                    <FiArrowUpRight />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.bottomDivider} />
        <div className={styles.backgroundText} aria-hidden="true">
          CONTACT
        </div>
      </div>
    </section>
  );
}

export default Contact;
