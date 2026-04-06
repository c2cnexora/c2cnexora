import { ObjectId } from "mongodb";
import { connectDB } from "../db";

export const handler = async (event: any) => {
  try {
    const { adminUserId, attendanceId, reviewed, reviewNote } = JSON.parse(
      event.body || "{}"
    );

    if (!adminUserId || !attendanceId || typeof reviewed !== "boolean") {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "adminUserId, attendanceId and reviewed are required",
        }),
      };
    }

    const db = await connectDB();
    const users = db.collection("users");
    const attendance = db.collection("attendance");

    const adminUser = await users.findOne({ email: adminUserId });
    if (!adminUser || adminUser.role !== "admin") {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: "Only admins can review attendance." }),
      };
    }

    await attendance.updateOne(
      { _id: new ObjectId(attendanceId) },
      {
        $set: {
          review: {
            reviewed,
            reviewedAt: reviewed ? new Date().toISOString() : null,
            reviewedBy: reviewed ? adminUserId : null,
            reviewNote: reviewed ? reviewNote || null : null,
          },
          updatedAt: new Date().toISOString(),
        },
      }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Attendance review updated" }),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err?.message || "Failed to update review" }),
    };
  }
};
