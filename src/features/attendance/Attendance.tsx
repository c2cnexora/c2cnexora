import { useEffect, useMemo, useState } from "react";
import {
  checkIn,
  checkOut,
  getTodayAttendance,
  reviewAttendance,
  ClientMetaPayload,
} from "../../services/attendanceService";
import { getStoredUser } from "../../utils/auth";

type AttendanceRecord = {
  _id?: string;
  userId: string;
  studentName?: string;
  date: string;
  checkIn?: string;
  checkOut?: string | null;
  checkInAt?: string;
  checkOutAt?: string | null;
  durationMinutes?: number;
  attendanceStatus?: string;
  isLate?: boolean;
  anomalyScore?: number;
  anomalyFlags?: string[];
  review?: {
    reviewed: boolean;
    reviewedAt?: string | null;
    reviewedBy?: string | null;
    reviewNote?: string | null;
  };
};

function formatDuration(minutes: number) {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hrs}h ${mins}m`;
}

function computeLiveDuration(record: AttendanceRecord | null) {
  if (!record?.checkInAt) return 0;
  const start = new Date(record.checkInAt).getTime();
  const end = record.checkOutAt ? new Date(record.checkOutAt).getTime() : Date.now();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
  return Math.floor((end - start) / 60000);
}

export default function Attendance() {
  const user = getStoredUser();
  const isAdmin = user.role === "admin";

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [record, setRecord] = useState<AttendanceRecord | null>(null);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [tick, setTick] = useState(0);
  const [includeLocation, setIncludeLocation] = useState(true);
  const [reviewLoadingId, setReviewLoadingId] = useState("");

  const isToday = selectedDate === new Date().toISOString().split("T")[0];

  useEffect(() => {
    fetchAttendance();
  }, [selectedDate, isAdmin, user.email]);

  useEffect(() => {
    if (!record?.checkInAt || record.checkOutAt) return;
    const timer = setInterval(() => setTick((v) => v + 1), 60000);
    return () => clearInterval(timer);
  }, [record?.checkInAt, record?.checkOutAt]);

  const fetchAttendance = async () => {
    if (!user.email) return;

    setLoading(true);
    setError("");

    try {
      const res = await getTodayAttendance({
        userId: user.email,
        date: selectedDate,
        view: isAdmin ? "admin" : "self",
      });

      if (isAdmin) {
        setRecords(res.data.records || []);
      } else {
        setRecord(res.data.record || null);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch attendance.");
    } finally {
      setLoading(false);
    }
  };

  const getDeviceHash = async () => {
    const source = [
      navigator.userAgent || "",
      navigator.language || "",
      Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      String(screen.width || 0),
      String(screen.height || 0),
      String(navigator.hardwareConcurrency || 0),
    ].join("|");

    if (window.crypto?.subtle) {
      const hashBuffer = await window.crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(source)
      );
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
        .slice(0, 24);
    }

    return btoa(source).slice(0, 24);
  };

  const getClientMeta = async (): Promise<ClientMetaPayload> => {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const deviceHash = await getDeviceHash();
    const deviceLabel = `${navigator.platform || "unknown"} | ${navigator.userAgent
      .split(" ")
      .slice(0, 3)
      .join(" ")}`;

    if (!includeLocation || !navigator.geolocation) {
      return {
        timezone,
        deviceHash,
        deviceLabel,
        location: null,
        locationError: includeLocation ? "geolocation-unavailable" : "location-disabled",
      };
    }

    const location = await new Promise<{
      location: ClientMetaPayload["location"];
      locationError?: string;
    }>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            location: {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              accuracy: pos.coords.accuracy,
              capturedAt: new Date().toISOString(),
            },
          }),
        (err) =>
          resolve({
            location: null,
            locationError: err?.message || "location-permission-denied",
          }),
        {
          enableHighAccuracy: false,
          timeout: 5000,
          maximumAge: 120000,
        }
      );
    });

    return {
      timezone,
      deviceHash,
      deviceLabel,
      location: location.location || null,
      locationError: location.locationError,
    };
  };

  const handleCheckIn = async () => {
    setActionLoading(true);
    setError("");
    try {
      const clientMeta = await getClientMeta();
      await checkIn({ userId: user.email || "", clientMeta });
      await fetchAttendance();
    } catch (err: any) {
      setError(err.response?.data?.message || "Check-in failed.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    setError("");
    try {
      const clientMeta = await getClientMeta();
      await checkOut({ userId: user.email || "", clientMeta });
      await fetchAttendance();
    } catch (err: any) {
      setError(err.response?.data?.message || "Check-out failed.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleReview = async (attendanceId: string, reviewed: boolean) => {
    if (!user.email) return;

    setReviewLoadingId(attendanceId);
    try {
      await reviewAttendance({
        adminUserId: user.email,
        attendanceId,
        reviewed,
      });
      await fetchAttendance();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update review.");
    } finally {
      setReviewLoadingId("");
    }
  };

  const durationMinutes = useMemo(() => computeLiveDuration(record), [record, tick]);
  const anomalyTooltip =
    "Risk indicator based on attendance signals (IP, timezone, device hash, session duration, optional location). Lower is better.";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Attendance Desk</p>
          <h2 className="font-serif text-3xl text-black">
            {isAdmin ? "Team Attendance Monitor" : "My Workday Attendance"}
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-black/15 bg-white px-3 py-2">
          <label htmlFor="attendance-date" className="text-xs font-semibold uppercase tracking-[0.15em] text-black/70">
            Date
          </label>
          <input
            id="attendance-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-black/20 bg-white px-2 py-1 text-sm text-black"
          />
        </div>
      </div>

      {error ? <div className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}

      {!isAdmin ? (
        <div className="space-y-4">
          <label className="inline-flex items-center gap-2 text-sm text-black/70">
            <input
              type="checkbox"
              checked={includeLocation}
              onChange={(e) => setIncludeLocation(e.target.checked)}
              className="h-4 w-4"
            />
            Share location (optional)
            <span
              title="If denied/unavailable, attendance still works using other signals."
              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-black/30 text-[10px] font-bold text-black/60"
            >
              i
            </span>
          </label>

          <div className="flex flex-wrap gap-3">
            {!record && isToday ? (
              <button
                onClick={handleCheckIn}
                disabled={actionLoading || loading}
                className="border border-black bg-black px-5 py-2 text-sm font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
              >
                {actionLoading ? "Processing..." : "Check In"}
              </button>
            ) : null}

            {record && !record.checkOutAt && isToday ? (
              <button
                onClick={handleCheckOut}
                disabled={actionLoading || loading}
                className="border border-black bg-black px-5 py-2 text-sm font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-60"
              >
                {actionLoading ? "Processing..." : "Check Out"}
              </button>
            ) : null}

            {!isToday ? (
              <p className="self-center text-sm text-black/70">Check in/out actions are available only for today.</p>
            ) : null}
          </div>

          {loading ? (
            <div className="border border-black/20 bg-white p-5 text-sm text-black/70">Loading attendance...</div>
          ) : record ? (
            <article className="grid gap-4 border border-black/20 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/60">Status</p>
                <p className="mt-1 text-base font-semibold text-black">{record.attendanceStatus || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/60">Check In</p>
                <p className="mt-1 text-base font-semibold text-black">{record.checkIn || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/60">Check Out</p>
                <p className="mt-1 text-base font-semibold text-black">{record.checkOut || "Pending"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/60">Duration</p>
                <p className="mt-1 text-base font-semibold text-black">{formatDuration(durationMinutes)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/60">
                  Anomaly Score
                  <span
                    title={anomalyTooltip}
                    className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-black/30 text-[10px] font-bold text-black/60"
                  >
                    i
                  </span>
                </p>
                <p className="mt-1 text-base font-semibold text-black">{record.anomalyScore || 0}/100</p>
              </div>
              <div className="sm:col-span-2 lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-black/60">
                  Flags
                  <span
                    title="Reasons that contributed to anomaly score."
                    className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-black/30 text-[10px] font-bold text-black/60"
                  >
                    i
                  </span>
                </p>
                <p className="mt-1 text-sm text-black/80">
                  {record.anomalyFlags?.length ? record.anomalyFlags.join(", ") : "No anomaly flags"}
                </p>
              </div>
            </article>
          ) : (
            <div className="border border-black/20 bg-white p-5 text-sm text-black/70">No attendance record for this date.</div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {loading ? (
            <div className="border border-black/20 bg-white p-5 text-sm text-black/70">Loading attendance records...</div>
          ) : records.length ? (
            <div className="overflow-hidden rounded-xl border border-black/20 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-[#f3e8d6] text-xs uppercase tracking-[0.12em] text-black/70">
                    <tr>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Check In</th>
                      <th className="px-4 py-3">Check Out</th>
                      <th className="px-4 py-3">Duration</th>
                      <th className="px-4 py-3">
                        <span className="inline-flex items-center gap-1">
                          Anomaly
                          <span
                            title={anomalyTooltip}
                            className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-black/30 text-[10px] font-bold text-black/60"
                          >
                            i
                          </span>
                        </span>
                      </th>
                      <th className="px-4 py-3">Review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((item) => (
                      <tr key={`${item.userId}-${item.date}`} className="border-t border-black/10">
                        <td className="px-4 py-3 font-medium text-black">{item.studentName || item.userId}</td>
                        <td className="px-4 py-3 text-black/80">{item.attendanceStatus || "-"}</td>
                        <td className="px-4 py-3 text-black/80">{item.checkIn || "-"}</td>
                        <td className="px-4 py-3 text-black/80">{item.checkOut || "Pending"}</td>
                        <td className="px-4 py-3 font-medium text-black">{formatDuration(item.durationMinutes || 0)}</td>
                        <td className="px-4 py-3 text-black/80">
                          <p className="font-semibold">{item.anomalyScore || 0}/100</p>
                          <p className="text-xs">{item.anomalyFlags?.length ? item.anomalyFlags.join(", ") : "None"}</p>
                        </td>
                        <td className="px-4 py-3 text-black/80">
                          <button
                            type="button"
                            disabled={!item._id || reviewLoadingId === item._id}
                            onClick={() => item._id && handleReview(item._id, !item.review?.reviewed)}
                            className="rounded-lg border border-black/20 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em]"
                          >
                            {reviewLoadingId === item._id
                              ? "Saving..."
                              : item.review?.reviewed
                              ? "Reviewed"
                              : "Mark Review"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="border border-black/20 bg-white p-5 text-sm text-black/70">No attendance records for this date.</div>
          )}
        </div>
      )}
    </div>
  );
}
