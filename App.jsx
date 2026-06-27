import React, { useState } from "react";
import "./App.css";

function App() {

  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [search, setSearch] = useState("");

  const [students, setStudents] = useState([]);

  const addStudent = () => {

    if (rollNo === "" || name === "" || marks === "") {
      alert("Please fill all fields");
      return;
    }

    if (marks < 0 || marks > 100) {
      alert("Marks must be between 0 and 100");
      return;
    }

    const newStudent = {
      id: Date.now(),
      rollNo,
      name,
      marks
    };

    setStudents([...students, newStudent]);

    setRollNo("");
    setName("");
    setMarks("");

  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  const totalStudents = students.length;

  const passStudents = students.filter(
    (student) => Number(student.marks) >= 35
  ).length;

  const failStudents = students.filter(
    (student) => Number(student.marks) < 35
  ).length;

  return (
    <div className="main-container">

      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">
          🎓 Scholar Registry
        </div>

        <ul>

          <li>Home</li>

          <li>Students</li>

          <li>Reports</li>

          <li>About</li>

          <li>Contact</li>

        </ul>

      </nav>

      {/* Hero */}

      <section className="hero">

        <h3>WELCOME TO</h3>

        <h1>Student Management System</h1>

        <p>
          A React based application to manage student details
          efficiently with validation, search and records.
        </p>

      </section>

      {/* Statistics */}

      <section className="cards">

        <div className="card">
          <h2>{totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="card">
          <h2>{passStudents}</h2>
          <p>Passed</p>
        </div>

        <div className="card">
          <h2>{failStudents}</h2>
          <p>Failed</p>
        </div>

      </section>

      {/* Registration Form */}

      <section className="form-section">

        <h2>Student Registration</h2>

        <input
          type="text"
          placeholder="Enter Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />

        <button
          className="add-btn"
          onClick={addStudent}
        >
          Add Student
        </button>

      </section>

      {/* Search */}

      <section className="search-box">

        <input
          type="text"
          placeholder="Search by Roll Number or Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </section>
      {/* Student Records */}

      <section className="table-section">

        <h2>Student Records</h2>

        {filteredStudents.length === 0 ? (

          <div className="no-data">

            <h3>No Student Records Found</h3>

            <p>Add a new student to display records.</p>

          </div>

        ) : (

          <table>

            <thead>

              <tr>

                <th>S.No</th>
                <th>Roll No</th>
                <th>Name</th>
                <th>Marks</th>
                <th>Result</th>
                <th>Grade</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {filteredStudents.map((student, index) => (

                <tr key={student.id}>

                  <td>{index + 1}</td>

                  <td>{student.rollNo}</td>

                  <td>{student.name}</td>

                  <td>{student.marks}</td>

                  <td>

                    {student.marks >= 35 ? (

                      <span className="pass">
                        Pass
                      </span>

                    ) : (

                      <span className="fail">
                        Fail
                      </span>

                    )}

                  </td>

                  <td>

                    {student.marks >= 90
                      ? "A+"
                      : student.marks >= 75
                      ? "A"
                      : student.marks >= 60
                      ? "B"
                      : student.marks >= 50
                      ? "C"
                      : student.marks >= 35
                      ? "D"
                      : "F"}

                  </td>

                  <td>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteStudent(student.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </section>

      {/* Information Cards */}

      <section className="info-section">

        <div className="info-card">

          <h3>Student Registration</h3>

          <p>
            Register student details quickly
            using the registration form.
          </p>

        </div>

        <div className="info-card">

          <h3>Search Facility</h3>

          <p>
            Search any student using
            Roll Number or Name.
          </p>

        </div>

        <div className="info-card">

          <h3>Performance</h3>

          <p>
            Student result and grades are
            calculated automatically.
          </p>

        </div>

      </section>

      {/* Footer */}

      <footer className="footer">

        <h2>Student Management System</h2>

        <p>
          React Assignment Project
        </p>

        <p>
          Developed by: Your Name
        </p>

        <p>
          © 2026 All Rights Reserved
        </p>

      </footer>

    </div>

  );

}

export default App;