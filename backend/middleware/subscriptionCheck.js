import Subscription from "../models/Subscription.js";

export const checkMentorAccess = async (req, res, next) => {
  // Admin bypass
  if (req.user.email === process.env.ADMIN_EMAIL) return next();

  if (req.user.role === "mentor") {
    const sub = await Subscription.findOne({ userId: req.user._id, status: "paid" });
    if (!sub || new Date() > sub.expiryDate) {
      return res.status(403).json({ error: "Access denied. Please complete or renew your payment." });
    }
  }
  next();
};