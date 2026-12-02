
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import api from "@/services/api";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  RefreshCw,
  ChevronDown,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  MoreVertical,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import Link from "next/link";

const ROLES = ["admin", "inspector", "board_member", "homeowner"];

const roleStyles = {
  admin: "bg-purple-100 text-purple-700",
  inspector: "bg-blue-100 text-blue-700",
  board_member: "bg-amber-100 text-amber-700",
  homeowner: "bg-emerald-100 text-emerald-700",
};

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">
            {value ?? 0}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

function getInitials(name) {
  return (name || "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (search.trim()) params.search = search.trim();
      if (roleFilter !== "all") params.role = roleFilter;
      if (statusFilter !== "all") params.status = statusFilter;

      const response = await api.get("/users", { params });

      const result = response.data?.data || {};

      setUsers(result.users || []);
      setStats({
        totalUsers: result.totalUsers ?? 0,
        activeUsers: result.activeUsers ?? 0,
        inactiveUsers: result.inactiveUsers ?? 0,
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to fetch users."
      );
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(fetchUsers, 350);
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  const handleStatusChange = async (user) => {
    try {
      setUpdatingId(user._id);
      setError("");
      setSuccess("");

      await api.patch(`/users/${user._id}/status`, {
        isActive: !user.isActive,
      });

      setSuccess(
        `${user.fullName}'s account ${
          user.isActive ? "deactivated" : "activated"
        } successfully.`
      );

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update user status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRoleChange = async (user, newRole) => {
    if (newRole === user.role) return;

    try {
      setUpdatingId(user._id);
      setError("");
      setSuccess("");

      await api.patch(`/users/${user._id}/role`, {
        role: newRole,
      });

      setSuccess(`${user.fullName}'s role updated successfully.`);
      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update user role."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8">
          <Link
            href="/admin/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                  <Users size={22} />
                </div>
                <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
                  Administration
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Manage Users
              </h1>

              <p className="mt-2 text-slate-500">
                Manage accounts, permissions and user access.
              </p>
            </div>

            <button
              onClick={fetchUsers}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {/* ALERTS */}
        {error && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} />
            <span>{error}</span>
            <button onClick={() => setError("")} className="ml-auto">
              <X size={18} />
            </button>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <UserCheck size={19} />
            <span>{success}</span>
            <button onClick={() => setSuccess("")} className="ml-auto">
              <X size={18} />
            </button>
          </div>
        )}

        {/* STATS */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            color="bg-blue-100 text-blue-700"
          />
          <StatCard
            title="Active Users"
            value={stats.activeUsers}
            icon={UserCheck}
            color="bg-emerald-100 text-emerald-700"
          />
          <StatCard
            title="Inactive Users"
            value={stats.inactiveUsers}
            icon={UserX}
            color="bg-red-100 text-red-700"
          />
        </div>

        {/* FILTERS */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="all">All Roles</option>
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role.replace("_", " ").toUpperCase()}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* USERS TABLE */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Users
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Showing {users.length} users
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck size={17} className="text-emerald-600" />
              Admin access only
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3">
              <Loader2 size={32} className="animate-spin text-blue-600" />
              <p className="text-sm text-slate-500">Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 rounded-full bg-slate-100 p-5 text-slate-400">
                <Users size={30} />
              </div>
              <h3 className="text-lg font-bold text-slate-800">
                No users found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filter settings.
              </p>
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Contact</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Joined</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {users.map((user) => (
                      <tr
                        key={user._id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                              {getInitials(user.fullName)}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">
                                {user.fullName || "Unknown"}
                              </p>
                              <p className="text-xs text-slate-400">
                                ID: {user._id?.slice(-8)}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <p className="flex items-center gap-2 text-sm text-slate-700">
                            <Mail size={14} className="text-slate-400" />
                            {user.email}
                          </p>
                          <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                            <Phone size={13} />
                            {user.phone || "Not provided"}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <select
                            value={user.role}
                            disabled={updatingId === user._id}
                            onChange={(e) =>
                              handleRoleChange(user, e.target.value)
                            }
                            className={`rounded-lg border-0 px-3 py-2 text-xs font-bold outline-none ${roleStyles[user.role] || "bg-slate-100 text-slate-700"}`}
                          >
                            {ROLES.map((role) => (
                              <option key={role} value={role}>
                                {role.replace("_", " ").toUpperCase()}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                              user.isActive
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            <span className={`h-2 w-2 rounded-full ${user.isActive ? "bg-emerald-500" : "bg-red-500"}`} />
                            {user.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {formatDate(user.createdAt)}
                        </td>

                        <td className="px-6 py-5">
                          <button
                            onClick={() => handleStatusChange(user)}
                            disabled={updatingId === user._id}
                            className={`rounded-lg px-3 py-2 text-xs font-bold transition disabled:opacity-50 ${
                              user.isActive
                                ? "bg-red-50 text-red-600 hover:bg-red-100"
                                : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            }`}
                          >
                            {updatingId === user._id
                              ? "Updating..."
                              : user.isActive
                              ? "Deactivate"
                              : "Activate"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARDS */}
              <div className="grid grid-cols-1 gap-4 p-4 lg:hidden">
                {users.map((user) => (
                  <div
                    key={user._id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                        {getInitials(user.fullName)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-slate-900">
                          {user.fullName}
                        </h3>
                        <p className="break-all text-sm text-slate-500">
                          {user.email}
                        </p>
                        <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${roleStyles[user.role] || "bg-slate-100 text-slate-700"}`}>
                          {user.role?.replace("_", " ")}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-sm text-slate-500">
                      <p className="flex items-center gap-2">
                        <Phone size={15} />
                        {user.phone || "Not provided"}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={15} />
                        {user.address || "Address not provided"}
                      </p>
                      <p className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        Joined {formatDate(user.createdAt)}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <select
                        value={user.role}
                        disabled={updatingId === user._id}
                        onChange={(e) =>
                          handleRoleChange(user, e.target.value)
                        }
                        className="min-w-0 rounded-lg border border-slate-200 px-2 py-2 text-xs font-bold"
                      >
                        {ROLES.map((role) => (
                          <option key={role} value={role}>
                            {role.replace("_", " ").toUpperCase()}
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={() => handleStatusChange(user)}
                        disabled={updatingId === user._id}
                        className={`rounded-lg px-3 py-2 text-xs font-bold disabled:opacity-50 ${
                          user.isActive
                            ? "bg-red-50 text-red-600"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {updatingId === user._id
                          ? "Updating..."
                          : user.isActive
                          ? "Deactivate"
                          : "Activate"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck className="shrink-0 text-blue-700" size={22} />
            <p className="text-sm text-blue-900">
              <strong>Security note:</strong> Only administrators can manage user roles and access.
            </p>
          </div>
          <Link
            href="/admin/dashboard"
            className="text-sm font-bold text-blue-700 hover:underline"
          >
            Back to Dashboard →
          </Link>
        </div>

      </div>
    </div>
  );
}
