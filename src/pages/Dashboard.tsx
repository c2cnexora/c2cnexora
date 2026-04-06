import StudentDashboard from "../features/dashboard/StudentDashboard";
import AdminDashboard from "../features/dashboard/AdminDashboard";
import { getStoredUser } from "../utils/auth";

export default function Dashboard() {
  const user = getStoredUser();

  return (
    <>
      {user.role === "admin" ? <AdminDashboard /> : <StudentDashboard />}
    </>
  );
}
