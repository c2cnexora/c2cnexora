import { connectDB } from "../db";

export const handler = async () => {
  const db = await connectDB();
  const programs = await db.collection("programs").find().toArray();

  return {
    statusCode: 200,
    body: JSON.stringify(programs),
  };
};