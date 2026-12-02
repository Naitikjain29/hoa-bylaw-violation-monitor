
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProtectedLayout from "@/components/ProtectedLayout";
import { useAuth } from "@/context/AuthContext";
import api from "@/services/api";

import {
  Users,
  Building2,
  AlertTriangle,
  ClipboardCheck,
  FileText,
  Clock,
  CheckCircle2,
  ShieldCheck,
  RefreshCw,
  ArrowUpRight,
  LayoutDashboard,
  FolderOpen,
  PlusCircle,
  Activity,
  Loader2,
  XCircle,
} from "lucide-react";

// Safely convert API values into numbers
const normalizeCount = (value) => {
  if (typeof value === "number") return value;

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  if (Array.isArray(value)) {
    return value.length;
  }

  if (value && typeof value === "object") {
    const nested =
      value.total ??
      value.count ??
      value.length ??
      value.pending ??
      value.confirmed ??
      value.resolved;

    return normalizeCount(nested);
  }

  return 0;
};

// Get nested dashboard values safely
const getStat = (data, keys) => {
  for (const key of keys) {
    const value = key.split(".").reduce(
      (obj, part) => obj?.[part],
      data
    );

    if (value !== undefined && value !== null) {
      return normalizeCount(value);
    }
  }

  return 0;
};

// Statistics Card
function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="animate-fade-up group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-slate-900">
            {normalizeCount(value)}
          </h3>

          <p className="mt-2 text-xs text-slate-500">
            {description}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

