import { api } from "./api";

export type InterestPayload = {
  email: string;
  fullName: string;
  mobileNumber: string;
  gender: string;
  city: string;
  course: string;
  currentSemester: string;
  yearOfPassing: string;
  primaryLanguages: string;
  programmingKnowledgeRating: string;
  workedOnProject: string;
  projectDescription: string;
  technologies: string;
  dailySessionCommitment: string;
  deadlineEnvironmentWillingness: string;
  dailyHours: string;
  primaryGoal: string;
  sixMonthPlan: string;
  declaration: boolean;
  group: string;
  collegeName: string;
};

export const submitInterest = (data: InterestPayload) => api.post("/submitInterest", data);

export const getInterests = (adminUserId: string, status = "all") =>
  api.get(`/getInterests?adminUserId=${encodeURIComponent(adminUserId)}&status=${encodeURIComponent(status)}`);

export const updateInterestStatus = (adminUserId: string, interestId: string, status: "pending" | "accepted" | "rejected" | "joined") =>
  api.post("/updateInterestStatus", { adminUserId, interestId, status });
