import React from "react";
import "../styles/About.css";

function About() {
  return (
    <section id="about">
      <div className="leftabout">
        <p className="about-label">
          01 / ABOUT ME <span className="about-line"></span>
        </p>
        <h2 className="about-title">About Me</h2>
      </div>

      <div className="rightabout">
        <p className="about-description">
          Final-year B.Tech Computer Science student fueled by curiosity for tech, life, and constant experimentation. Passionate about making things interesting, enjoying the process, and solving real-world problems along the way.
        </p>

        <div className="about-highlights">
          <div className="highlight-item">
            <svg
              className="highlight-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
            <div className="highlight-text">
              <span>B.Tech CSE</span>
              <span>(2023 – 2027)</span>
            </div>
          </div>

          <div className="highlight-item">
            <svg
              className="highlight-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <div className="highlight-text">
              <span>India</span>
            </div>
          </div>

          <div className="highlight-item">
            <svg
              className="highlight-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="6" />
              <circle cx="12" cy="12" r="2" />
              <line x1="22" y1="2" x2="15" y2="9" />
            </svg>
            <div className="highlight-text">
              <span>Seeking SDE Intern /</span>
              <span>Full-time Opportunities</span>
            </div>
          </div>

          <div className="highlight-item">
            <svg
              className="highlight-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="2" y1="20" x2="22" y2="20" />
            </svg>
            <div className="highlight-text">
              <span>Open to</span>
              <span>Work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
