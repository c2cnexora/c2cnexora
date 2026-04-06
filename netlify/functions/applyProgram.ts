import { connectDB } from "../db";

export const handler = async (event: any) => {
  const { userId, programId } = JSON.parse(event.body);

  const db = await connectDB();
  const applications = db.collection("applications");

  const existing = await applications.findOne({ userId, programId });

  if (existing) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Already applied" }),
    };
  }

  await applications.insertOne({
    userId,
    programId,
    status: "pending",
    appliedAt: new Date(),
  });

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Applied successfully" }),
  };
};