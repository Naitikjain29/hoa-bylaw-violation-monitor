
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Home,
  Shield,
  Users,
  Building2,
  AlertCircle,
} from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dashboardRoutes = {
    admin: "/admin/dashboard",
    inspector: "/inspector/dashboard",
    board_member: "/board/dashboard",
    homeowner: "/homeowner/dashboard",
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const loggedInUser = await login(
        form.email.trim().toLowerCase(),
        form.password
      );

      const destination =
        dashboardRoutes[loggedInUser?.role];

      if (!destination) {
        setError("Your account has an invalid role. Please contact the administrator.");
        return;
      }

      router.replace(destination);
    } catch (err) {
      const msg =
        err.response?.data?.errors?.[0]?.msg ||
        err.response?.data?.message ||
        "Invalid email or password. Please try again.";

      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full pl-11 pr-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition";

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950">

      {/* Background Image */}
      <div className="absolute inset-0">
        <div className="login-community-background absolute inset-0" />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/50" />
      </div>

      {/* Background Decoration */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-emerald-400/20 rounded-full blur-[120px]" />

      <div className="relative z-10 min-h-screen max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center px-5 sm:px-8 lg:px-16 py-10">

        {/* LEFT SECTION */}
        <section className="hidden lg:flex flex-col justify-center text-white login-fade-in">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 mb-16 w-fit">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <ShieldCheck className="w-10 h-10 text-emerald-400" />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                HOA Visual <span className="text-emerald-400">Monitor</span>
              </h1>

              <p className="text-xs tracking-[0.3em] text-blue-200 mt-1">
                SMART COMMUNITY MANAGEMENT
              </p>
            </div>
          </Link>

          {/* Hero Content */}
          <div className="max-w-xl">
            <p className="text-emerald-400 font-semibold tracking-widest uppercase text-sm mb-5">
              Welcome Back
            </p>

            <h2 className="text-5xl xl:text-6xl font-extrabold leading-tight">
              Manage Your
              <span className="block text-emerald-400">
                Community Smarter.
              </span>
            </h2>

            <p className="text-lg text-slate-200 mt-7 max-w-lg leading-8">
              Sign in to access your HOA dashboard, manage property
              information, monitor violations and stay updated with
              your community.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="mt-12 space-y-6">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
                <Shield className="text-emerald-400 w-7 h-7" />
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  Secure Access
                </h3>
                <p className="text-sm text-slate-300">
                  Role-based authentication and access
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
                <Building2 className="text-emerald-400 w-7 h-7" />
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  Property Management
                </h3>
                <p className="text-sm text-slate-300">
                  Keep your community organized
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
                <Users className="text-emerald-400 w-7 h-7" />
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  Connected Community
                </h3>
                <p className="text-sm text-slate-300">
                  One platform for everyone
                </p>
              </div>
            </div>

          </div>

          <div className="mt-16 border-t border-white/20 pt-6">
            <p className="text-sm text-slate-300">
              Smart monitoring. Better neighborhoods. Stronger communities.
            </p>
          </div>
        </section>

        {/* RIGHT SECTION - LOGIN FORM */}
        <section className="w-full max-w-lg mx-auto login-slide-up">

          {/* Mobile Logo */}
          <Link
            href="/"
            className="lg:hidden flex items-center justify-center gap-3 mb-7 text-white"
          >
            <ShieldCheck className="w-9 h-9 text-emerald-400" />

            <span className="text-xl font-bold">
              HOA Visual Monitor
            </span>
          </Link>

          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/30">

            {/* Header */}
            <div className="relative bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-center px-7 py-8 overflow-hidden">

              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/20 blur-3xl rounded-full" />

              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-10 h-10 text-emerald-400" />
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Welcome Back!
                </h2>

                <p className="text-blue-100 text-sm mt-2">
                  Sign in to continue to your HOA dashboard
                </p>
              </div>
            </div>

            {/* Form Body */}
            <div className="px-6 sm:px-8 py-8">

              <div className="mb-7">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Sign In to Your Account
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Enter your registered email and password.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-5">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <p>{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-bold text-slate-800">
                      Password
                    </label>
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      required
                      autoComplete="current-password"
                      value={form.password}
                      onChange={handleChange}
                      className={`${inputClass} pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {/* Role Information */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                  <div className="flex items-start gap-2">
                    <ShieldCheck size={18} className="text-blue-600 shrink-0 mt-0.5" />

                    <p className="text-xs text-blue-800 leading-5">
                      Your dashboard will open automatically
                      according to your assigned account role.
                    </p>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {loading ? (
                    "Signing In..."
                  ) : (
                    <>
                      Sign In
                      <ArrowRight size={19} />
                    </>
                  )}
                </button>

              </form>

              {/* Register Link */}
              <div className="flex items-center gap-4 my-7">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs font-medium text-slate-400">
                  NEW TO HOA?
                </span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <p className="text-center text-sm text-slate-600">
                Don't have an account?{" "}
                <Link
                  href="/register"
                  className="text-emerald-600 font-bold hover:text-emerald-700 hover:underline"
                >
                  Create Account
                </Link>
              </p>

            </div>
          </div>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 text-sm text-slate-300 hover:text-white mt-6 transition"
          >
            <Home size={16} />
            Back to Home
          </Link>

          <p className="text-center text-xs text-slate-400 mt-4">
            © 2026 HOA Bylaw Violation Monitor. All rights reserved.
          </p>

        </section>
      </div>

      {/* Animations */}
      <style jsx global>{`
        .login-community-background {
          background-image: url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85");
          background-size: cover;
          background-position: center;
          animation: loginSlowZoom 25s ease-in-out infinite alternate;
        }

        @keyframes loginSlowZoom {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.12);
          }
        }

        @keyframes loginFadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes loginSlideUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-fade-in {
          animation: loginFadeIn 1s ease-out both;
        }

        .login-slide-up {
          animation: loginSlideUp 0.8s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .login-community-background,
          .login-fade-in,
          .login-slide-up {
            animation: none;
          }
        }
      `}</style>

    </main>
  );
}
