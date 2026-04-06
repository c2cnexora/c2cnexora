import { api } from "./api";

export type LocationPayload = {
  lat: number;
  lng: number;
  accuracy?: number | null;
  capturedAt?: string;
};

export type ClientMetaPayload = {
  timezone?: string;
  deviceHash?: string;
  deviceLabel?: string;
  location?: LocationPayload | null;
  locationError?: string;
};

export const checkIn = (data: { userId: string; clientMeta?: ClientMetaPayload }) => api.post("/checkIn", data);

export const checkOut = (data: { userId: string; clientMeta?: ClientMetaPayload }) => api.post("/checkOut", data);

export const getTodayAttendance = (params: { userId: string; date?: string; view?: "self" | "admin" }) => {
  const query = new URLSearchParams();
  query.set("userId", params.userId);
  if (params.date) query.set("date", params.date);
  if (params.view) query.set("view", params.view);

  return api.get(`/getTodayAttendance?${query.toString()}`);
};

export const reviewAttendance = (data: {
  adminUserId: string;
  attendanceId: string;
  reviewed: boolean;
  reviewNote?: string;
}) => api.post("/reviewAttendance", data);
