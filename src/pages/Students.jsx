import { useEffect, useState } from "react";
import "./students.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [show, setShow] = useState(true); // ✅ KEEP HIDE FUNCTION

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch student data.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="card students-card">
      <h3>Student List</h3>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Students" : "Show Students"}
      </button>

      {loading && <p className="loading">Loading students...</p>}
      {error && <p className="error">{error}</p>}

      {show && !loading && !error && (
  <div className="table-wrapper">
    <div className="students-table">
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Course</th>
          <th>Year</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>
              <div className="name-wrap">
                <span className="avatar">{(student.name||"?").split(' ').map(n=>n[0]).slice(0,2).join('').toUpperCase()}</span>
                <div className="name-text">
                  <strong>{student.name}</strong>
                  <div className="muted">{student.username ? `@${student.username}` : ""}</div>
                </div>
              </div>
            </td>
            <td>{student.email}</td>
            <td><span className="badge course-badge">BS Information Technology</span></td>
            <td><span className="badge year-badge">3rd Year</span></td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  </div>
)}
    </div>
  );
}

export default Students;
