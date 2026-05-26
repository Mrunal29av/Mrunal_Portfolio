import React from "react";

const resumeUrl = `${process.env.PUBLIC_URL}/_Resume_.pdf`;

const Resume = () => {
  return (
    <section id="resume" className="resume-container">
      <h2>📄 Resume</h2>
      <a href={resumeUrl} download className="resume-btn">
        Download Resume
      </a>
    </section>
  );
};

export default Resume;
