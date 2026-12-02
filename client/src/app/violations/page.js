
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ProtectedLayout from "@/components/ProtectedLayout";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import {
  AlertTriangle,
  Search,
  Plus,
  RefreshCw,
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  MapPin,
  CalendarDays,
  Building2,
  Activity,
  Filter,
  Image as ImageIcon,
} from "lucide-react";

const statusStyles = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  under_review: "bg-blue-100 text-blue-800 border-blue-200",
  confirmed: "bg-red-100 text-red-800 border-red-200",
  dismissed: "bg-slate-100 text-slate-700 border-slate-200",
  resolved: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

const severityStyles = {
  low: "bg-sky-100 text-sky-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

const formatStatus = (status = "") =>
  status.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function ViolationsPage() {
  const { user } = useAuth();

  const [violations, setViolations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");

  const canCreate = ["admin", "inspector", "homeowner"].includes(user?.role);

  const loadViolations = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/violations");
      setViolations(res.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load violations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadViolations();
  }, [loadViolations]);

  const stats = useMemo(() => {
    return {
      total: violations.length,
      pending: violations.filter((v) => v.status === "pending").length,
      review: violations.filter((v) => v.status === "under_review").length,
      confirmed: violations.filter((v) => v.status === "confirmed").length,
      dismissed: violations.filter((v) => v.status === "dismissed").length,
      resolved: violations.filter((v) => v.status === "resolved").length,
    };
  }, [violations]);

  const filteredViolations = useMemo(() => {
    return violations.filter((v) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        !keyword ||
        v.description?.toLowerCase().includes(keyword) ||
        v.category?.categoryName?.toLowerCase().includes(keyword) ||
        v.property?.propertyName?.toLowerCase().includes(keyword) ||
        v.property?.propertyNumber?.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "all" || v.status === statusFilter;

      const matchesSeverity =
        severityFilter === "all" || v.severity === severityFilter;

      return matchesSearch && matchesStatus && matchesSeverity;
    });
  }, [violations, search, statusFilter, severityFilter]);

  const statCards = [
    {
      label: "Total Violations",
      value: stats.total,
      icon: AlertTriangle,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Under Review",
      value: stats.review,
      icon: Activity,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Confirmed",
      value: stats.confirmed,
      icon: ShieldCheck,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      label: "Dismissed",
      value: stats.dismissed,
      icon: XCircle,
      color: "text-slate-600",
      bg: "bg-slate-100",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  const backendOrigin = (
    process.env.NEXT_PUBLIC_API_URL || ""
  ).replace(/\/api\/?$/, "");

  const getImageUrl = (path) => {
    if (!path) return "";

    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }

    return `${backendOrigin}${path}`;
  };

  return (
    <ProtectedLayout>
      <div className="min-h-screen space-y-8 pb-12">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07152f] via-[#102653] to-[#064e4b] p-7 text-white shadow-xl sm:p-10">

          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl animate-pulse" />
          <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-300">
                <Activity size={16} />
                HOA COMPLIANCE CENTER
              </div>

              <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
                Violation
                <span className="block text-emerald-400">
                  Monitoring System
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
                Track community violations, monitor AI-assisted reports,
                and maintain transparent human verification for every
                reported issue.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {canCreate && (
                  <Link
                    href="/violations/new"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-emerald-400"
                  >
                    <Plus size={19} />
                    Report Violation
                  </Link>
                )}

                <button
                  onClick={loadViolations}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/20"
                >
                  <RefreshCw size={17} />
                  Refresh Data
                </button>
              </div>
            </div>

            <div className="hidden lg:flex h-52 w-52 items-center justify-center rounded-full border border-emerald-300/20 bg-white/5 shadow-2xl">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-400/10">
                <ShieldCheck
                  size={76}
                  className="text-emerald-400 animate-pulse"
                />
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section>
          <div className="mb-5 flex items-center gap-2">
            <Activity className="text-emerald-600" size={21} />
            <h2 className="text-xl font-extrabold text-slate-900">
              Violation Overview
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  style={{ animationDelay: `${index * 80}ms` }}
                  className="animate-[fadeInUp_0.5s_ease_both] rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        {stat.label}
                      </p>
                      <h3 className="mt-2 text-3xl font-extrabold text-slate-900">
                        {loading ? "—" : stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-4 ${stat.bg}`}>
                      <Icon className={stat.color} size={25} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FILTERS */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-5 flex items-center gap-2">
            <Filter size={20} className="text-emerald-600" />
            <h2 className="font-bold text-slate-900">
              Search & Filter Violations
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search property, category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="under_review">Under Review</option>
              <option value="confirmed">Confirmed</option>
              <option value="dismissed">Dismissed</option>
              <option value="resolved">Resolved</option>
            </select>

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500"
            >
              <option value="all">All Severities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>

          </div>
        </section>

        {/* VIOLATION LIST */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Reported Violations
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredViolations.length} records found
              </p>
            </div>

            <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
              Live Records
            </span>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
              <button
                onClick={loadViolations}
                className="ml-2 font-bold underline"
              >
                Try again
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-72 animate-pulse rounded-2xl bg-slate-200"
                />
              ))}
            </div>
          ) : filteredViolations.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
                <AlertTriangle size={32} className="text-emerald-600" />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                No Violations Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                No records match your current search or filter.
              </p>

              {canCreate && (
                <Link
                  href="/violations/new"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
                >
                  <Plus size={18} />
                  Report First Violation
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              {filteredViolations.map((violation) => {
                const image = violation.evidenceImages?.[0];

                return (
                  <article
                    key={violation._id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* IMAGE */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      {image ? (
                        <img
                          src={getImageUrl(image)}
                          alt="Violation evidence"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400">
                          <ImageIcon size={38} />
                          <span className="text-xs font-medium">
                            No evidence image
                          </span>
                        </div>
                      )}

                      <span
                        className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-xs font-bold ${
                          statusStyles[violation.status] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {formatStatus(violation.status)}
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5">

                      <div className="mb-3 flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                            {violation.category?.categoryName ||
                              "Uncategorized"}
                          </p>

                          <h3 className="mt-1 line-clamp-2 text-lg font-extrabold text-slate-900">
                            {violation.property?.propertyName ||
                              "Property"}
                          </h3>
                        </div>

                        <span
                          className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                            severityStyles[violation.severity] ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {formatStatus(violation.severity)}
                        </span>
                      </div>

                      <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-600">
                        {violation.description || "No description provided."}
                      </p>

                      <div className="space-y-3 border-t border-slate-100 pt-4">

                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Building2 size={16} className="text-emerald-600" />
                          <span>
                            {violation.property?.propertyNumber ||
                              "Property number unavailable"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <MapPin size={16} className="text-emerald-600" />
                          <span className="truncate">
                            {violation.location || "Location not specified"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <CalendarDays
                            size={16}
                            className="text-emerald-600"
                          />
                          <span>{formatDate(violation.createdAt)}</span>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-slate-500">
                          Reported by{" "}
                          <span className="text-slate-800">
                            {violation.reportedBy?.fullName || "Unknown"}
                          </span>
                        </span>

                        <Link
                          href={`/violations/${violation._id}`}
                          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#102653] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-600"
                        >
                          <Eye size={16} />
                          Details
                        </Link>
                      </div>

                    </div>
                  </article>
                );
              })}

            </div>
          )}
        </section>
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </ProtectedLayout>
  );
}
