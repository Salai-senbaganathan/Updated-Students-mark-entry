import { useState } from "react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    sessionStorage.setItem("auth", JSON.stringify({ username, password }));
    window.location.href = "/dashboard";
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card shadow p-4">
        <h3 className="text-center mb-4">🔐 Admin Login</h3>

        <input
          className="form-control mb-3"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-success w-100" onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}
