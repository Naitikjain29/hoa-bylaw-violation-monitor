
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

import {
  ShieldCheck,
  LayoutDashboard,
  Building2,
  AlertTriangle,
  ClipboardCheck,
  FileText,
  Tags,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  if (!user) return null;

  const dashboardRoutes = {
    admin: "/admin/dashboard",
    inspector: "/inspector/dashboard",
    board_member: "/board/dashboard",
    homeowner: "/homeowner/dashboard",
  };

  const roleLabels = {
    admin: "Administrator",
    inspector: "Inspector",
    board_member: "Board Member",
    homeowner: "Homeowner",
  };

  const dashboardPath = dashboardRoutes[user.role] || "/dashboard";

  const navItems = [
    {
      href: dashboardPath,
      label: "Dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "board_member", "inspector", "homeowner"],
    },
    {
      href: "/properties",
      label: "Properties",
      icon: Building2,
      roles: ["admin", "board_member", "inspector", "homeowner"],
    },
    {
      href: "/violations",
      label: "Violations",
      icon: AlertTriangle,
      roles: ["admin", "board_member", "inspector", "homeowner"],
    },
    {
      href: "/inspections",
      label: "Inspections",
      icon: ClipboardCheck,
      roles: ["admin", "board_member", "inspector"],
    },
    {
      href: "/notices",
      label: "Notices",
      icon: FileText,
      roles: ["admin", "board_member", "homeowner"],
    },
    {
      href: "/categories",
      label: "Categories",
      icon: Tags,
      roles: ["admin"],
    },
  ];

  const allowedItems = navItems.filter((item) =>
    item.roles.includes(user.role)
  );

  const isActive = (href) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setMobileOpen(false);

    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  const userInitial =
    user.fullName?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-50 w-full">

      {/* MAIN NAVBAR */}
      <nav className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 border-b border-white/10 shadow-xl">

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="min-h-[76px] flex items-center justify-between gap-4">

            {/* LOGO */}
            <Link
              href={dashboardPath}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 shrink-0 group"
            >
              <div className="relative w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center group-hover:bg-emerald-500/25 transition-all duration-300">

                <ShieldCheck
                  size={29}
                  className="text-emerald-400 group-hover:scale-110 transition-transform duration-300"
                />

                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-950 rounded-full" />
              </div>

              <div className="leading-tight">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight !text-white">
                  HOA Visual{" "}
                  <span className="!text-emerald-400">
                    Monitor
                  </span>
                </h1>

                <p className="text-[9px] sm:text-[10px] tracking-[0.23em] !text-blue-200 mt-1 font-semibold">
                  SMART COMMUNITY MANAGEMENT
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden xl:flex items-center gap-1">

              {allowedItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    href={item.href}
                    key={item.href}
                    className={`relative flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      active
                        ? "!bg-emerald-500 !text-white shadow-lg shadow-emerald-500/20"
                        : "!text-slate-300 hover:!bg-white/10 hover:!text-white"
                    }`}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>

                    {active && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-1 bg-emerald-300 rounded-full" />
                    )}
                  </Link>
                );
              })}

            </div>

            {/* USER PROFILE */}
            <div className="hidden xl:flex items-center gap-3 shrink-0">

              <div className="flex items-center gap-2.5 border-l border-white/15 pl-4">

                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center !text-white font-bold text-sm shadow-lg">
                  {userInitial}
                </div>

                <div className="max-w-[130px]">
                  <p className="text-sm font-bold !text-white truncate">
                    {user.fullName || "User"}
                  </p>

                  <p className="text-[11px] !text-emerald-300 font-medium">
                    {roleLabels[user.role] || "Member"}
                  </p>
                </div>

              </div>

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-400/30 bg-red-500/10 !text-red-300 hover:!bg-red-500 hover:!text-white transition-all duration-300 text-sm font-semibold disabled:opacity-50"
              >
                <LogOut size={17} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center !text-white hover:!bg-white/20 transition"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-slate-950 border-t border-white/10 shadow-2xl animate-navbar-open">

          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5">

            {/* MOBILE USER */}
            <div className="flex items-center gap-3 p-4 mb-4 rounded-2xl bg-white/5 border border-white/10">

              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center !text-white font-bold text-lg">
                {userInitial}
              </div>

              <div className="min-w-0">
                <p className="!text-white font-bold truncate">
                  {user.fullName || "User"}
                </p>

                <p className="!text-emerald-400 text-xs mt-1">
                  {roleLabels[user.role] || "Member"}
                </p>
              </div>

            </div>

            {/* MOBILE LINKS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">

              {allowedItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    href={item.href}
                    key={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-sm transition-all ${
                      active
                        ? "!bg-emerald-500 !text-white"
                        : "!text-slate-300 !bg-white/5 hover:!bg-white/10 hover:!text-white"
                    }`}
                  >
                    <Icon size={19} />
                    {item.label}
                  </Link>
                );
              })}

            </div>

            {/* MOBILE LOGOUT */}
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-5 w-full flex items-center justify-center gap-2 bg-red-500/10 border border-red-400/30 !text-red-300 hover:!bg-red-500 hover:!text-white py-3.5 rounded-xl font-semibold transition disabled:opacity-50"
            >
              <LogOut size={18} />
              {loggingOut ? "Logging out..." : "Logout"}
            </button>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-xs !text-slate-400">
              <ShieldCheck size={15} className="!text-emerald-400" />
              HOA Visual Monitor
            </div>

          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes navbarOpen {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-navbar-open {
          animation: navbarOpen 0.25s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-navbar-open {
            animation: none;
          }
        }
      `}</style>

    </header>
  );
}
