import React from "react";
import Navbar from "../components/Navbar";
import PricingCard from "../components/PricingCard";

const MENTOR_BASE = 50; // fixed monthly mentor price

export default function Pricing() {
  const plans = [
    {
      role: "Student",
      title: "Learning Plan",
      price: 19,
      features: [
        "Mentor Support",
        "Unlimited AI Support",
        "Portfolio Builder",
      ],
      badge: "Best Value",
    },
    {
      role: "Mentor",
      title: "Monthly",
      price: MENTOR_BASE,
      discount: 0,
      features: [
        "Verified Profile",
        "Direct Inquiries",
        "Mentor Dashboard",
      ],
    },
    {
      role: "Mentor",
      title: "6 Months",
      price: Math.floor(MENTOR_BASE * 6 * 0.85), // 15% discount
      discount: 15,
      features: [
        "Priority Support",
        "Featured Listing",
        "Verified Profile",
      ],
    },
    {
      role: "Mentor",
      title: "Yearly",
      price: Math.floor(MENTOR_BASE * 12 * 0.8), // 20% discount
      discount: 20,
      badge: "Max Savings",
      features: [
        "All Features Included",
        "2 Months Free",
        "VIP Mentor Badge",
      ],
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
          Choose Your Growth Path
        </h2>
        <p className="text-slate-600 mb-16 text-lg">
          Simple, transparent pricing for students and mentors.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </div>
  );
}
