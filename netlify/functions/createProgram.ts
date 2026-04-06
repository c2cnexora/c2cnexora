import { connectDB } from "../db";

export const handler = async (event: any) => {
  try {
    const { title, description, duration } = JSON.parse(event.body);

    const db = await connectDB();
    const programs = db.collection("programs");

    await programs.insertOne({
      title,
      description,
      duration,
      createdAt: new Date(),
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Program created" }),
    };
  } catch {
    return { statusCode: 500, body: "Error" };
  }
};