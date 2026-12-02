
"use client";

import { useEffect, useMemo, useState } from "react";
import ProtectedLayout from "@/components/ProtectedLayout";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import {
  Download,
  Send,
  FileText,
  Search,
  RefreshCw,
  CalendarDays,
  Building2,
  ShieldCheck,
  Clock,
  CircleDollarSign,
  AlertCircle,
  CheckCircle2,
  FileCheck2,
  Sparkles,
} from "lucide-react";

export default function NoticesPage() {
  const { user } = useAuth();

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [issuingId, setIssuingId] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [error, setError] = useState("");

  const loadNotices = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/notices");
      setNotices(res.data.data || []);
    } catch (err) {
      console.error("Notice loading error:", err);
      setError(
        err.response?.data?.message || "Unable to load notices."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotices();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      setIssuingId(id);
      await api.patch(`/notices/${id}/status`, { status });
      await loadNotices();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update notice");
    } finally {
      setIssuingId(null);
    }
  };

  const handleDownloadPdf = async (noticeId, noticeNumber) => {
    try {
      setDownloadingId(noticeId);

      const res = await api.get(`/notices/${noticeId}/pdf`, {
        responseType: "blob",
      });

      const blob = new Blob([res.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `${noticeNumber || "HOA-Notice"}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF download error:", err);
      alert(
        err.response?.data?.message || "PDF download failed"
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const filteredNotices = useMemo(() => {
    return notices.filter((notice) => {
      const matchesFilter =
        filter === "all" || notice.status === filter;

      const searchText = search.toLowerCase();

      const matchesSearch = [
        notice.noticeNumber,
        notice.subject,
        notice.property?.propertyNumber,
        notice.property?.propertyName,
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchText)
      );

      return matchesFilter && matchesSearch;
    });
  }, [notices, filter, search]);

  const stats = {
    total: notices.length,
    issued: notices.filter((n) => n.status === "issued").length,
    draft: notices.filter((n) => n.status === "draft").length,
    fine: notices.reduce(
      (total, n) => total + Number(n.fineAmount || 0),
      0
    ),
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "issued":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "draft":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "paid":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "overdue":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <ProtectedLayout>
      <div className="min-h-screen pb-12">

        {/* Background Decoration */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute -top-32 -right-20 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl" />
          <div className="absolute top-96 -left-32 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        </div>

        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#07152f] via-[#10264b] to-[#064e46] p-7 md:p-10 mb-8 shadow-xl">
          <div className="absolute right-8 top-5 opacity-10">
            <FileText size={180} />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-emerald-400/15 text-emerald-300 border border-emerald-300/20 px-4 py-2 rounded-full text-xs font-bold tracking-wider mb-5">
              <Sparkles size={15} />
              OFFICIAL HOA DOCUMENT CENTER
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              Notices & <span className="text-emerald-400">Citations</span>
            </h1>

            <p className="text-slate-200 max-w-2xl text-sm md:text-base leading-7">
              Manage official HOA violation notices, track cure
              deadlines, review fines and download authorized PDF
              documents.
            </p>

            <div className="flex items-center gap-2 mt-6 text-emerald-300 text-sm">
              <ShieldCheck size={18} />
              Secure Community Compliance Records
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <StatCard
            title="Total Notices"
            value={stats.total}
            icon={FileText}
            color="blue"
          />

          <StatCard
            title="Issued Notices"
            value={stats.issued}
            icon={FileCheck2}
            color="green"
          />

          <StatCard
            title="Draft Notices"
            value={stats.draft}
            icon={Clock}
            color="amber"
          />

          <StatCard
            title="Total Fine Amount"
            value={`$${stats.fine.toLocaleString()}`}
            icon={CircleDollarSign}
            color="purple"
          />
        </div>

        {/* Notice Section */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Section Heading */}
          <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <FileText size={20} />
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  Official HOA Notices
                </h2>
              </div>

              <p className="text-sm text-slate-500">
                View, manage and download your notice records
              </p>
            </div>

            <button
              onClick={loadNotices}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition font-semibold text-sm disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh Data
            </button>
          </div>

          {/* Search & Filters */}
          <div className="p-5 bg-slate-50/70 border-b border-slate-100 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

            <div className="relative w-full md:max-w-md">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search notice, property or subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["all", "draft", "issued", "paid", "overdue"].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                      filter === status
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                        : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
                    }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Notice List */}
          <div className="p-5 md:p-6">

            {loading ? (
              <div className="py-16 flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin" />
                <p className="text-slate-500 mt-4 font-medium">
                  Loading official notices...
                </p>
              </div>
            ) : error ? (
              <div className="py-14 text-center">
                <AlertCircle
                  size={40}
                  className="mx-auto text-red-500 mb-3"
                />
                <h3 className="text-lg font-bold text-slate-900">
                  Unable to load notices
                </h3>
                <p className="text-slate-500 text-sm mt-2">
                  {error}
                </p>
                <button
                  onClick={loadNotices}
                  className="mt-5 bg-emerald-600 text-white px-5 py-2 rounded-lg"
                >
                  Try Again
                </button>
              </div>
            ) : filteredNotices.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <FileText
                    size={38}
                    className="text-emerald-500"
                  />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  No Notices Found
                </h3>

                <p className="text-slate-500 text-sm mt-2">
                  {search || filter !== "all"
                    ? "Try changing your search or filter."
                    : "Official HOA notices will appear here once generated."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {filteredNotices.map((n, index) => (
                  <div
                    key={n._id}
                    style={{ animationDelay: `${index * 80}ms` }}
                    className="group border border-slate-200 rounded-2xl p-5 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-300 animate-[fadeInUp_0.5s_ease-out_both]"
                  >
                    {/* Card Top */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10264b] to-[#087d68] text-white flex items-center justify-center shadow-md">
                          <FileText size={23} />
                        </div>

                        <div>
                          <p className="text-xs text-slate-500 font-semibold">
                            NOTICE NUMBER
                          </p>
                          <h3 className="font-extrabold text-slate-900">
                            {n.noticeNumber || "N/A"}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-extrabold border ${getStatusStyle(n.status)}`}
                      >
                        {n.status || "Unknown"}
                      </span>
                    </div>

                    {/* Subject */}
                    <div className="mt-5">
                      <p className="text-xs text-slate-500 font-semibold mb-1">
                        NOTICE SUBJECT
                      </p>

                      <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition">
                        {n.subject || "HOA Violation Notice"}
                      </h4>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-3 mt-5">

                      <div className="bg-slate-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                          <Building2 size={14} />
                          Property
                        </div>

                        <p className="font-bold text-slate-800 text-sm">
                          {n.property?.propertyNumber || "N/A"}
                        </p>

                        <p className="text-xs text-slate-500 mt-1 truncate">
                          {n.property?.propertyName || "Property"}
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                          <CircleDollarSign size={14} />
                          Fine Amount
                        </div>

                        <p className="font-bold text-emerald-700 text-lg">
                          ${Number(n.fineAmount || 0).toLocaleString()}
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                          <CalendarDays size={14} />
                          Due Date
                        </div>

                        <p className="font-bold text-slate-800 text-sm">
                          {formatDate(n.dueDate)}
                        </p>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                          <Clock size={14} />
                          Created
                        </div>

                        <p className="font-bold text-slate-800 text-sm">
                          {formatDate(n.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-slate-100">

                      <button
                        onClick={() =>
                          handleDownloadPdf(n._id, n.noticeNumber)
                        }
                        disabled={downloadingId === n._id}
                        className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 bg-[#10264b] hover:bg-[#173967] text-white px-4 py-3 rounded-xl text-sm font-bold transition disabled:opacity-50"
                      >
                        {downloadingId === n._id ? (
                          <RefreshCw size={16} className="animate-spin" />
                        ) : (
                          <Download size={16} />
                        )}

                        {downloadingId === n._id
                          ? "Downloading..."
                          : "Download PDF"}
                      </button>

                      {["admin", "board_member"].includes(user?.role) &&
                        n.status === "draft" && (
                          <button
                            onClick={() =>
                              handleStatusChange(n._id, "issued")
                            }
                            disabled={issuingId === n._id}
                            className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl text-sm font-bold transition disabled:opacity-50"
                          >
                            {issuingId === n._id ? (
                              <RefreshCw
                                size={16}
                                className="animate-spin"
                              />
                            ) : (
                              <Send size={16} />
                            )}

                            {issuingId === n._id
                              ? "Issuing..."
                              : "Issue Notice"}
                          </button>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {!loading && !error && notices.length > 0 && (
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">
              <span>
                Showing {filteredNotices.length} of {notices.length} notices
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} className="text-emerald-600" />
                HOA Secure Document Management
              </span>
            </div>
          )}
        </div>
      </div>
    </ProtectedLayout>
  );
}

function StatCard({ title, value, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">
            {title}
          </p>

          <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
            {value}
          </h3>
        </div>

        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}
        >
          <Icon size={24} />
        </div>
      </div>

      <div className="h-1 w-0 group-hover:w-full bg-emerald-500 rounded-full mt-5 transition-all duration-500" />
    </div>
  );
}
