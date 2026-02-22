import User from "../models/ourUser.js";
import Subscription from "../models/Subscription.js";

export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const students = await User.countDocuments({ role: "student" });
    const mentors = await User.countDocuments({ role: "mentor" });
    
    const payments = await Subscription.find().populate("userId", "name email");
    
    const stats = {
      overview: { totalUsers, students, mentors },
      paymentHistory: payments,
      // Aggregations for charts
      revenue: payments.reduce((acc, curr) => acc + curr.amountPaid, 0)
    };
    
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admin data" });
  }
};