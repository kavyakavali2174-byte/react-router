import React from "react";

function About() {
  return (
    <div className="about-container">

      <h1>🎓 About Student Management System</h1>

      <p className="about-text">
        The Student Management System is a React-based web application
        developed to manage student information in a simple and efficient way.
        It allows users to add, view, search, and delete student records with
        proper validation.
      </p>

      <div className="about-cards">

        <div className="about-card">
          <h2>📌 Our Mission</h2>
          <p>
            To simplify student data management using a modern React
            application with a user-friendly interface.
          </p>
        </div>

        <div className="about-card">
          <h2>🚀 Features</h2>
          <ul>
            <li>Add Student Details</li>
            <li>Delete Student Records</li>
            <li>Search Students</li>
            <li>Input Validation</li>
            <li>Responsive Design</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>⚛️ Technologies Used</h2>
          <ul>
            <li>React.js</li>
            <li>JSX</li>
            <li>CSS3</li>
            <li>JavaScript (ES6)</li>
            <li>useState Hook</li>
          </ul>
        </div>

      </div>

      <div className="developer-card">

        <h2>👩‍💻 Developer Information</h2>

        <p><strong>Name:</strong> Kavya</p>
        <p><strong>Project:</strong> Student Management System</p>
        <p><strong>Course:</strong> React Assignment</p>
        <p><strong>Year:</strong> 2026</p>

      </div>

    </div>
  );
}

export default About;