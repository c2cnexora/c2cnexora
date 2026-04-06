import { connectDB } from "../db";
import { computeAnomaly, computeDurationMinutes } from "./attendanceUtils";

type AttendanceRecord = {
  _id?: unknown;
  userId: string;
  date: string;
  checkIn?: string;
  checkOut?: string | null;
  checkInAt?: string;
  checkOutAt?: string | null;
  durationMinutes?: number;
  isLate?: boolean;
  attendanceStatus?: string;
  anomalyScore?: number;
  anomalyFlags?: string[];
  review?: {
    reviewed: boolean;
    reviewedAt?: string | null;
    reviewedBy?: string | null;
    reviewNote?: string | null;
  };
};

const defaultReview = {
  reviewed: false,
  reviewedAt: null,
  reviewedBy: null,
  reviewNote: null,
};

function normalizeRecord(record: AttendanceRecord, studentName?: string) {
  const anomaly = computeAnomaly(record);

  return {
    ...record,
    _id: record._id ? String(record._id) : undefined,
    studentName: studentName || record.userId,
    durationMinutes: computeDurationMinutes(record),
    anomalyScore:
      typeof record.anomalyScore === "number" ? record.anomalyScore : anomaly.score,
    anomalyFlags: Array.isArray(record.anomalyFlags)
      ? record.anomalyFlags
      : anomaly.flags,
    review: record.review || defaultReview,
  };
}

export const handler = async (event: any) => {
  try {
    const userId = event.queryStringParameters?.userId;
    const date = event.queryStringParameters?.date || new Date().toISOString().split("T")[0];
    const view = event.queryStringParameters?.view || "self";

    if (!userId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "userId is required" }),
      };
    }

    const db = await connectDB();
    const users = db.collection("users");
    const attendance = db.collection("attendance");

    const requester = await users.findOne({ email: userId }, { projection: { role: 1 } });
    const isAdmin = requester?.role === "admin";

    if (isAdmin && view === "admin") {
      const records = (await attendance.find({ date }).sort({ checkInAt: 1 }).toArray()) as AttendanceRecord[];

      const userIds = Array.from(new Set(records.map((r) => r.userId)));
      const studentDocs = await users
        .find({ email: { $in: userIds } }, { projection: { email: 1, name: 1 } })
        .toArray();
      const studentMap = new Map(studentDocs.map((u: any) => [u.email, u.name || u.email]));

      const normalized = records.map((record: AttendanceRecord) =>
        normalizeRecord(record, studentMap.get(record.userId) || record.userId)
      );

      return {
        statusCode: 200,
        body: JSON.stringify({ date, records: normalized }),
      };
    }

    const record = (await attendance.findOne({ userId, date })) as AttendanceRecord | null;

    if (!record) {
      return {
        statusCode: 200,
        body: JSON.stringify({ date, record: null }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        date,
        record: normalizeRecord(record),
      }),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err?.message || "Failed to fetch attendance" }),
    };
  }
};
