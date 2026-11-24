import mongoose from "mongoose";
import "dotenv/config";

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connect successfully");
  } catch (err) {
    console.log("MongoDB connection failed ", err.message);
    throw err;
  }
}
