import { api } from "./api";

export const createTask = (data: any) =>
  api.post("/createTask", data);

export const getTasks = (userId: string) =>
  api.get(`/getTasks?userId=${userId}`);

export const submitTask = (data: any) =>
  api.post("/submitTask", data);