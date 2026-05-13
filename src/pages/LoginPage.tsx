import { useState } from "react";
import { supabase } from "../lib/supabase";
import { NavLink, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleAuth = async () => {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) alert(error.message);
    else {
      navigate("/");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-hidden">
        {/* LEFT - FORM */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome back to <span className="text-primary">Fluxio</span>!
          </h2>
          <p className="text-slate-400 mb-6">Sign in to continue</p>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-xl bg-slate-800 p-3 text-white outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-xl bg-slate-800 p-3 text-white outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              onClick={handleAuth}
              disabled={loading}
              className="w-full rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white hover:opacity-90 transition disabled:opacity-50"
            >
              Sign In
            </button>
          </div>
          <p className="text-slate-400 text-sm mt-6 text-center">
            Don't have an account?
            <NavLink
              to="/register"
              className="ml-2 text-indigo-400 hover:underline"
            >
              Sign up
            </NavLink>
          </p>
        </div>

        {/* RIGHT - ILLUSTRATION */}
        <div className="hidden md:flex items-center justify-center bg-linear-to-br from-indigo-600/20 to-purple-600/20">
          <div className="text-center text-white p-6">
            <div className="text-6xl mb-4">🧠</div>
            <h3 className="text-xl font-semibold mb-2">Task Management</h3>
            <p className="text-slate-300 text-sm">
              Organize your work and boost productivity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
