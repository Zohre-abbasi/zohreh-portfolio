import { useEffect, useState } from "react";
import styles from "./Certificates.module.css";

import frontendCertificate from "../../assets/images/certificate.webp";
import englishCertificate from "../../assets/images/certificate-english.webp";

const certificates = [
  {
    id: 1,
    category: "Front-End Development",
    title: "Front-End Developer",
    subtitle: "Botostart Bootcamp",
    date: "Completed November 2026",
    persianDate: "تکمیل دوره: نوامبر ۲۰۲۶",
    description:
      "Completed a front-end development bootcamp covering HTML, CSS, JavaScript, Git, React, and Next.js, with a focus on building responsive user interfaces.",
    persianDescription:
      "در بوت‌کمپ توسعه فرانت‌اند بوتواستارت، مهارت‌های HTML، CSS، JavaScript، Git، React و Next.js را فرا گرفتم و با اصول ساخت رابط‌های کاربری واکنش‌گرا آشنا شدم.",
    image: frontendCertificate,
    alt: "Front-End Developer certificate from Botostart",
  },
  {
    id: 2,
    category: "English Language",
    title: "English Intermediate",
    subtitle: "Intermediate Level",
    date: "June 2019",
    persianDate: "ژوئن ۲۰۱۹",
    description:
      "Completed the English Intermediate level with a final score of 100 out of 100.",
    persianDescription:
      "دوره زبان انگلیسی را در سطح Intermediate با امتیاز کامل ۱۰۰ از ۱۰۰ به پایان رساندم.",
    image: englishCertificate,
    alt: "English Intermediate certificate",
  },
];

function Certificates({ language }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const isEnglish = language === "en";
  const activeCertificate = certificates[activeIndex];

  const goToSlide = (index) => {
    setActiveIndex((index + certificates.length) % certificates.length);
  };

  const goToNext = () => {
    goToSlide(activeIndex + 1);
  };

  const goToPrevious = () => {
    goToSlide(activeIndex - 1);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedCertificate) {
        if (event.key === "Escape") {
          setSelectedCertificate(null);
        }
        return;
      }

      if (event.key === "ArrowRight") {
        setActiveIndex(
          (current) =>
            (current + (isEnglish ? 1 : -1) + certificates.length) %
            certificates.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex(
          (current) =>
            (current + (isEnglish ? -1 : 1) + certificates.length) %
            certificates.length,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isEnglish, selectedCertificate]);

  return (
    <>
      <section
        id="certificates"
        className={styles.certificates}
        dir={isEnglish ? "ltr" : "rtl"}
      >
        <div className={styles.container}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>
              <span className={styles.sectionNumber}>03</span>
              <span>
                {isEnglish ? "MY CERTIFICATES" : "مدارک و گواهینامه‌ها"}
              </span>
            </span>
            <p className={styles.sectionDescription}>
              {isEnglish
                ? "A collection of certificates highlighting my professional training and English language proficiency."
                : "در این بخش، گواهینامه‌های مرتبط با آموزش‌های تخصصی و دانش زبان انگلیسی‌ام را مشاهده می‌کنید."}
            </p>
          </div>

          <div className={styles.slider}>
            <div className={styles.slideHeader}>
              <span className={styles.slideCategory}>
                {activeCertificate.category}
              </span>

              <span className={styles.slideCount}>
                {String(activeIndex + 1).padStart(2, "0")}
                <span> / </span>
                {String(certificates.length).padStart(2, "0")}
              </span>
            </div>

            <div className={styles.slide} key={activeCertificate.id}>
              <div className={styles.certificateVisual}>
                <button
                  type="button"
                  className={styles.imageButton}
                  onClick={() => setSelectedCertificate(activeCertificate)}
                  aria-label={
                    isEnglish
                      ? `Enlarge ${activeCertificate.title} certificate`
                      : `نمایش بزرگ مدرک ${activeCertificate.title}`
                  }
                >
                  <img
                    src={activeCertificate.image}
                    alt={activeCertificate.alt}
                    loading="lazy"
                    decoding="async"
                  />

                  <span className={styles.zoomLabel}>
                    {isEnglish
                      ? "View full certificate ↗"
                      : "مشاهده تصویر کامل ↗"}
                  </span>
                </button>
              </div>

              <div className={styles.slideInfo}>
                <span className={styles.infoLabel}>
                  {isEnglish ? "CERTIFICATE" : "گواهینامه"}
                </span>

                <h3>{activeCertificate.title}</h3>

                <p className={styles.subtitle}>{activeCertificate.subtitle}</p>

                <div className={styles.infoDivider} />

                <p className={styles.description}>
                  {isEnglish
                    ? activeCertificate.description
                    : activeCertificate.persianDescription}
                </p>

                <div className={styles.date}>
                  <span className={styles.dateDot} />
                  <span>
                    {isEnglish
                      ? activeCertificate.date
                      : activeCertificate.persianDate}
                  </span>
                </div>

                <div className={styles.sliderControls}>
                  <button
                    type="button"
                    className={styles.arrowButton}
                    onClick={goToPrevious}
                    aria-label={
                      isEnglish ? "Previous certificate" : "مدرک قبلی"
                    }
                  >
                    {isEnglish ? "←" : "→"}
                  </button>

                  <div className={styles.dots}>
                    {certificates.map((certificate, index) => (
                      <button
                        key={certificate.id}
                        type="button"
                        className={`${styles.dot} ${
                          index === activeIndex ? styles.activeDot : ""
                        }`}
                        onClick={() => goToSlide(index)}
                        aria-label={
                          isEnglish
                            ? `Show certificate ${index + 1}`
                            : `نمایش مدرک شماره ${index + 1}`
                        }
                        aria-current={
                          index === activeIndex ? "true" : undefined
                        }
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    className={styles.arrowButton}
                    onClick={goToNext}
                    aria-label={isEnglish ? "Next certificate" : "مدرک بعدی"}
                  >
                    {isEnglish ? "→" : "←"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedCertificate && (
        <div
          className={styles.lightbox}
          onClick={() => setSelectedCertificate(null)}
          role="presentation"
        >
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setSelectedCertificate(null)}
            aria-label={isEnglish ? "Close" : "بستن"}
          >
            ×
          </button>

          <div
            className={styles.lightboxContent}
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.alt}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Certificates;
