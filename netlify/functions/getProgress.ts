import { connectDB } from "../db";

export const handler = async (event: any) => {
  const userId = event.queryStringParameters.userId;

  const db = await connectDB();

  const totalTasks = await db
    .collection("tasks")
    .countDocuments({ assignedTo: userId });

  const completedTasks = await db
    .collection("tasks")
    .countDocuments({
      assignedTo: userId,
      status: "submitted",
    });

  const attendanceCount = await db
    .collection("attendance")
    .countDocuments({
      userId,
      status: "present",
    });

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Career score (simple formula)
  const score = Math.min(100, progress + attendanceCount * 2);

  return {
    statusCode: 200,
    body: JSON.stringify({
      totalTasks,
      completedTasks,
      progress,
      score,
    }),
  };
};