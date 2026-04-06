import { connectDB } from "../db";
import { computeAnomaly, extractClientIp } from "./attendanceUtils";

function resolveAttendanceStatus(durationMinutes: number, isLate: boolean) {
  if (durationMinutes >= 8 * 60) return isLate ? "late-full-day" : "full-day";
  if (durationMinutes >= 4 * 60) return isLate ? "late-half-day" : "half-day";
  return "short-day";
}

export const handler = async (event: any) => {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ message: "Method not allowed" }),
      };
    }

    const { userId, clientMeta } = JSON.parse(event.body || "{}");

    if (!userId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "userId is required" }),
      };
    }

    const today = new Date().toISOString().split("T")[0];
    const now = new Date();

    const db = await connectDB();
    const users = db.collection("users");
    const attendance = db.collection("attendance");

    const requester = await users.findOne({ email: userId }, { projection: { role: 1 } });
    if (requester?.role === "admin") {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: "Admins cannot check in/out." }),
      };
    }

    const record = await attendance.findOne({ userId, date: today });
    if (!record) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "No active check-in found for today" }),
      };
    }

    if (record.checkOutAt) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Already checked out for today" }),
      };
    }

    const checkInAt = record.checkInAt ? new Date(record.checkInAt) : null;
    const durationMinutes = checkInAt ? Math.max(0, Math.floor((now.getTime() - checkInAt.getTime()) / 60000)) : 0;
    const attendanceStatus = resolveAttendanceStatus(durationMinutes, Boolean(record.isLate));
    const ip = extractClientIp(event);

    const checkOutMeta = {
      ip,
      timezone: clientMeta?.timezone || null,
      deviceHash: clientMeta?.deviceHash || null,
      deviceLabel: clientMeta?.deviceLabel || null,
      location: clientMeta?.location || null,
      locationError: clientMeta?.locationError || null,
    };

    const anomaly = computeAnomaly({
      checkInAt: record.checkInAt,
      checkOutAt: now.toISOString(),
      durationMinutes,
      checkInMeta: record.checkInMeta,
      checkOutMeta,
    });

    await attendance.updateOne(
      { userId, date: today },
      {
        $set: {
          checkOut: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          checkOutAt: now.toISOString(),
          durationMinutes,
          attendanceStatus,
          checkOutMeta,
          anomalyScore: anomaly.score,
          anomalyFlags: anomaly.flags,
          updatedAt: new Date().toISOString(),
        },
      }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Checked out successfully",
        durationMinutes,
        attendanceStatus,
      }),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err?.message || "Check-out failed" }),
    };
  }
};
