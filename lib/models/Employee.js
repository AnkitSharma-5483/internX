import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true },
    email: { type: String, unique: true },
    password: String,
    role: {
      type: String,
      enum: ["employee", "admin"],
      default: "employee",
    },

    // 🔥 Add these fields for Generate page
    department: String,
    company_details: String,
    contact: String,
    country: String,
    picture: String,
    about: String,
    skills: [String],
    education: String,
    experience: String,
  },
  { timestamps: true }
);

export default mongoose.models.Employee ||
  mongoose.model("Employee", EmployeeSchema, "employee_profiles");
