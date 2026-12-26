/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/jsx-no-comment-textnodes */
"use client";

import { useEffect, useState } from "react";
import styles from "./CampusShowcase.module.css";

interface FeatureSlide {
  title: string;
  description: string;
  image: string;
}

interface Campus {
  name: string;
  directionsUrl: string;
  image: string;
}

const featureSlides: FeatureSlide[] = [
  {
    title: "The ALLEN System",
    description:
      "A proven ecosystem that delivers exceptional results through structured learning and comprehensive academic support.",
    image: "/images/allen-classroom-1.png",
  },
  {
    title: "Experienced Faculty",
    description:
      "Qualified and expert faculty who simplify complex concepts through proven teaching methods.",
    image: "/images/allen-classroom-2.png",
  },
  {
    title: "1:1 Mentorship",
    description:
      "Personalised mentorship to keep students focused and motivated throughout their preparation.",
    image: "/images/allen-classroom-3.png",
  },
  {
    title: "Personalised Doubt Solving",
    description:
      "Timely doubt resolution by subject experts to ensure strong conceptual clarity.",
    image: "/images/allen-classroom-4.png",
  },
  {
    title: "Holistic Care",
    description:
      "A well-rounded approach that nurtures academic growth while promoting a healthy study-life balance.",
    image: "/images/allen-classroom-5.png",
  },
  {
    title: "AI-Powered Learning",
    description:
      "ALLEN App combines AI-driven insights, 24×7 doubt support and performance tracking to help students maximise their potential.",
    image: "/images/allen-promo-6.png",
  },
];

const campuses: Campus[] = [
  { name: "Bopal", directionsUrl: "#bopal-directions", image: "/images/allen-center-1.png" },
  { name: "Chandkheda", directionsUrl: "#chandkheda-directions", image: "/images/allen-center-2.png" },
  { name: "Gandhinagar", directionsUrl: "#gandhinagar-directions", image: "/images/allen-center-3.png" },
  { name: "Jagatpur", directionsUrl: "#jagatpur-directions", image: "/images/allen-center-4.png" },
  { name: "Maninagar", directionsUrl: "#maninagar-directions", image: "/images/allen-center-5.png" },
  { name: "Nikol", directionsUrl: "#nikol-directions", image: "/images/allen-center-6.png" },
  { name: "Sadhya Sbr", directionsUrl: "#sadhya-sbr-directions", image: "/images/allen-center-7.png" },
];

export default function CampusShowcase({ city = "Ahmedabad" }: { city?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featureSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className={styles.section}>
      {/* Left Auto-Sliding Feature Card */}
      <div
        className={styles.carouselCard}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={styles.slidesTrack}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {featureSlides.map((slide) => (
            <div key={slide.title} className={styles.slide}>
              <h3 className={styles.slideTitle}>{slide.title}</h3>
              <div className={styles.slideImageBox}>
                // eslint-disable-next-line @next/next/no-img-element
                <img src={slide.image} alt={slide.title} />
              </div>
              <p className={styles.slideDesc}>{slide.description}</p>
            </div>
          ))}
        </div>

        {/* Slide Counter Pill + Dots */}
        <div className={styles.carouselFooter}>
          <span className={styles.counterPill}>
            {activeIndex + 1}/{featureSlides.length}
          </span>
          <div className={styles.dots}>
            {featureSlides.map((slide, idx) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Scrollable Campuses List */}
      <div className={styles.campusPanel}>
        <h2 className={styles.panelHeading}>
          Campuses closest to you in <span className={styles.cityHighlight}>{city}</span>
        </h2>

        <div className={styles.campusList}>
          {campuses.map((campus) => (
            <div key={campus.name} className={styles.campusRow}>
              <div className={styles.campusLeft}>
                <div className={styles.campusThumb}>
                  <img src={campus.image} alt={campus.name} />
                </div>
                <div>
                  <div className={styles.campusName}>{campus.name}</div>
                  <a href={campus.directionsUrl} className={styles.directionsLink}>
                    Get Directions <span>&rsaquo;</span>
                  </a>
                </div>
              </div>

              <button type="button" className={styles.knowMoreBtn}>
                Know More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
