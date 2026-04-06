import { connectDB } from "../db";

export const handler = async (event: any) => {
  try {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, body: JSON.stringify({ message: "Method not allowed" }) };
    }

    const payload = JSON.parse(event.body || "{}");

    const requiredFields = [
      "email",
      "fullName",
      "mobileNumber",
      "gender",
      "city",
      "course",
      "currentSemester",
      "yearOfPassing",
      "primaryLanguages",
      "programmingKnowledgeRating",
      "workedOnProject",
      "technologies",
      "dailySessionCommitment",
      "deadlineEnvironmentWillingness",
      "dailyHours",
      "primaryGoal",
      "sixMonthPlan",
      "declaration",
      "group",
      "collegeName",
    ];

    const missing = requiredFields.filter((field) => {
      if (field === "declaration") return payload[field] !== true;
      return !payload[field];
    });

    if (missing.length) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: `Missing required fields: ${missing.join(", ")}` }),
      };
    }

    const db = await connectDB();
    const interests = db.collection("interestApplications");

    const existing = await interests.findOne({ email: payload.email.toLowerCase() });
    if (existing) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "An application with this email already exists." }),
      };
    }

    await interests.insertOne({
      email: payload.email.toLowerCase(),
      fullName: payload.fullName,
      mobileNumber: payload.mobileNumber,
      gender: payload.gender,
      city: payload.city,
      course: payload.course,
      currentSemester: payload.currentSemester,
      yearOfPassing: payload.yearOfPassing,
      primaryLanguages: payload.primaryLanguages,
      programmingKnowledgeRating: payload.programmingKnowledgeRating,
      workedOnProject: payload.workedOnProject,
      projectDescription: payload.projectDescription || "",
      technologies: payload.technologies,
      dailySessionCommitment: payload.dailySessionCommitment,
      deadlineEnvironmentWillingness: payload.deadlineEnvironmentWillingness,
      dailyHours: payload.dailyHours,
      primaryGoal: payload.primaryGoal,
      sixMonthPlan: payload.sixMonthPlan,
      declaration: payload.declaration,
      group: payload.group,
      collegeName: payload.collegeName,
      status: "pending",
      source: "website",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Interest submitted successfully" }),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err?.message || "Failed to submit interest" }),
    };
  }
};
