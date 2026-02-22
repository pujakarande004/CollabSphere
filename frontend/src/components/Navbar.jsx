import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const email = localStorage.getItem("email");
  const token = localStorage.getItem("token");
  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "pujakarande004@gmail.com";
  const navigate = useNavigate();

  const isAdmin = email === ADMIN_EMAIL;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:rotate-12 transition">C</div>
        <span className="text-xl font-black text-slate-900 tracking-tighter">Collab<span className="text-indigo-600">Sphere</span></span>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-8 text-sm font-bold text-slate-600">
        <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
        <Link to="/pricing" className="hover:text-indigo-600 transition">Pricing</Link>
        
        {token && (
          <Link to="/collaborate" className="hover:text-indigo-600 transition">Collaborate</Link>
        )}

        {/* 👑 Admin Only Link */}
        {isAdmin && (
          <Link
            to="/admin"
            className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100 hover:bg-indigo-100 transition"
          >
            <span className="text-xs">🛡️</span> Admin Panel
          </Link>
        )}
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center gap-4">
        {!token ? (
          <>
            <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition">Login</Link>
            <Link to="/signup" className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition">Sign Up</Link>
          </>
        ) : (
          <button
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
            className="text-sm font-bold text-red-500 hover:text-red-600 transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}