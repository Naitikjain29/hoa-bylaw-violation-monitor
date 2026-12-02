
"use client";

import { useEffect, useState, useCallback } from "react";
import ProtectedLayout from "@/components/ProtectedLayout";
import api from "@/services/api";
import {
  Plus,
  Tags,
  RefreshCw,
  X,
  AlertCircle,
  CheckCircle2,
  IndianRupee,
  CalendarDays,
} from "lucide-react";

const initialForm = {
  categoryName: "",
  description: "",
  defaultFineAmount: 100,
  cureDays: 7,
  status: "active",
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState(initialForm);

  // FETCH CATEGORIES
  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/categories");

      // Supports different common API response structures
      const responseData = res.data?.data;

      const categoryList = Array.isArray(responseData)
        ? responseData
        : responseData?.categories ||
          res.data?.categories ||
          [];

      setCategories(categoryList);
    } catch (err) {
      console.error("Fetch categories error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to fetch categories. Please try again."
      );

      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  // FORM INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // CREATE CATEGORY
  const handleCreate = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.categoryName.trim() || !form.description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(form.defaultFineAmount) < 0 || Number(form.cureDays) < 1) {
      setError("Please enter valid fine amount and cure days.");
      return;
    }

    setSaving(true);

    try {
      await api.post("/categories", {
        categoryName: form.categoryName.trim(),
        description: form.description.trim(),
        defaultFineAmount: Number(form.defaultFineAmount),
        cureDays: Number(form.cureDays),
        status: form.status,
      });

      setSuccess("Category created successfully!");
      setForm(initialForm);
      setShowForm(false);

      await loadCategories();
    } catch (err) {
      console.error("Create category error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to create category. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="rounded-lg bg-emerald-100 p-2">
                <Tags className="h-5 w-5 text-emerald-700" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Bylaw Management
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Bylaw Categories
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage community rules, default fines and cure periods.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadCategories}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>

            <button
              onClick={() => {
                setShowForm(!showForm);
                setError("");
                setSuccess("");
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              {showForm ? (
                <X className="h-4 w-4" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              {showForm ? "Close" : "Add Category"}
            </button>
          </div>
        </div>

        {/* ALERTS */}
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            {success}
          </div>
        )}

        {/* SUMMARY */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            title="Total Categories"
            value={categories.length}
            icon={<Tags className="h-5 w-5" />}
            color="blue"
          />

          <SummaryCard
            title="Active Categories"
            value={categories.filter((c) => c.status === "active").length}
            icon={<CheckCircle2 className="h-5 w-5" />}
            color="green"
          />

          <SummaryCard
            title="Inactive Categories"
            value={categories.filter((c) => c.status === "inactive").length}
            icon={<AlertCircle className="h-5 w-5" />}
            color="red"
          />
        </div>

        {/* CREATE FORM */}
        {showForm && (
          <form
            onSubmit={handleCreate}
            className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2 className="mb-5 text-lg font-bold text-slate-900">
              Create New Category
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Category Name *
                </label>
                <input
                  name="categoryName"
                  value={form.categoryName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Overgrown Lawn"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Default Fine Amount *
                </label>
                <input
                  type="number"
                  name="defaultFineAmount"
                  min="0"
                  value={form.defaultFineAmount}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Cure Period (Days) *
                </label>
                <input
                  type="number"
                  name="cureDays"
                  min="1"
                  value={form.cureDays}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Status
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe the community bylaw and violation guidelines..."
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Create Category"}
              </button>
            </div>
          </form>
        )}

        {/* CATEGORY LIST */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Categories
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {categories.length} categories found
              </p>
            </div>
            <Tags className="h-5 w-5 text-slate-400" />
          </div>

          {loading ? (
            <div className="py-16 text-center text-sm text-slate-500">
              <RefreshCw className="mx-auto mb-3 h-7 w-7 animate-spin text-emerald-600" />
              Loading categories...
            </div>
          ) : categories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center">
              <Tags className="mx-auto mb-3 h-10 w-10 text-slate-300" />
              <h3 className="font-semibold text-slate-800">
                No categories found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Create your first bylaw category to get started.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-4 text-sm font-semibold text-emerald-700 hover:underline"
              >
                + Add Category
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {categories.map((cat) => (
                <div
                  key={cat._id}
                  className="group rounded-xl border border-slate-200 p-5 transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                        cat.status === "inactive"
                          ? "bg-red-50 text-red-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {cat.status || "active"}
                    </span>

                    <Tags className="h-5 w-5 text-slate-400 transition group-hover:text-emerald-600" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {cat.categoryName || "Untitled Category"}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                    {cat.description || "No description available."}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                    <div className="rounded-lg bg-slate-50 p-3">
                      <div className="mb-1 flex items-center gap-1 text-xs text-slate-500">
                        <IndianRupee className="h-3.5 w-3.5" />
                        Default Fine
                      </div>
                      <p className="font-bold text-slate-900">
                        ${Number(cat.defaultFineAmount || 0).toLocaleString()}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-3">
                      <div className="mb-1 flex items-center gap-1 text-xs text-slate-500">
                        <CalendarDays className="h-3.5 w-3.5" />
                        Cure Period
                      </div>
                      <p className="font-bold text-slate-900">
                        {cat.cureDays ?? 7} Days
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedLayout>
  );
}

function SummaryCard({ title, value, icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-lg p-2 ${styles[color]}`}>
          {icon}
        </div>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
