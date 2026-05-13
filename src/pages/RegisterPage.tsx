import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleAuth = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Dodatkowa walidacja logiczna
    if (password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }

    if (name.length < 6) {
      alert("Name must be at least 6 characters long!");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) alert(error.message);
    else {
      if (data.user) {
        // Dodaj wpis do Twojej nowej tabeli public.profiles
        console.log("register successful");
        const { error } = await supabase
          .from("profiles")
          .insert([{ id: data.user.id, display_name: name }]);

        if (error)
          console.log(error.message + ", " + data.user.id + ", " + name);
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) alert(error.message);
      else {
        navigate("/");
      }

      setLoading(false);
    }

    setLoading(false);
  };

  return (
    <div className="grow flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-5xl bg-dark-gray border border-gray rounded-3xl grid md:grid-cols-2 overflow-hidden">
        {/* LEFT - FORM */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">
            Create <span className="text-primary">Fluxio</span> account
          </h2>
          <p className="text-light-gray mb-6">Join us and manage your tasks</p>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              required
              name="name"
              autoComplete="name"
              type="name"
              placeholder="Display Name"
              className="w-full rounded-xl bg-slate-800 p-3 text-white outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setName(e.target.value)}
            />
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email address"
              className="w-full rounded-xl bg-slate-800 p-3 text-white outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              required
              type="password"
              placeholder="Password"
              className="w-full rounded-xl bg-slate-800 p-3 text-white outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              disabled={loading}
              type="submit"
              className="w-full rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white hover:opacity-90 transition disabled:opacity-50"
            >
              Sign Up
            </button>
          </form>
          <p className="text-slate-400 text-sm mt-6 text-center">
            Already have an account?
            <NavLink
              to="/login"
              className="ml-2 text-indigo-400 hover:underline"
            >
              Sign in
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
