import React from "react";

function Student({ students, deleteStudent }) {
  return (
    <div className="table-section">
      <h2>Student Records</h2>

      {students.length === 0 ? (
        <p className="no-data">No Student Records Found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Roll No</th>
              <th>Name</th>
              <th>Marks</th>
              <th>Result</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.rollNo}</td>
                <td>{student.name}</td>
                <td>{student.marks}</td>

                <td>
                  {student.marks >= 35 ? (
                    <span className="pass">Pass</span>
                  ) : (
                    <span className="fail">Fail</span>
                  )}
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Student;