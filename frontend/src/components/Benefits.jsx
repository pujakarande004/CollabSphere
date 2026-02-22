export default function Benefits() {
  const benefits = [
    { title: "GitHub Authority", desc: "Every project commit contributes to a verified professional portfolio.", icon: "🚀" },
    { title: "LinkedIn Visibility", desc: "Get certificates and endorsements that recruiters actually trust.", icon: "💎" },
    { title: "Real-world Experience", desc: "Stop building 'to-do' apps. Work on production-grade SaaS tools.", icon: "🛠️" },
    { title: "Direct Referrals", desc: "Mentors refer top performers to their respective companies.", icon: "🤝" },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8 leading-tight">Why the world's best <br/> students choose us.</h2>
            <div className="grid gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
                  <span className="text-3xl">{b.icon}</span>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{b.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-indigo-600 aspect-square rounded-[4rem] rotate-3 flex items-center justify-center shadow-2xl shadow-indigo-500/20">
             <div className="text-center -rotate-3">
               <p className="text-8xl font-black mb-2 italic">10X</p>
               <p className="text-xl font-bold text-indigo-100 italic">Faster Career Growth</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}