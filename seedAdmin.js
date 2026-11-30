import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";

const adminPassword = process.env.ADMIN_PASSWORD;

console.log(adminPassword);
