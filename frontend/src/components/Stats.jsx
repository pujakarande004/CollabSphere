export default function Stats() {
  const stats = [
    { label: "Active Students", value: "12K+" },
    { label: "Expert Mentors", value: "450+" },
    { label: "Projects Completed", value: "1.2K+" },
    { label: "Hiring Partners", value: "85+" },
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-4xl font-black text-indigo-600 mb-2">{stat.value}</p>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}