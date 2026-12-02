
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProtectedLayout from "@/components/ProtectedLayout";
import { useAuth } from "@/context/AuthContext";
import api from "@/services/api";

import {
  Home,
  Building2,
  AlertTriangle,
  ClipboardCheck,
  FileText,
  ArrowRight,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Activity,
  MapPin,
  RefreshCw,
  Sparkles,
} from "lucide-react";

export default function HomeownerDashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setError("");
      const res = await api.get("/dashboard");
      setStats(res.data.data);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Supports numeric, object and array-based API values
  const getCount = (value, keys = ["total", "count", "all"]) => {
    if (typeof value === "number") return value;
    if (Array.isArray(value)) return value.length;

    if (value && typeof value === "object") {
      for (const key of keys) {
        if (typeof value[key] === "number") {
          return value[key];
        }
      }
    }

    return 0;
  };

  const propertyCount = getCount(stats?.properties);

  const violationCount = getCount(stats?.violations);

  const inspectionCount = getCount(stats?.inspections);

  const noticeCount = getCount(stats?.notices);

  const pendingViolations = getCount(
    stats?.violations,
    ["pending"]
  );

  const confirmedViolations = getCount(
    stats?.violations,
    ["confirmed"]
  );

  const resolvedViolations = getCount(
    stats?.violations,
    ["resolved"]
  );

  const statCards = [
    {
      title: "My Properties",
      value: propertyCount,
      subtitle: "Registered properties",
      icon: Building2,
      color: "blue",
      href: "/properties",
    },
    {
      title: "Total Violations",
      value: violationCount,
      subtitle: "Reported violations",
      icon: AlertTriangle,
      color: "orange",
      href: "/violations",
    },
    {
      title: "Inspections",
      value: inspectionCount,
      subtitle: "Property inspections",
      icon: ClipboardCheck,
      color: "purple",
      href: "/inspections",
    },
    {
      title: "Official Notices",
      value: noticeCount,
      subtitle: "Your issued notices",
      icon: FileText,
      color: "emerald",
      href: "/notices",
    },
  ];

  const colorClasses = {
    blue: {
      icon: "bg-blue-100 text-blue-700",
      border: "hover:border-blue-300",
      glow: "group-hover:shadow-blue-100",
    },
    orange: {
      icon: "bg-orange-100 text-orange-700",
      border: "hover:border-orange-300",
      glow: "group-hover:shadow-orange-100",
    },
    purple: {
      icon: "bg-purple-100 text-purple-700",
      border: "hover:border-purple-300",
      glow: "group-hover:shadow-purple-100",
    },
    emerald: {
      icon: "bg-emerald-100 text-emerald-700",
      border: "hover:border-emerald-300",
      glow: "group-hover:shadow-emerald-100",
    },
  };

  return (
    <ProtectedLayout>
      <div className="space-y-8 pb-10">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl min-h-[320px] shadow-xl">

          <div className="absolute inset-0 homeowner-house-bg" />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-900/30" />

          <div className="absolute -top-20 -right-10 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl" />

          <div className="relative z-10 p-7 sm:p-10 lg:p-12 flex flex-col justify-center min-h-[320px]">

            <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold mb-5">
              <Sparkles size={17} />
              HOMEOWNER PORTAL
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white max-w-2xl leading-tight">
              Welcome Back,
              <span className="block text-emerald-400 mt-2">
                {user?.fullName || "Homeowner"}!
              </span>
            </h1>

            <p className="text-slate-200 mt-5 max-w-xl leading-7 text-sm sm:text-base">
              Your community, your property, your peace of mind.
              Manage your property information, track violations
              and stay updated with official HOA notices.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              <Link
                href="/violations"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                View Violations
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/notices"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-5 py-3 rounded-xl font-semibold backdrop-blur-md transition-all duration-300"
              >
                <FileText size={18} />
                View Notices
              </Link>

            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-emerald-200">
              <ShieldCheck size={16} />
              Secure Homeowner Dashboard
            </div>

          </div>
        </section>

        {/* PAGE HEADING */}
        <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>
            <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold mb-2">
              <Activity size={17} />
              COMMUNITY OVERVIEW
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900">
              Your Dashboard
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              Here is what's happening with your properties.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh Data
          </button>

        </section>

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
            {error}
            <button
              onClick={fetchDashboard}
              className="ml-3 underline font-semibold"
            >
              Try Again
            </button>
          </div>
        )}

        {/* STATS CARDS */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-36 rounded-2xl bg-white border border-slate-100 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {statCards.map((card, index) => {
              const Icon = card.icon;
              const colors = colorClasses[card.color];

              return (
                <Link
                  href={card.href}
                  key={card.title}
                  style={{ animationDelay: `${index * 120}ms` }}
                  className={`group bg-white rounded-2xl p-6 border border-slate-100 ${colors.border} shadow-sm hover:shadow-xl ${colors.glow} transition-all duration-300 hover:-translate-y-2 animate-card-enter`}
                >

                  <div className="flex items-start justify-between">

                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        {card.title}
                      </p>

                      <h3 className="text-4xl font-extrabold text-slate-900 mt-4 counter-pop">
                        {card.value}
                      </h3>

                      <p className="text-xs text-slate-400 mt-2">
                        {card.subtitle}
                      </p>
                    </div>

                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors.icon} group-hover:scale-110 group-hover:rotate-6 transition duration-300`}>
                      <Icon size={23} />
                    </div>

                  </div>

                  <div className="mt-5 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-emerald-600 transition">
                    View Details
                    <ArrowRight size={16} />
                  </div>

                </Link>
              );
            })}

          </div>
        )}

        {/* VIOLATION STATUS */}
        <section className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">

          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <AlertTriangle size={22} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Violation Overview
              </h2>
              <p className="text-sm text-slate-500">
                Current status of your reported violations
              </p>
            </div>
          </div>

          {loading ? (
            <div className="h-24 bg-slate-100 rounded-xl animate-pulse" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              <div className="rounded-2xl bg-amber-50 border border-amber-100 p-5 hover:-translate-y-1 transition">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-amber-800">
                    Pending
                  </span>
                  <Clock className="text-amber-600" size={21} />
                </div>
                <p className="text-3xl font-extrabold text-amber-900 mt-4">
                  {pendingViolations}
                </p>
                <p className="text-xs text-amber-700 mt-1">
                  Awaiting review
                </p>
              </div>

              <div className="rounded-2xl bg-red-50 border border-red-100 p-5 hover:-translate-y-1 transition">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-red-800">
                    Confirmed
                  </span>
                  <AlertTriangle className="text-red-600" size={21} />
                </div>
                <p className="text-3xl font-extrabold text-red-900 mt-4">
                  {confirmedViolations}
                </p>
                <p className="text-xs text-red-700 mt-1">
                  Confirmed violations
                </p>
              </div>

              <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-5 hover:-translate-y-1 transition">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-emerald-800">
                    Resolved
                  </span>
                  <CheckCircle2 className="text-emerald-600" size={21} />
                </div>
                <p className="text-3xl font-extrabold text-emerald-900 mt-4">
                  {resolvedViolations}
                </p>
                <p className="text-xs text-emerald-700 mt-1">
                  Successfully resolved
                </p>
              </div>

            </div>
          )}

        </section>

        {/* QUICK ACTIONS */}
        <section>

          <div className="mb-5">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Quick Actions
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Access your most-used homeowner services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

            <Link
              href="/properties"
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Home size={23} />
              </div>

              <h3 className="font-bold text-slate-900 text-lg">
                My Properties
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-6">
                View your registered properties and property details.
              </p>

              <div className="flex items-center gap-2 text-blue-600 text-sm font-semibold mt-5">
                Explore Properties
                <ArrowRight size={16} />
              </div>
            </Link>

            <Link
              href="/violations"
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-orange-200 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <AlertTriangle size={23} />
              </div>

              <h3 className="font-bold text-slate-900 text-lg">
                Violations
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-6">
                Review violation reports and monitor their progress.
              </p>

              <div className="flex items-center gap-2 text-orange-600 text-sm font-semibold mt-5">
                View Violations
                <ArrowRight size={16} />
              </div>
            </Link>

            <Link
              href="/notices"
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <FileText size={23} />
              </div>

              <h3 className="font-bold text-slate-900 text-lg">
                My Notices
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-6">
                Access your official HOA notices and documents.
              </p>

              <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold mt-5">
                View Notices
                <ArrowRight size={16} />
              </div>
            </Link>

          </div>
        </section>

        {/* BOTTOM BANNER */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-blue-900 to-emerald-900 p-7 sm:p-9">

          <div className="absolute -right-10 -top-20 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>
              <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold mb-3">
                <ShieldCheck size={18} />
                HOA COMMUNITY CARE
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Together, We Build Better Communities.
              </h2>

              <p className="text-blue-100 text-sm mt-3 max-w-xl leading-6">
                Stay informed, follow community guidelines and
                help maintain a beautiful neighborhood.
              </p>
            </div>

            <Link
              href="/"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-white text-blue-950 hover:bg-emerald-50 px-6 py-3 rounded-xl font-bold transition"
            >
              Home Page
              <ArrowRight size={18} />
            </Link>

          </div>
        </section>

      </div>

      {/* ANIMATIONS */}
      <style jsx global>{`
        .homeowner-house-bg {
          background-image: url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85");
          background-size: cover;
          background-position: center;
          animation: homeownerZoom 28s ease-in-out infinite alternate;
        }

        @keyframes homeownerZoom {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.13);
          }
        }

        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes counterPop {
          from {
            opacity: 0.3;
            transform: scale(0.85);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-card-enter {
          animation: cardEnter 0.7s ease-out both;
        }

        .counter-pop {
          animation: counterPop 0.6s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .homeowner-house-bg,
          .animate-card-enter,
          .counter-pop {
            animation: none;
          }
        }
      `}</style>
    </ProtectedLayout>
  );
}
