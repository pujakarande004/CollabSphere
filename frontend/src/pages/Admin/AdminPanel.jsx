import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { Users, CreditCard, Activity, ShieldCheck, TrendingUp } from "lucide-react";

export default function AdminPanel() {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");
  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "pujakarande004@gmail.com";

  // Security Check: Redirect non-admins immediately
  useEffect(() => {
    if (email !== ADMIN_EMAIL) {
      navigate("/collaborate");
    }
  }, [email, navigate]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest mb-2">
              <ShieldCheck size={16} /> Admin Command Center
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Platform Overview</h1>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">System Status</p>
            <div className="flex items-center gap-2 text-green-500 font-bold">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> All Systems Operational
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatCard title="Total Students" value="1,284" icon={<Users />} color="bg-blue-500" />
          <StatCard title="Active Mentors" value="42" icon={<Activity />} color="bg-indigo-500" />
          <StatCard title="Monthly Revenue" value="$12,450" icon={<CreditCard />} color="bg-emerald-500" />
          <StatCard title="Growth Rate" value="+14.2%" icon={<TrendingUp />} color="bg-amber-500" />
        </div>

        {/* Tables Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* User Activity Table */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest">Recent Signups</h3>
              <button className="text-indigo-600 text-xs font-bold hover:underline">View All Users</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Plan</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <UserRow name="Aarav Sharma" email="aarav@uni.edu" role="Student" plan="Free" status="Active" />
                  <UserRow name="Sarah Miller" email="sarah@mentor.com" role="Mentor" plan="Pro Monthly" status="Paid" />
                  <UserRow name="John Doe" email="john@gmail.com" role="Student" plan="Free" status="Inactive" />
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Usage Summary */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest mb-6">AI Resource Logs</h3>
            <div className="space-y-6">
              <ProgressItem label="Prompt Credits Used" value="78%" color="bg-indigo-600" />
              <ProgressItem label="API Latency (Avg)" value="240ms" color="bg-emerald-500" hideBar />
              <ProgressItem label="Token Efficiency" value="92%" color="bg-amber-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub-components
function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition">
      <div className={`${color} w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-inner`}>
        {icon}
      </div>
      <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
    </div>
  );
}

function UserRow({ name, email, role, plan, status }) {
  return (
    <tr className="hover:bg-slate-50 transition">
      <td className="px-6 py-4">
        <div className="font-bold text-slate-900 text-sm">{name}</div>
        <div className="text-slate-400 text-xs">{email}</div>
      </td>
      <td className="px-6 py-4 text-xs font-bold text-slate-600">{role}</td>
      <td className="px-6 py-4"><span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-black text-slate-500">{plan}</span></td>
      <td className="px-6 py-4">
        <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase ${status === 'Paid' || status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
          {status}
        </span>
      </td>
    </tr>
  );
}

function ProgressItem({ label, value, color, hideBar = false }) {
  return (
    <div>
      <div className="flex justify-between items-end mb-2">
        <p className="text-xs font-bold text-slate-500">{label}</p>
        <span className="text-sm font-black text-slate-900">{value}</span>
      </div>
      {!hideBar && (
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full ${color}`} style={{ width: value }}></div>
        </div>
      )}
    </div>
  );
}