// Quick Action Card
function QuickAction({ title, description, href, icon: Icon }) {
  return (
    <Link
      href={href}
      className="animate-fade-up group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
    >
      <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
        <Icon size={22} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-slate-800">
          {title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      </div>

      <ArrowUpRight
        size={19}
        className="text-slate-400 transition group-hover:text-emerald-600"
      />
    </Link>
  );
}

export default function AdminDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Dashboard Data
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/dashboard");

      setStats(response.data?.data || {});
    } catch (err) {
      console.error("Admin dashboard error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Authentication and Role Check
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.role !== "admin") {
      router.replace("/dashboard");
      return;
    }

    fetchDashboard();
  }, [user, authLoading, router]);

  // Loading Authentication
  if (authLoading || !user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2
          className="animate-spin text-emerald-600"
          size={35}
        />
      </div>
    );
  }

  // Dashboard Statistics
  const totalUsers = getStat(stats, [
    "totalUsers",
    "users.total",
    "users.count",
    "users",
    "userCount",
  ]);

  const totalProperties = getStat(stats, [
    "totalProperties",
    "properties.total",
    "properties.count",
    "properties",
    "propertyCount",
  ]);

  const totalViolations = getStat(stats, [
    "totalViolations",
    "violations.total",
    "violations.count",
    "violations",
    "violationCount",
  ]);

  const pendingViolations = getStat(stats, [
    "pendingViolations",
    "violations.pending",
    "pending",
    "violationsPending",
  ]);

  const confirmedViolations = getStat(stats, [
    "confirmedViolations",
    "violations.confirmed",
    "confirmed",
    "violationsConfirmed",
  ]);

  const resolvedViolations = getStat(stats, [
    "resolvedViolations",
    "violations.resolved",
    "resolved",
    "violationsResolved",
  ]);

  const totalInspections = getStat(stats, [
    "totalInspections",
    "inspections.total",
    "inspections.count",
    "inspections",
    "inspectionCount",
  ]);

  const pendingInspections = getStat(stats, [
    "pendingInspections",
    "inspections.pending",
    "inspectionsPending",
  ]);

  const completedInspections = getStat(stats, [
    "completedInspections",
    "inspections.completed",
    "inspectionsCompleted",
  ]);

  const totalNotices = getStat(stats, [
    "totalNotices",
    "notices.total",
    "notices.count",
    "notices",
    "noticeCount",
  ]);

  const issuedNotices = getStat(stats, [
    "issuedNotices",
    "notices.issued",
    "noticesIssued",
  ]);

  // Calculate Progress
  const getPercentage = (value, total) => {
    if (!total) return 0;

    return Math.min((value / total) * 100, 100);
  };

  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-600">
                <ShieldCheck size={17} />
                Administrator Panel
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Admin Dashboard
              </h1>

              <p className="mt-2 text-slate-500">
                Welcome back, {user.fullName || "Administrator"}!
                Here's your community overview.
              </p>
            </div>

            <button
              onClick={fetchDashboard}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh Data
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
              <XCircle size={20} />

              <p className="flex-1 text-sm">
                {error}
              </p>

              <button
                onClick={fetchDashboard}
                className="text-sm font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && !stats ? (
            <div className="flex min-h-64 items-center justify-center">
              <div className="text-center">
                <Loader2
                  size={38}
                  className="mx-auto animate-spin text-emerald-600"
                />

                <p className="mt-3 text-sm text-slate-500">
                  Loading dashboard...
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Main Statistics */}
              <section className="animate-fade-in">
                <div className="mb-4 flex items-center gap-2">
                  <LayoutDashboard
                    className="text-emerald-600"
                    size={21}
                  />

                  <h2 className="text-lg font-bold text-slate-800">
                    Community Overview
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                  <StatCard
                    title="Total Users"
                    value={totalUsers}
                    icon={Users}
                    color="bg-blue-50 text-blue-600"
                    description="Registered community users"
                  />

                  <StatCard
                    title="Properties"
                    value={totalProperties}
                    icon={Building2}
                    color="bg-purple-50 text-purple-600"
                    description="Managed properties"
                  />

                  <StatCard
                    title="Violations"
                    value={totalViolations}
                    icon={AlertTriangle}
                    color="bg-red-50 text-red-600"
                    description="Total reported violations"
                  />

                  <StatCard
                    title="Inspections"
                    value={totalInspections}
                    icon={ClipboardCheck}
                    color="bg-amber-50 text-amber-600"
                    description="Total inspections"
                  />

                  <StatCard
                    title="Notices"
                    value={totalNotices}
                    icon={FileText}
                    color="bg-emerald-50 text-emerald-600"
                    description="Generated notices"
                  />
                </div>
              </section>

              {/* Status Overview */}
              <section className="mt-10 animate-fade-in">
                <div className="mb-4 flex items-center gap-2">
                  <Activity
                    className="text-emerald-600"
                    size={21}
                  />

                  <h2 className="text-lg font-bold text-slate-800">
                    Status Overview
                  </h2>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">

                  {/* Violation Status */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
                    <h3 className="mb-5 text-lg font-bold text-slate-800">
                      Violation Status
                    </h3>

                    <div className="space-y-5">

                      {/* Pending */}
                      <div>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="flex items-center gap-2 text-slate-600">
                            <Clock
                              size={16}
                              className="text-amber-500"
                            />
                            Pending
                          </span>

                          <strong className="text-slate-800">
                            {pendingViolations}
                          </strong>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-amber-400 transition-all duration-1000"
                            style={{
                              width: `${getPercentage(
                                pendingViolations,
                                totalViolations
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Confirmed */}
                      <div>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="flex items-center gap-2 text-slate-600">
                            <AlertTriangle
                              size={16}
                              className="text-red-500"
                            />
                            Confirmed
                          </span>

                          <strong className="text-slate-800">
                            {confirmedViolations}
                          </strong>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-red-500 transition-all duration-1000"
                            style={{
                              width: `${getPercentage(
                                confirmedViolations,
                                totalViolations
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Resolved */}
                      <div>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="flex items-center gap-2 text-slate-600">
                            <CheckCircle2
                              size={16}
                              className="text-emerald-500"
                            />
                            Resolved
                          </span>

                          <strong className="text-slate-800">
                            {resolvedViolations}
                          </strong>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-1000"
                            style={{
                              width: `${getPercentage(
                                resolvedViolations,
                                totalViolations
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Inspection Status */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
                    <h3 className="mb-5 text-lg font-bold text-slate-800">
                      Inspection Status
                    </h3>

                    <div className="grid grid-cols-2 gap-4">

                      <div className="rounded-xl bg-amber-50 p-5">
                        <Clock
                          className="mb-3 text-amber-600"
                          size={25}
                        />

                        <p className="text-sm text-slate-600">
                          Pending Inspections
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-slate-900">
                          {pendingInspections}
                        </h3>
                      </div>

                      <div className="rounded-xl bg-emerald-50 p-5">
                        <CheckCircle2
                          className="mb-3 text-emerald-600"
                          size={25}
                        />

                        <p className="text-sm text-slate-600">
                          Completed Inspections
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-slate-900">
                          {completedInspections}
                        </h3>
                      </div>

                      <div className="col-span-2 rounded-xl border border-slate-100 bg-slate-50 p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-slate-500">
                              Total Notices Issued
                            </p>

                            <h3 className="mt-1 text-2xl font-bold text-slate-900">
                              {issuedNotices}
                            </h3>
                          </div>

                          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                            <FileText size={24} />
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </section>

              {/* Quick Actions */}
              <section className="mt-10">
                <div className="mb-4 flex items-center gap-2">
                  <PlusCircle
                    className="text-emerald-600"
                    size={21}
                  />

                  <h2 className="text-lg font-bold text-slate-800">
                    Quick Actions
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                  <QuickAction
                    title="Manage Users"
                    description="View and manage community users"
                    href="/admin/users"
                    icon={Users}
                  />

                  <QuickAction
                    title="Manage Properties"
                    description="View and manage properties"
                    href="/properties"
                    icon={Building2}
                  />

                  <QuickAction
                    title="Manage Violations"
                    description="Review and track violations"
                    href="/violations"
                    icon={AlertTriangle}
                  />

                  <QuickAction
                    title="Manage Inspections"
                    description="Monitor inspection activities"
                    href="/inspections"
                    icon={ClipboardCheck}
                  />

                  <QuickAction
                    title="Manage Notices"
                    description="Issue and download notices"
                    href="/notices"
                    icon={FileText}
                  />

                  <QuickAction
                    title="Manage Categories"
                    description="Organize violation categories"
                    href="/categories"
                    icon={FolderOpen}
                  />

                </div>
              </section>

              {/* Footer */}
              <div className="mt-10 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white shadow-lg sm:p-8">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-emerald-400">
                      <ShieldCheck size={20} />

                      <span className="text-sm font-semibold">
                        HOA Administration
                      </span>
                    </div>

                    <h2 className="text-xl font-bold sm:text-2xl">
                      Keep Your Community Organized
                    </h2>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                      Monitor properties, manage violations, coordinate
                      inspections and maintain community compliance from
                      one centralized dashboard.
                    </p>
                  </div>

                  <Link
                    href="/violations"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-400"
                  >
                    View Violations
                    <ArrowUpRight size={18} />
                  </Link>

                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </ProtectedLayout>
  );
}
