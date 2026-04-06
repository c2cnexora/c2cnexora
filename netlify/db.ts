import { Db, MongoClient } from "mongodb";

const uri = process.env.MONGO_URI as string;
const dbName = process.env.MONGO_DB_NAME || "c2c-nexora";
const maxPoolSize = Number(process.env.MONGO_MAX_POOL_SIZE || 8);
const minPoolSize = Number(process.env.MONGO_MIN_POOL_SIZE || 0);

type MongoGlobalCache = {
  client: MongoClient | null;
  connectPromise: Promise<MongoClient> | null;
  indexesReady: boolean;
};

declare global {
  // eslint-disable-next-line no-var
  var __mongoCache__: MongoGlobalCache | undefined;
}

const cache: MongoGlobalCache =
  globalThis.__mongoCache__ ||
  (globalThis.__mongoCache__ = {
    client: null,
    connectPromise: null,
    indexesReady: false,
  });

async function ensureIndexes(db: Db) {
  if (cache.indexesReady) return;

  try {
    await Promise.all([
      db.collection("users").createIndex({ email: 1 }, { name: "idx_users_email" }),
      db.collection("attendance").createIndex({ userId: 1, date: 1 }, { name: "idx_attendance_user_date" }),
      db.collection("attendance").createIndex({ date: 1, checkInAt: 1 }, { name: "idx_attendance_date_checkin" }),
      db.collection("interestApplications").createIndex({ email: 1 }, { name: "idx_interest_email" }),
      db.collection("interestApplications").createIndex({ status: 1, createdAt: -1 }, { name: "idx_interest_status_created" }),
    ]);
    cache.indexesReady = true;
  } catch (err: any) {
    // Index creation should not block runtime traffic.
    console.log("⚠️ Index ensure warning:", err?.message || err);
  }
}

export async function connectDB() {
  if (!uri) {
    throw new Error("MONGO_URI is missing. Check your .env or Netlify environment variables.");
  }

  if (!cache.client) {
    cache.client = new MongoClient(uri, {
      appName: "c2c-nexora",
      tls: true,
      family: 4,
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 20000,
      // Keep this modest for serverless so parallel instances don't exhaust DB caps.
      maxPoolSize,
      minPoolSize,
      maxIdleTimeMS: 15000,
      retryReads: true,
      retryWrites: true,
    });
  }

  if (!cache.connectPromise) {
    cache.connectPromise = cache.client.connect();
  }

  try {
    await cache.connectPromise;
  } catch (err: any) {
    // Reset promise so next invocation can retry a fresh connect.
    cache.connectPromise = null;
    console.log("❌ DB connection error:", err?.message || err);
    throw err;
  }

  const db = cache.client.db(dbName);
  await ensureIndexes(db);
  return db;
}
