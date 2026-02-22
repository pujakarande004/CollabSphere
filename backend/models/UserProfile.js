import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bio: { type: String, default: "" },
  skills: [{ type: String }],
  collegeOrCompany: { type: String, default: "" },
  githubUrl: { type: String, default: "" },
  linkedinUrl: { type: String, default: "" },
  profileImage: { type: String, default: "https://via.placeholder.com/150" }
}, { timestamps: true });

export default mongoose.model("UserProfile", profileSchema);