import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Plus, Users, Search, Rocket } from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Collaborate() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await axios.get("http://localhost:5000/api/projects");
      setProjects(res.data);
    };
    fetchProjects();
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Project Hub</h1>
            <p className="text-slate-500 mt-1">Explore and join the next big thing.</p>
          </div>
          <Link to="/create-project" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition flex items-center gap-2">
            <Plus size={20} /> Create Project
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.length > 0 ? projects.map((project) => (
            <div key={project._id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition group">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Rocket size={20} /></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{project.status}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">{project.title}</h3>
              <p className="text-slate-500 mt-2 text-sm line-clamp-2">{project.description}</p>
              <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
                <div className="flex gap-1">
                  {project.requiredSkills.slice(0, 2).map(s => (
                    <span key={s} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">{s}</span>
                  ))}
                </div>
                <Link to={`/projects/${project._id}`} className="text-indigo-600 font-bold text-sm">View →</Link>
              </div>
            </div>
          )) : (
            <div className="col-span-3 text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <Search className="mx-auto text-slate-300 mb-4" size={48} />
              <p className="text-slate-500 font-medium">No projects found. Be the first to start one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
