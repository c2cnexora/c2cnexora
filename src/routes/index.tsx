import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../features/auth/Login";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import AdminRoute from "./AdminRoute";
import Programs from "../features/programs/Programs";
import CreateProgram from "../features/programs/CreateProgram";
import Tasks from "../features/tasks/Tasks";
import CreateTask from "../features/tasks/CreateTask";
import Attendance from "../features/attendance/Attendance";
import Layout from "../components/Layout";
import InterestApply from "../features/public/InterestApply";
import InterestApplications from "../features/admin/InterestApplications";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/apply-next-batch" element={<InterestApply />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <Navigate to="/login" replace state={{ message: "Self-registration is disabled. Please apply for next batch." }} />
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/programs"
        element={
          <ProtectedRoute>
            <Layout>
              <Programs />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tasks"
        element={
          <ProtectedRoute>
            <Layout>
              <Tasks />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/attendance"
        element={
          <ProtectedRoute>
            <Layout>
              <Attendance />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/interests"
        element={
          <AdminRoute>
            <Layout>
              <InterestApplications />
            </Layout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/create-program"
        element={
          <AdminRoute>
            <Layout>
              <CreateProgram />
            </Layout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/create-task"
        element={
          <AdminRoute>
            <Layout>
              <CreateTask />
            </Layout>
          </AdminRoute>
        }
      />
    </Routes>
  );
}
