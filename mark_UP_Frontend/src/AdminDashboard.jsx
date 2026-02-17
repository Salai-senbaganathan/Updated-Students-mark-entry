import { useEffect, useState } from "react";
import { getAllStudents, deleteStudent, addStudent } from "./StudentService";

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [newStudent, setNewStudent] = useState({
    ID: "",
    name: "",
    mark: "",
  });

  // load students from DB
  const loadStudents = () => {
    getAllStudents().then((res) => setStudents(res.data));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // delete student
  const remove = (id) => {
    deleteStudent(id).then(() => loadStudents());
  };

  // add student
  const add = () => {
    addStudent(newStudent).then(() => {
      loadStudents();
      setShowForm(false);
      setNewStudent({ ID: "", name: "", mark: "" });
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <div className="d-flex justify-content-between mb-3">
          <h3>📋 Student Records</h3>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            ➕ Add Student
          </button>
        </div>

        {showForm && (
          <div className="row g-2 mb-4">
            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="ID"
                value={newStudent.ID}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, ID: e.target.value })
                }
              />
            </div>

            <div className="col-md-5">
              <input
                className="form-control"
                placeholder="Name"
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
              />
            </div>

            <div className="col-md-2">
              <input
                className="form-control"
                placeholder="Mark"
                value={newStudent.mark}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, mark: e.target.value })
                }
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-success w-100" onClick={add}>
                Save
              </button>
            </div>
          </div>
        )}

        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Mark</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.ID}>
                <td>{s.ID}</td>
                <td>{s.name}</td>
                <td>{s.mark}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => remove(s.ID)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
