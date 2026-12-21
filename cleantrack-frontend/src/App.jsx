
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import CitizenDashboard from "./pages/CitizenDashboard";
import NewReport from "./pages/NewReport";
import MyReports from "./pages/MyReports";

import AdminDashboard from "./pages/AdminDashboard";
import AdminReports from "./pages/AdminReports";
import WorkerManagement from "./pages/WorkerManagement";

import WorkerTasks from "./pages/WorkerTasks";
import Home from "./pages/Home";

import ProtectedRoute from "./components/ProtectedRoute";
import EcoMotionLayer from "./components/EcoMotionLayer";

function App() {
  return (
    <>
      <EcoMotionLayer />
      <Routes>

      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Citizen Routes */}
      <Route element={
        <ProtectedRoute allowedRoles={["CITIZEN"]} />
      }>
        <Route path="/citizen" element={<CitizenDashboard />} />
        <Route path="/new-report" element={<NewReport />} />
        <Route path="/my-reports" element={<MyReports />} />
      </Route>

      {/* Admin Routes */}
      <Route element={
        <ProtectedRoute allowedRoles={["ADMIN"]} />
      }>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/workers" element={<WorkerManagement />} />
      </Route>

      {/* Worker Routes */}
      <Route element={
        <ProtectedRoute allowedRoles={["WORKER"]} />
      }>
        <Route path="/worker" element={<WorkerTasks />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </>
  );
}

export default App;
