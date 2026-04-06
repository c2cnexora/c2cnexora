import { connectDB } from "../db";

export const handler = async (event: any) => {
  const userId = event.queryStringParameters.userId;

  const db = await connectDB();
  const tasks = await db
    .collection("tasks")
    .find({ assignedTo: userId })
    .toArray();

  return {
    statusCode: 200,
    body: JSON.stringify(tasks),
  };
};