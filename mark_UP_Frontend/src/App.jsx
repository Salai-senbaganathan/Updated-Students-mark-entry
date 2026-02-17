import { BrowserRouter, Routes, Route } from "react-router-dom";

import SearchStudent from "./SearchStudent";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public page */}
        <Route path="/" element={<SearchStudent />} />

        {/* Admin login */}
        <Route path="/admin" element={<AdminLogin />} />

        {/* Admin dashboard */}
        <Route path="/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
