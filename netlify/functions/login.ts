import { connectDB } from "../db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;

export const handler = async (event: any) => {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ message: "Method not allowed" }),
      };
    }

    const { email, password } = JSON.parse(event.body);

    const db = await connectDB();
    const users = db.collection("users");

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await users.findOne(
      { email: normalizedEmail },
      { projection: { _id: 1, name: 1, email: 1, role: 1, password: 1 } }
    );

    if (!user) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Invalid credentials" }),
      };
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Invalid credentials" }),
      };
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        token,
        user: {
          name: user.name,
          email: user.email,
          role: user.role,
        },
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Login error" }),
    };
  }
};
