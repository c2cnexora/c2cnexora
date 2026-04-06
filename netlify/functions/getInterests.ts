import { connectDB } from "../db";

export const handler = async (event: any) => {
  try {
    const adminUserId = event.queryStringParameters?.adminUserId;

    if (!adminUserId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "adminUserId is required" }),
      };
    }

    const db = await connectDB();
    const users = db.collection("users");
    const interests = db.collection("interestApplications");

    const admin = await users.findOne({ email: String(adminUserId).toLowerCase() });
    if (!admin || admin.role !== "admin") {
      return {
        statusCode: 403,
        body: JSON.stringify({ message: "Only admins can access interest applications." }),
      };
    }

    const status = event.queryStringParameters?.status;
    const query: any = {};
    if (status && status !== "all") {
      if (status === "pending") {
        query.status = { $in: ["pending", "new"] };
      } else {
        query.status = status;
      }
    }

    const rows = await interests.find(query).sort({ createdAt: -1 }).toArray();

    return {
      statusCode: 200,
      body: JSON.stringify(
        rows.map((row: any) => ({
          ...row,
          _id: String(row._id),
        }))
      ),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: err?.message || "Failed to fetch interests" }),
    };
  }
};
