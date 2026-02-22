export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <h2 className="text-2xl font-black italic tracking-tighter mb-6">CollabSphere.</h2>
            <p className="text-slate-500 max-w-sm leading-relaxed font-medium">
              The professional collaboration platform for the next generation of builders. We connect elite mentors with visionary students.
            </p>
          </div>
          <div>
            <h4 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em] mb-6">Product</h4>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><a href="#" className="hover:text-indigo-600">Discover</a></li>
              <li><a href="#" className="hover:text-indigo-600">Mentors</a></li>
              <li><a href="#" className="hover:text-indigo-600">Enterprise</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em] mb-6">Company</h4>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-600">Privacy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em] mb-6">Connect</h4>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition cursor-pointer">𝕏</div>
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition cursor-pointer">in</div>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 flex justify-between items-center text-slate-400 text-sm font-medium">
          <p>© 2026 CollabSphere. All rights reserved.</p>
          <div className="flex gap-8">
             <a href="#">Terms of Service</a>
             <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}