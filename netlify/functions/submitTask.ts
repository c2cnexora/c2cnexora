import { connectDB } from "../db";

export const handler = async (event: any) => {
  const { taskId, userId, link } = JSON.parse(event.body);

  const db = await connectDB();
  const submissions = db.collection("submissions");

  await submissions.insertOne({
    taskId,
    userId,
    link,
    status: "submitted",
    submittedAt: new Date(),
  });

  // Update task status
  await db.collection("tasks").updateOne(
    { _id: taskId },
    { $set: { status: "submitted" } }
  );

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Task submitted" }),
  };
};