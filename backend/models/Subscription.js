import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  planType: { type: String, enum: ["Monthly", "3-Months", "6-Months", "Yearly", "Student-Base"], required: true },
  status: { type: String, enum: ["paid", "pending", "expired"], default: "pending" },
  amountPaid: { type: Number, required: true },
  startDate: { type: Date, default: Date.now },
  expiryDate: { type: Date, required: true },
}, { timestamps: true });

export default mongoose.model("Subscription", subscriptionSchema);