import { useState } from "react";
import { getStudentById } from "./StudentService";

export default function SearchStudent() {
  const [id, setId] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  const search = () => {
    setError("");
    getStudentById(id)
      .then((res) => setStudent(res.data))
      .catch(() => setError("Student not found"));
  };

  return (
    <div className="container mt-5 col-md-6">
      <div className="card shadow p-4">
        <h3 className="text-center mb-4">🎓 Student Marks Search</h3>

        <div className="input-group mb-3">
          <input
            className="form-control"
            placeholder="Enter Student ID"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          <button className="btn btn-primary" onClick={search}>
            Search
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {student && (
          <div className="alert alert-success">
            <p>
              <b>ID:</b> {student.ID}
            </p>
            <p>
              <b>Name:</b> {student.name}
            </p>
            <p>
              <b>Mark:</b> {student.mark}
            </p>
          </div>
        )}

        <div className="text-center mt-3">
          <a href="/admin" className="btn btn-outline-dark">
            Admin Login
          </a>
        </div>
      </div>
    </div>
  );
}
