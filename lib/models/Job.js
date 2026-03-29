import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  jobId: { type: String, unique: true },
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true,
  },

  title: String,
  category: String,
  type: String,
  location: String,
  salary: String,
  applyLink: String,
  description: String,
  requirements: String,
  note: String,
  deadline: String,

  company_name: String,
  company_website: String,
  tag_line: String,

  your_name: String,
  your_email: String,

  // createdAt: {
  //   type: Date,
  //   default: Date.now,
  // }
},{ timestamps: true });

export default mongoose.models.Job ||
  mongoose.model("Job", JobSchema);
