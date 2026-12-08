import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { KeyRound, Lock, Mail, ShieldCheck, Sparkles, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get("mode") || "login";

  const [mode, setMode] = useState(initialMode); // 'login' | 'register' | 'forgot' | 'reset'
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    signIn,
    signUp,
    resetPassword,
    updatePassword,
    isAuthenticated,
    isSupabaseConfigured,
  } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const queryMode = searchParams.get("mode");
    if (queryMode) setMode(queryMode);
  }, [searchParams]);

  useEffect(() => {
    if (isAuthenticated && mode !== "reset") {
      navigate("/dashboard");
    }
  }, [isAuthenticated, mode, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (mode === "register" && password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (mode === "reset" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "login") {
        await signIn({ email, password });
        navigate("/dashboard");
      } else if (mode === "register") {
        await signUp({ email, password, fullName });
        setSuccess(
          "Registration successful! Please check your email inbox to confirm your account if email verification is enabled, then sign in."
        );
      } else if (mode === "forgot") {
        await resetPassword(email);
        setSuccess("Password recovery link sent! Please check your email inbox.");
      } else if (mode === "reset") {
        await updatePassword(password);
        setSuccess("Your password has been updated. Redirecting to your dashboard...");
        setTimeout(() => navigate("/dashboard"), 1500);
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please verify your details.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mindcare-container py-10 sm:py-14">
      <div className="mx-auto max-w-md">
        <div className="glass-card border-lavender-100 p-7 sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-600 to-calmblue-500 text-white shadow-sm">
              <Sparkles className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
              {mode === "login" && "Welcome Back to MINDCARE"}
              {mode === "register" && "Create Your Private Account"}
              {mode === "forgot" && "Reset Your Password"}
              {mode === "reset" && "Set a New Password"}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Your mood journal, saved helplines, and favourites are securely protected.
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              <strong>Configuration needed:</strong> Add <code>VITE_SUPABASE_URL</code> and{" "}
              <code>VITE_SUPABASE_ANON_KEY</code> in your frontend environment to enable live Supabase Authentication.
            </div>
          )}

          {mode !== "reset" && (
            <div className="mt-6 grid grid-cols-3 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                  setSuccess("");
                }}
                className={`rounded-lg py-2 ${
                  mode === "login" ? "bg-white text-lavender-700 shadow-sm" : "text-slate-600"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                  setSuccess("");
                }}
                className={`rounded-lg py-2 ${
                  mode === "register" ? "bg-white text-lavender-700 shadow-sm" : "text-slate-600"
                }`}
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("forgot");
                  setError("");
                  setSuccess("");
                }}
                className={`rounded-lg py-2 ${
                  mode === "forgot" ? "bg-white text-lavender-700 shadow-sm" : "text-slate-600"
                }`}
              >
                Recover
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                <div className="relative mt-1">
                  <User className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
                  />
                </div>
              </div>
            )}

            {mode !== "reset" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700">Email Address</label>
                <div className="relative mt-1">
                  <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
                  />
                </div>
              </div>
            )}

            {(mode === "login" || mode === "register" || mode === "reset") && (
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {mode === "reset" ? "New Password" : "Password"}
                </label>
                <div className="relative mt-1">
                  <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
                  />
                </div>
              </div>
            )}

            {mode === "reset" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Confirm New Password
                </label>
                <div className="relative mt-1">
                  <KeyRound className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-rose-50 px-3 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-xl bg-pastelgreen-50 px-3 py-2.5 text-xs font-medium text-pastelgreen-700">
                {success}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting
                ? "Please wait..."
                : mode === "login"
                ? "Sign In"
                : mode === "register"
                ? "Create Account"
                : mode === "forgot"
                ? "Send Recovery Email"
                : "Update Password"}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-[11px] text-slate-500">
            <ShieldCheck className="h-4 w-4 text-pastelgreen-700" />
            <span>Emergency helplines & awareness guides are always open without login.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
