import { connectDB } from "../db";
import { computeAnomaly, extractClientIp } from "./attendanceUtils";

const OFFICE_START_HOUR = 10;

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

    const existing = await attendance.findOne({ userId, date: today });
    if (existing) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Already checked in for today" }),
      };
    }

    const isLate = now.getHours() >= OFFICE_START_HOUR;
    const ip = extractClientIp(event);
    const checkInMeta = {
      ip,
      timezone: clientMeta?.timezone || null,
      deviceHash: clientMeta?.deviceHash || null,
      deviceLabel: clientMeta?.deviceLabel || null,
      location: clientMeta?.location || null,
      locationError: clientMeta?.locationError || null,
    };

    const draftRecord = {
      checkInAt: now.toISOString(),
      checkOutAt: null,
      durationMinutes: 0,
      checkInMeta,
      checkOutMeta: null,
    };
    const anomaly = computeAnomaly(draftRecord);

    await attendance.insertOne({
      userId,
      date: today,
      checkIn: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      checkInAt: now.toISOString(),
      checkOut: null,
      checkOutAt: null,
      durationMinutes: 0,
      isLate,
      attendanceStatus: isLate ? "late" : "present",
      checkInMeta,
      checkOutMeta: null,
      anomalyScore: anomaly.score,
      anomalyFlags: anomaly.flags,
      review: {
        reviewed: false,
        reviewedAt: null,
        reviewedBy: null,
        reviewNote: null,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Checked in successfully",
        isLate,
        attendanceStatus: isLate ? "late" : "present",
      }),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err?.message || "Check-in failed" }),
    };
  }
};
