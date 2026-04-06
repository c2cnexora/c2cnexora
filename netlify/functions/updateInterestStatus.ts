import { ObjectId } from "mongodb";
import { connectDB } from "../db";

const allowedStatuses = new Set(["pending", "accepted", "rejected", "joined"]);

export const handler = async (event: any) => {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ message: "Method not allowed" }),
      };
    }

    const { adminUserId, interestId, status } = JSON.parse(event.body || "{}");

    if (!adminUserId || !interestId || !status) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "adminUserId, interestId, and status are required" }),
      };
    }

    const normalizedStatus = String(status).toLowerCase();
    if (!allowedStatuses.has(normalizedStatus)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Invalid status" }),
      };
    }

    const db = await connectDB();
    const users = db.collection("users");
    const interests = db.collection("interestApplications");

    const admin = await users.findOne({ email: String(adminUserId).toLowerCase() });
    if (!admin || admin.role !== "admin") {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: "Only admins can update application status." }),
      };
    }

    const interest = await interests.findOne({ _id: new ObjectId(String(interestId)) });
    if (!interest) {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: "Interest application not found." }),
      };
    }

    await interests.updateOne(
      { _id: interest._id },
      {
        $set: {
          status: normalizedStatus,
          reviewedBy: String(adminUserId).toLowerCase(),
          reviewedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: `Candidate moved to ${normalizedStatus}.`,
        status: normalizedStatus,
      }),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err?.message || "Failed to update status" }),
    };
  }
};
