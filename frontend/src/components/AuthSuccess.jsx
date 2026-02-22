import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthSuccess({
  name,
  subtitle = "Your collaboration journey starts now.",
}) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/collaborate");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome to CollabSphere 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          {name && <span className="font-semibold">{name}, </span>}
          {subtitle}
        </p>
        <p className="text-sm text-gray-400">
          Redirecting you to collaboration space...
        </p>
      </div>
    </div>
  );
}
