import React from "react";
import Link from "next/link";

const NavBar = () => {
  const links = [
    ["Classroom Courses", "/classroom-courses", false],
    ["Online Courses", "/online-courses", false],
    ["Test Series", "/test-series", false],
    ["Results", "/results", false],
    ["Study Materials", "/study-materials", false],
    ["Scholarships", "/scholarships", true],
    ["ALLEN Store", "/allen-store", false],
    ["More", "/more", false],
  ];

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-top">
        <div className="brand-and-location">
          <Link className="brand" href="/" aria-label="Allen home">
            ALLEN
          </Link>

          <div className="location">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s6-5.1 6-12a6 6 0 1 0-12 0c0 6.9 6 12 6 12Z" />
              <circle cx="12" cy="9" r="2.2" />
            </svg>
            <span>Ahmedabad</span>
            <button className="change-location" type="button">
              Change
            </button>
            <button className="edit-location" type="button" aria-label="Change location">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.7 5.3 18.7 9.3 8.4 19.6H4.4v-4l10.3-10.3ZM16.4 3.6l1.1-1.1a1.4 1.4 0 0 1 2 0l1.1 1.1a1.4 1.4 0 0 1 0 2l-1.1 1.1-3.1-3.1Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="navbar-links">
        {links.map(([label, href, isNew]) => (
          <Link className="nav-link main-nav-link" key={href as string} href={href as string}>
            <span>{label as string}</span>
            {isNew && <span className="new-badge">NEW</span>}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default NavBar;
