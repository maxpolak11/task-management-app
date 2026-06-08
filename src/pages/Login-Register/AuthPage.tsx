import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { queryClient } from "../../lib/queryClient";
import { supabase } from "../../lib/supabase";
import { bootstrapUser } from "../../services/bootstrapUser";

type AuthMode = "login" | "register";

interface AuthPageProps {
  mode: AuthMode;
}

export default function AuthPage({ mode }: AuthPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const isLogin = mode === "login";

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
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

  const handleRegister = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // password check
    if (password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }

    // name check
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
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) console.log("no session");

      if (data.user) {
        // save user to db
        const { data: profile, error } = await supabase
          .from("profiles")
          .insert([
            {
              id: data.user.id,
              display_name: name,
              email,
            },
          ])
          .select()
          .single();

        if (error) {
          console.error(error, profile);
        }

        // boostrap user (workspace, project, membership)
        await bootstrapUser(data.user.id);

        if (error)
          console.log(error.message + ", " + data.user.id + ", " + name);

        await queryClient.refetchQueries({
          queryKey: ["profiles"],
        });

        await queryClient.refetchQueries({
          queryKey: ["workspaces"],
        });

        await queryClient.refetchQueries({
          queryKey: ["projects"],
        });

        navigate("/");
        setLoading(false);
      }
    }
  };

  return (
    <div className="grow flex items-center justify-center p-6">
      <div className="w-full max-w-5xl border-0 shadow-2xl card rounded-3xl grid md:grid-cols-2 overflow-hidden">
        {/* LEFT - FORM */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">
            {isLogin ? (
              <>
                Welcome back to <span className="text-primary">Fluxio</span>!
              </>
            ) : (
              <>
                Create <span className="primary-text">Fluxio</span> account
              </>
            )}
          </h2>
          <p className="mb-6">
            {isLogin ? "Sign in to continue" : "Join us and manage your tasks"}
          </p>

          <form
            onSubmit={isLogin ? handleLogin : handleRegister}
            className="space-y-4"
          >
            {!isLogin && (
              <input
                minLength={6}
                maxLength={16}
                required
                name="name"
                autoComplete="name"
                type="name"
                placeholder="Display Name"
                className="input"
                onChange={(e) => setName(e.target.value)}
              />
            )}
            <input
              minLength={6}
              maxLength={64}
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Email address"
              className="input"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              required
              minLength={6}
              maxLength={64}
              type="password"
              placeholder="Password"
              className="input"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-linear-to-r from-blue to-primary py-3 font-semibold text-white hover:opacity-90 transition disabled:opacity-50"
            >
              {isLogin ? "Sign in" : "Sign up"}
            </button>
          </form>
          {/* Footer sign in switch */}
          <p className="muted text-sm mt-6 text-center">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <NavLink
              to={isLogin ? "/register" : "/login"}
              className="ml-2 blue-text hover:underline"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </NavLink>
          </p>
        </div>

        {/* RIGHT - ILLUSTRATION */}
        <div className="hidden md:flex items-center justify-center bg-linear-to-br from-blue to-primary dark:from-blue/50 dark:to-primary/50">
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
