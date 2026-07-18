import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass w-full max-w-sm rounded-4xl p-8 shadow-soft">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-gradient-to-br from-lilac via-blush to-skyblue" />
          <h1 className="text-xl font-bold text-ink">Create your account</h1>
          <p className="mt-1 text-xs text-ink/40">Start tracking tasks, plans &amp; learning</p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <input
            required
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-white/70 px-4 py-2.5 text-sm placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-lilac/50"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-white/70 px-4 py-2.5 text-sm placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-lilac/50"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl bg-white/70 px-4 py-2.5 text-sm placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-lilac/50"
          />
          {error && <p className="text-xs text-coral">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-br from-lilac to-skyblue py-2.5 text-sm font-semibold text-white shadow-card disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-ink/40">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-ink/70">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
