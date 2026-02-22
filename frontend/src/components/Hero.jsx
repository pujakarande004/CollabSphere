export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-50/50 via-white to-white -z-10" />
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-6 border border-indigo-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            V1.0 IS NOW LIVE
          </div>
          <h1 className="text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            Build your portfolio with <span className="text-indigo-600">Elite Mentors.</span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 leading-relaxed">
            CollabSphere is where ambitious students bridge the gap between learning and industry. Join real projects, commit code, and get endorsed by top-tier professionals.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="/signup" className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all">
              Join as Student
            </a>
            <a href="/signup" className="px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-all">
              Join as Mentor
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4 text-sm text-slate-400">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
              ))}
            </div>
            <p>Trusted by 2,000+ students from top universities</p>
          </div>
        </div>
        <div className="relative">
          <div className="bg-gradient-to-tr from-indigo-100 to-white p-4 rounded-3xl border border-indigo-50 shadow-2xl">
            <div className="bg-slate-900 rounded-2xl aspect-video flex items-center justify-center overflow-hidden shadow-inner">
               <div className="text-indigo-400 font-mono text-sm">
                 <p className="">{`> const team = new Collaboration();`}</p>
                 <p className="ml-4">{`team.build({ student: "You", mentor: "Senior Engineer" });`}</p>
                 <p className="ml-4 text-green-400">{`// Result: 10M+ Impact Project`}</p>
               </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block animate-bounce-slow">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Success Rate</p>
            <p className="text-3xl font-black text-slate-900">94.2%</p>
          </div>
        </div>
      </div>
    </section>
  );
}

