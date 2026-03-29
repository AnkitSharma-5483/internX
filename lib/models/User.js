import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    username: { type: String, unique: true },
    email: { type: String, unique: true },
    password: String,
    role: {
      type: String,
      enum: ["student"],
      default: "student",
    },

    // 🔥 Add these fields for Generate page
    course: String,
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

export default mongoose.models.User ||
  mongoose.model("User", UserSchema, "client_profiles");
