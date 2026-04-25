import { useState } from "react";
import { login, signup } from "./auth";

export default function Login({ onAuthSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isSigningUp) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      onAuthSuccess();
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-orange-200 p-6">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-3xl bg-white/90 p-8 shadow-xl backdrop-blur"
        >
          <h1 className="mb-2 text-3xl font-bold text-orange-900">
            INS - Indian Nyaya Sakhi
          </h1>
          <p className="mb-6 text-sm text-orange-700">
            {isSigningUp
              ? "Create your account to begin."
              : "Sign in with your email and password."}
          </p>

          <label className="mb-2 block text-sm font-medium text-orange-900">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="mb-4 w-full rounded-2xl border border-orange-200 bg-white p-3 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
          />

          <label className="mb-2 block text-sm font-medium text-orange-900">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            minLength={6}
            required
            className="mb-4 w-full rounded-2xl border border-orange-200 bg-white p-3 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
          />

          {error ? (
            <p className="mb-4 rounded-xl bg-red-100 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Please wait..." : isSigningUp ? "Sign Up" : "Sign In"}
          </button>

          <button
            type="button"
            onClick={() => setIsSigningUp((prev) => !prev)}
            className="mt-4 w-full rounded-2xl border border-orange-300 px-4 py-3 font-medium text-orange-700 transition hover:bg-orange-50"
          >
            {isSigningUp
              ? "Already have an account? Sign In"
              : "New here? Create an account"}
          </button>
        </form>
      </div>
    </div>
  );
}