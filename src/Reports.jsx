import React from "react";

function Report() {
  const totalStudents = 120;
  const passedStudents = 95;
  const failedStudents = 25;
  const averageMarks = 78;

  return (
    <div className="report-container">
      <h1>📊 Student Report Dashboard</h1>

      <div className="report-cards">
        <div className="report-card">
          <h2>{totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="report-card">
          <h2>{passedStudents}</h2>
          <p>Passed Students</p>
        </div>

        <div className="report-card">
          <h2>{failedStudents}</h2>
          <p>Failed Students</p>
        </div>

        <div className="report-card">
          <h2>{averageMarks}%</h2>
          <p>Average Marks</p>
        </div>
      </div>

      <div className="report-table">
        <h2>Performance Summary</h2>

        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Value</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Total Students</td>
              <td>{totalStudents}</td>
            </tr>

            <tr>
              <td>Passed Students</td>
              <td>{passedStudents}</td>
            </tr>

            <tr>
              <td>Failed Students</td>
              <td>{failedStudents}</td>
            </tr>

            <tr>
              <td>Average Marks</td>
              <td>{averageMarks}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Report;