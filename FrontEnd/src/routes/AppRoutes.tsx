import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Systems from "../pages/Systems";
import Patches from "../pages/Patches";
import Approvals from "../pages/Approvals";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/systems" element={<Systems />} />
      <Route path="/patches" element={<Patches />} />
      <Route path="/approvals" element={<Approvals />} />
    </Routes>
  );
}