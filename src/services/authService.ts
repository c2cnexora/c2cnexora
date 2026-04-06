import { api } from "./api";

export const loginUser = (data: any) => {
  return api.post("/login", data);
};

export const registerUser = (data: any) => {
  return api.post("/register", data);
};