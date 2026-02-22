import React from "react";

export default function PricingCard({
  role,
  title,
  price,
  features = [],
  discount,
  badge,
}) {
  return (
    <div className="relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition duration-300 p-8 flex flex-col">
      
      {/* Badge */}
      {badge && (
        <span className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {badge}
        </span>
      )}

      {/* Discount */}
      {discount > 0 && (
        <span className="absolute top-4 left-4 bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
          {discount}% OFF
        </span>
      )}

      {/* Role */}
      <p className="text-sm uppercase tracking-wide text-slate-500 font-semibold mb-2">
        {role}
      </p>

      {/* Title */}
      <h3 className="text-2xl font-bold text-slate-900 mb-4">
        {title}
      </h3>

      {/* Price */}
      <div className="mb-6">
        <span className="text-4xl font-extrabold text-slate-900">
          ${price}
        </span>
        <span className="text-slate-500 ml-1">/ plan</span>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, index) => (
          <li
            key={index}
            className="text-slate-600 flex items-center gap-2"
          >
            <span className="text-green-500 font-bold">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      {/* Button */}
      <button className="mt-auto w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition">
        Choose Plan
      </button>
    </div>
  );
}
