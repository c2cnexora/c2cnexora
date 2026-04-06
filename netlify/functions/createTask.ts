import { connectDB } from "../db";

export const handler = async (event: any) => {
  const { title, description, assignedTo, assignedBy, dueDate } = JSON.parse(event.body);

  const db = await connectDB();
  const tasks = db.collection("tasks");

  await tasks.insertOne({
    title,
    description,
    assignedBy,
    assignedTo,
    dueDate,
    status: "assigned",
    createdAt: new Date(),
  });

  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Task created" }),
  };
};