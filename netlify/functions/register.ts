import { connectDB } from "../db";
import bcrypt from "bcryptjs";

export const handler = async (event: any) => {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ message: "Method not allowed" }),
      };
    }

    // Industry-standard default: onboarding is approval-based.
    if (process.env.ALLOW_SELF_REGISTER !== "true") {
      return {
        statusCode: 403,
        body: JSON.stringify({
          message: "Self-registration is disabled. Apply for next batch and wait for official communication.",
        }),
      };
    }

    const { name, email, password } = JSON.parse(event.body || "{}");
    if (!name || !email || !password) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "name, email, and password are required" }),
      };
    }

    const db = await connectDB();
    const users = db.collection("users");

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await users.findOne({ email: normalizedEmail });
    if (existingUser) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "User already exists" }),
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await users.insertOne({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: "student",
      createdAt: new Date(),
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "User registered successfully" }),
    };
  } catch (error) {
    console.log("error=", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Error registering user" }),      
    };
  }
};
