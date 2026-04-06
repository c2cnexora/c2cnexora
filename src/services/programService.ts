import { api } from "./api";

export const getPrograms = () => api.get("/getPrograms");

export const createProgram = (data: any) =>
  api.post("/createProgram", data);

export const applyProgram = (data: any) =>
  api.post("/applyProgram", data);