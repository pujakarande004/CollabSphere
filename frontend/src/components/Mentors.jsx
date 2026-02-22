export default function Mentors() {
  const mentors = [
    { name: "Sarah Chen", role: "Senior Engineer", co: "Google", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" },
    { name: "Marcus Thorne", role: "Product Designer", co: "Linear", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
    { name: "Aisha Gupta", role: "AI Researcher", co: "OpenAI", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900">Learn from the Best</h2>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto text-lg">Our mentors come from companies you know and love, ready to help you build the next big thing.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {mentors.map((m, i) => (
            <div key={i} className="group p-6 rounded-3xl border border-slate-100 hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-100 transition-all cursor-pointer">
              <img src={m.img} className="w-20 h-20 rounded-2xl object-cover mb-6 group-hover:scale-105 transition-transform" alt={m.name} />
              <h3 className="text-xl font-bold text-slate-900">{m.name}</h3>
              <p className="text-slate-500 font-medium">{m.role} @ {m.co}</p>
              <div className="mt-4 flex gap-2">
                <span className="px-3 py-1 bg-slate-50 rounded-full text-xs font-bold text-slate-600 italic">React</span>
                <span className="px-3 py-1 bg-slate-50 rounded-full text-xs font-bold text-slate-600 italic">Architecture</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}