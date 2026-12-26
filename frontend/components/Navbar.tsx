"use client";

import { useState } from "react";
import styles from "./Navbar.module.css";
import Link from "next/link";

interface SubItem {
  label: string;
  hasArrow?: boolean;
  subItems?: string[];
}

interface NavItem {
  label: string;
  href?: string;
  badge?: string;
  alignRight?: boolean;
  items?: SubItem[];
}

const class11To12Plus = ["Class 11th", "Class 12th", "Class 12th Plus"];
const class6To10 = ["Class 6th", "Class 7th", "Class 8th", "Class 9th", "Class 10th"];
const years2026To2022 = ["2026", "2025", "2024", "2023", "2022"];

const navItems: NavItem[] = [
  {
    label: "Classroom Courses",
    href: "#classroom-courses",
  },
  {
    label: "Online Courses",
    items: [
      { label: "NEET", hasArrow: true, subItems: class11To12Plus },
      { label: "JEE", hasArrow: true, subItems: class11To12Plus },
      { label: "Class 6–10", hasArrow: true, subItems: class6To10 },
      {
        label: "View All Options",
        hasArrow: true,
        subItems: ["Online Courses", "Distance Learning", "International Olympiad"],
      },
    ],
  },
  {
    label: "Test Series",
    items: [
      { label: "NEET", hasArrow: true, subItems: class11To12Plus },
      { label: "JEE (Main+Advanced)", hasArrow: true, subItems: class11To12Plus },
      { label: "JEE Main", hasArrow: true, subItems: class11To12Plus },
      { label: "Class 6–10", hasArrow: true, subItems: class6To10 },
      { label: "KCET/MHT-CET", hasArrow: true, subItems: ["KCET", "MHT-CET"] },
    ],
  },
  {
    label: "Results",
    items: [
      { label: "NEET", hasArrow: true, subItems: years2026To2022 },
      { label: "JEE", hasArrow: true, subItems: years2026To2022 },
      { label: "Class 6–10", hasArrow: true, subItems: ["2026", "2025"] },
    ],
  },
  {
    label: "Study Materials",
    items: [
      {
        label: "JEE Main",
        hasArrow: true,
        subItems: [
          "Previous Year Papers",
          "Sample Papers",
          "Mock Test",
          "Result",
          "Analysis",
          "Syllabus",
          "Exam Date",
          "Percentile Predictor",
          "Answer Key",
          "Counselling",
          "Eligibility",
          "Exam Pattern",
          "JEE Maths",
          "JEE Chemistry",
          "JEE Physics",
        ],
      },
      {
        label: "JEE Advanced",
        hasArrow: true,
        subItems: [
          "Previous Year Papers",
          "Sample Papers",
          "Mock Test",
          "Result",
          "Analysis",
          "Syllabus",
          "Exam Date",
          "Answer Key",
          "Eligibility",
          "Exam Pattern",
          "Rank Predictor",
        ],
      },
      {
        label: "NEET",
        hasArrow: true,
        subItems: [
          "Previous Year Papers",
          "Sample Papers",
          "Mock Test",
          "Result",
          "Analysis",
          "Syllabus",
          "Exam Date",
          "College Predictor",
          "Answer Key",
          "Rank Predictor",
          "Counselling",
          "Eligibility",
          "Exam Pattern",
          "Biology",
        ],
      },
      {
        label: "NCERT Solutions",
        hasArrow: true,
        subItems: [
          "Class 6",
          "Class 7",
          "Class 8",
          "Class 9",
          "Class 10",
          "Class 11",
          "Class 12",
          "Textbooks",
        ],
      },
      {
        label: "CBSE",
        hasArrow: true,
        subItems: [
          "Class 12",
          "Class 11",
          "Class 10",
          "Class 9",
          "Class 8",
          "Class 7",
          "Class 6",
          "Subjects",
          "Syllabus",
          "Notes",
          "Sample Papers",
          "Question Papers",
        ],
      },
      {
        label: "ICSE",
        hasArrow: true,
        subItems: ["Class 10", "Class 9", "Class 8", "Class 7", "Class 6"],
      },
      {
        label: "State Board",
        hasArrow: true,
        subItems: [
          "Bihar",
          "Karnataka",
          "Madhya Pradesh",
          "Maharashtra",
          "Tamilnadu",
          "West Bengal",
          "Uttar Pradesh",
        ],
      },
      {
        label: "Olympiad",
        hasArrow: true,
        subItems: [
          "Maths",
          "Science",
          "English",
          "Social Science",
          "NSO",
          "IMO",
          "NMTC",
        ],
      },
    ],
  },
  {
    label: "Scholarships",
    badge: "NEW",
    items: [
      { label: "ASAT", hasArrow: false },
      { label: "TALLENTEX", hasArrow: false },
    ],
  },
  {
    label: "ALLEN E-Store",
    href: "#allen-e-store",
  },
  {
    label: "More",
    alignRight: true,
    items: [
      { label: "ALLEN for Schools", hasArrow: false },
      { label: "About ALLEN", hasArrow: false },
      { label: "Blogs", hasArrow: false },
      { label: "News", hasArrow: false },
      { label: "Careers", hasArrow: false },
    ],
  },
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Top Bar */}
        <div className={styles.topRow}>
          <div className={styles.leftGroup}>
            <Link href="/" className={styles.logo}>
              ALLEN
            </Link>

            <button type="button" className={styles.cityPill}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className={styles.cityName}>Ahmedabad</span>
              <span className={styles.changeText}>Change</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0d6efd" strokeWidth="2">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
              </svg>
            </button>
          </div>

          <div className={styles.rightGroup}>
            <button type="button" className={styles.callBtn} aria-label="Call Us">
              <Link href="tel:+91-120-4567890">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
                </svg>
              </Link>
            </button>

            <button type="button" className={styles.loginBtn}>
              <Link href="/login">Login</Link>
            </button>
          </div>
        </div>
        {/* Bottom Bar */}
        <nav>
          <ul className={styles.navList}>
            {navItems.map((nav) => {
              const hasDropdown = Boolean(nav.items?.length);
              const isOpen = openMenu === nav.label;

              if (!hasDropdown) {
                return (
                  <li key={nav.label} className={styles.navItem}>
                    <Link className={styles.navButton} href={nav.href ?? "#"}>
                      {nav.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={nav.label}
                  className={styles.navItem}
                  onMouseEnter={() => {
                    setOpenMenu(nav.label);
                    setOpenSubMenu(null);
                  }}
                  onMouseLeave={() => {
                    setOpenMenu(null);
                    setOpenSubMenu(null);
                  }}
                >
                  <button
                    type="button"
                    className={styles.navButton}
                    onClick={() => setOpenMenu(isOpen ? null : nav.label)}
                  >
                    {nav.badge && <span className={styles.newBadge}>{nav.badge}</span>}
                    <span>{nav.label}</span>
                    {isOpen && <span className={styles.activeBar} />}
                  </button>

                  {isOpen && (
                    <div
                      className={`${styles.dropdownMenu} ${
                        nav.alignRight ? styles.dropdownRight : ""
                      }`}
                    >
                      {nav.items!.map((subItem) => {
                        const isSubOpen = openSubMenu === subItem.label;
                        const hasNested = Boolean(subItem.subItems?.length);

                        return (
                          <div
                            key={subItem.label}
                            className={styles.subItemWrapper}
                            onMouseEnter={() => setOpenSubMenu(subItem.label)}
                          >
                            <Link
                              href={`#${subItem.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                              className={`${styles.dropdownItem} ${
                                isSubOpen && hasNested ? styles.dropdownItemActive : ""
                              }`}
                            >
                              <span>{subItem.label}</span>
                              {subItem.hasArrow && (
                                <span className={styles.chevron}>&rsaquo;</span>
                              )}
                            </Link>

                            {/* Nested Right-Side Flyout Card */}
                            {isSubOpen && hasNested && (
                              <div className={styles.subMenu}>

                                {subItem.subItems!.map((nested) => (
                                  <Link
                                    key={nested}
                                    href={`#${nested.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                    className={styles.subMenuItem}
                                  >
                                    {nested}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
