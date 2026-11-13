import React from "react";
import "../styles/Experience.css";

const experienceData = [
  {
    id: 1,
    role: "Mentor — Smart Interviews",
    date: "Aug 2026 – Present",
    description:
      "Mentoring peers in DSA, problem solving, and interview preparation.",
    icon: (
      <svg
        xmlns="http://w3.org"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 2,
    role: "CodeNyx 2026",
    date: "March 2026",
    description: "Top Contributer of CodeNyx Hackathon conducted by GDG OnCampus CVR",
    icon: (
      <svg
        xmlns="http://w3.org"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    id: 3,
    role: "Coding Contests",
    date: "Jan 2025 – Present",
    description:
      "Participated in multiple coding contests (Codeforces, LeetCode, CodeChef).",
    icon: (
      <svg
        xmlns="http://w3.org"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    ),
  },
];

function Experience() {
  return (
    <section id="experience">
      <div className="leftexperience">
        <p className="experience-label">04 / EXPERIENCE &amp; ACHIEVEMENTS</p>
        <h2 className="experience-title">
          Experience &amp;
          <br />
          Achievements
        </h2>
      </div>

      <div className="rightexperience">
        <div className="timeline-list">
          {experienceData.map((item, index) => (
            <div className="timeline-item" key={item.id}>
              <div className="timeline-marker">
                <span className="timeline-dot"></span>
                {index !== experienceData.length - 1 && (
                  <span className="timeline-line"></span>
                )}
              </div>

              <div className="timeline-icon-box">{item.icon}</div>

              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-role">{item.role}</h3>
                  {item.date && (
                    <span className="timeline-date">{item.date}</span>
                  )}
                </div>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
