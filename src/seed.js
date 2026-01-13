import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import { User } from "./models/User.js";

(async () => {
  try {
    await connectDB();
    const existing = await User.findOne({ email: "admin@example.com" });
    if (existing) {
      console.log("Admin already exists:", existing.email);
    } else {
      const admin = await User.create({
        name: "Admin",
        email: "admin@example.com",
        password: "secret123",
        role: "admin",
      });
      console.log("Admin created:", admin.email);
    }
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();
