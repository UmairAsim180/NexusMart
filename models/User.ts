import mongoose, { Schema, model, models } from "mongoose";

// 1. Define the Blueprint (Schema)
const userSchema = new Schema({
  fullName: {
    type: String,
    required: [true, "Full name is required"],
  },
  email: {
    type: String,
    unique: true,
    required: [true, "Email is required"],
    lowercase: true, // Always store emails in lowercase
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    select: false, // Don't include password by default in searches
  },
  role: {
    type: String,
    enum: ["customer", "admin"],
    default: "customer",
  },
  isVerified: { type: Boolean, default: false },
  otp: String,
  otpExpires: Date,
}, { timestamps: true }); // Automatically adds createdAt and updatedAt fields

// 2. Create the Worker (Model)
// In Next.js, we check if the model already exists before creating a new one
const User = models.User || model("User", userSchema);

export default User;