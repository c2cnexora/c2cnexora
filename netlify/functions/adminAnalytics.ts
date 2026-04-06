import { connectDB } from "../db";

export const handler = async () => {
  const db = await connectDB();

  const totalStudents = await db
    .collection("users")
    .countDocuments({ role: "student" });

  const activeInterns = await db
    .collection("applications")
    .countDocuments({ status: "approved" });

  const totalAttendance = await db
    .collection("attendance")
    .countDocuments();

  const presentCount = await db
    .collection("attendance")
    .countDocuments({ status: "present" });

  const attendanceRate =
    totalAttendance === 0
      ? 0
      : Math.round((presentCount / totalAttendance) * 100);

  return {
    statusCode: 200,
    body: JSON.stringify({
      totalStudents,
      activeInterns,
      attendanceRate,
    }),
  };
};