import { api } from "./api";

export const getProgress = (userId: string) =>
  api.get(`/getProgress?userId=${userId}`);
export const getAdminAnalytics = () =>
  api.get("/adminAnalytics");