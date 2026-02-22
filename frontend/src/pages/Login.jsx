import { useState, useEffect } from "react";
import axios from "axios";
import AuthSuccess from "../components/AuthSuccess";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  // Admin email from environment variables
  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "pujakarande004@gmail.com";

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);

      // 1. Persist data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("email", res.data.email);

      setUserName(res.data.name || "User");
      setSuccess(true);

      // 2. Automated Redirection Logic after a short delay (for the success animation)
      setTimeout(() => {
        if (res.data.email === ADMIN_EMAIL) {
          navigate("/admin");
        } else {
          navigate("/collaborate");
        }
      }, 2000); 

    } catch (err) {
      setError(err.response?.data?.error || "Invalid credentials");
    }
  };

  if (success)
    return (
      <AuthSuccess
        name={userName}
        subtitle="Welcome back! Redirecting you to your dashboard..."
      />
    );

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 bg-indigo-600 p-20 flex-col justify-between text-white relative overflow-hidden">
        <div className="relative z-10">
          <Link to="/" className="text-3xl font-bold italic tracking-tighter">
            CollabSphere.
          </Link>
          <h2 className="text-5xl font-black mt-20 leading-tight">
            Re-enter the space of <br /> innovation.
          </h2>
          <p className="mt-6 text-indigo-100 text-lg max-w-md">
            "The best way to predict the future is to create it."
          </p>
        </div>
        <div className="relative z-10 text-sm opacity-70">© 2026 CollabSphere Inc.</div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <h3 className="text-3xl font-black text-slate-900 mb-2">Welcome Back</h3>
          <p className="text-slate-500 mb-8 font-medium">Enter your details to access your account.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm font-bold rounded-xl text-center border border-red-100">
                {error}
              </div>
            )}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
              <input name="email" type="email" required onChange={handleChange} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="name@company.com" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Password</label>
              <input name="password" type="password" required onChange={handleChange} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
              Sign In
            </button>
          </form>
          <p className="mt-8 text-center text-slate-500 text-sm">
            Don't have an account? <Link to="/signup" className="text-indigo-600 font-bold hover:underline">Sign up for free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}