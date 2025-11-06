import React from "react";
import "/src/App.css"; // Import your CSS file

const Resume = () => {
  return (
    <div className="resume">
      {/* Header */}
      <header className="header">
        <h1 className="name">SRUTHI C</h1>
        <p className="contact">
          Phone: +91-7306143636 | Email: sruthisreelal@email.com | LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/sruthic07"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.linkedin.com/in/sruthic07
          </a>
        </p>
      </header>

      {/* Career Objective */}
      <section className="section">
        <h2 className="section-title">Career Objective</h2>
        <p className="text">
          Post-graduation student in Software Application Development seeking
          challenging opportunities to work for a renowned organization to
          enhance my knowledge, skills and techniques which can benefit the
          organization.
        </p>
      </section>

      {/* Education */}
      <section className="section">
        <h2 className="section-title">Education</h2>

        <div className="entry">
          <div className="title">
            Kerala University – Graduation in Computer Application
          </div>
          <div className="meta">2025 | CGPA: 7.36</div>
        </div>

        <div className="entry">
          <div className="title">
            State Board of HSE, Kerala – Higher Secondary Education in Computer
            Science
          </div>
          <div className="meta">2022 | Percentage: 92.58%</div>
        </div>
      </section>

      {/* Certifications & Training */}
      <section className="section">
        <h2 className="section-title">Certifications & Training</h2>
        <ul className="simple">
          <li>Website Building Mastery – Issued 28 Aug 2024</li>
          <li>Full Stack Web Development Internship – 27 Aug 2024 to 27 Nov 2024</li>
          <li>ChatGPT Masterclass – Issued 22 Dec 2024</li>
        </ul>
      </section>

      {/* Projects */}
      <section className="section">
        <h2 className="section-title">Projects</h2>

        <div className="project">
          <div className="project-title">
            Baby Care Management System – Python & Django
          </div>
          <p className="project-desc">
            Designed and developed a management system for baby care facilities
            including admin, daycare, and user modules. (Issued 18 Aug 2024)
          </p>
        </div>

        <div className="project">
          <div className="project-title">
            Derm Mastero – AI Skin Expert System – Python
          </div>
          <p className="project-desc">
            Mobile-based web application providing AI-driven skin expertise.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="section">
        <h2 className="section-title">Technical Skills</h2>
        <ul className="skill-list">
          <li>Web Development Skills (Front-end & Back-end)</li>
          <li>Database Management Basics (SQL/NoSQL)</li>
          <li>Programming (Python, Django, JavaScript basics)</li>
          <li>MS Office</li>
        </ul>
      </section>

      {/* Languages */}
      <section className="section">
        <h2 className="section-title">Languages Known</h2>
        <p className="text">English, Hindi, Malayalam</p>
      </section>

      {/* Reference */}
      <section className="section">
        <h2 className="section-title">Reference</h2>
        <p className="text">
          Mrs. Sinomol Antony <br />
          Head of Department, Computer Applications <br />
          Margregorios College of Arts & Science, Punnapra, Kerala <br />
          Phone: 9074753550
        </p>
      </section>

      {/* Declaration */}
      <section className="section">
        <h2 className="section-title">Declaration</h2>
        <p className="text">
          I hereby declare that the particulars of information and facts stated
          herein are true, correct and complete to the best of my knowledge and
          belief.
        </p>
        <p className="text">
          Place: Haripad <br />
          Date: 10-Mar-2025 <br />
          Name: Sruthi C
        </p>
      </section>
    </div>
  );
};

export default Resume;
