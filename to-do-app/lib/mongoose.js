import mongoose from "mongoose";

const MONGOURI = "mongodb://127.0.0.1:27017/test";

if (!MONGOURI) {
  throw new Error("Please define the MONGODB_URI environment variable");
}

// Create a global cache if it doesn't exist
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) {
    console.log("➡️ Using existing MongoDB connection");
    return cached.conn;
  }

  if (!cached.promise) {
    console.log("⏳ Creating new MongoDB connection...");
    cached.promise = mongoose
      .connect(MONGOURI, { bufferCommands: false })
      .then((mongoose) => {
        console.log("✅ MongoDB connected successfully!");
        return mongoose;
      })
      .catch((err) => {
        console.error("❌ MongoDB connection error:", err);
        cached.promise = null; // reset on error
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
