
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProtectedLayout from "@/components/ProtectedLayout";
import api from "@/services/api";
import {
  House,
  ShieldCheck,
  Sparkles,
  ScanLine,
  UploadCloud,
  MapPin,
  Camera,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  Image as ImageIcon,
  Trash2,
  ClipboardCheck,
} from "lucide-react";

export default function NewViolationPage() {
  const router = useRouter();

  const [properties, setProperties] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const [form, setForm] = useState({
    property: "",
    category: "",
    description: "",
    location: "",
    severity: "medium",
  });

  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [runAiImmediately, setRunAiImmediately] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Load properties and categories
  useEffect(() => {
    const loadData = async () => {
      try {
        const [propRes, catRes] = await Promise.all([
          api.get("/properties"),
          api.get("/categories?status=active"),
        ]);

        setProperties(propRes.data.properties || []);
        setCategories(catRes.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load properties and categories."
        );
      } finally {
        setLoadingData(false);
      }
    };

    loadData();
  }, []);

  // Generate image previews
  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (selectedFiles.length > 5) {
      setError("You can upload a maximum of 5 images.");
      setFiles(selectedFiles.slice(0, 5));
      e.target.value = "";
      return;
    }

    const validFiles = selectedFiles.filter((file) =>
      ["image/jpeg", "image/png", "image/webp"].includes(file.type)
    );

    if (validFiles.length !== selectedFiles.length) {
      setError("Only JPG, PNG and WEBP images are allowed.");
    } else {
      setError("");
    }

    setFiles(validFiles);
    e.target.value = "";
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.property || !form.category) {
      setError("Please select a property and bylaw category.");
      return;
    }

    if (form.description.trim().length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    setSubmitting(true);

    try {
      const fd = new FormData();

      fd.append("property", form.property);
      fd.append("category", form.category);
      fd.append("description", form.description);
      fd.append("location", form.location);
      fd.append("severity", form.severity);

      files.forEach((file) => {
        fd.append("evidenceImages", file);
      });

      const res = await api.post("/violations", fd, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const createdViolation = res.data.data;

      if (runAiImmediately && files.length > 0) {
        try {
          const aiFd = new FormData();
          aiFd.append("evidenceImage", files[0]);

          await api.post(
            `/ai/analyze/${createdViolation._id}`,
            aiFd,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          );
        } catch (aiError) {
          console.error("AI analysis failed:", aiError);

          alert(
            "Violation reported successfully, but AI analysis could not be completed. You can try again from the violation details page."
          );
        }
      }

      router.push(`/violations/${createdViolation._id}`);
    } catch (err) {
      setError(
        err.response?.data?.errors?.[0]?.msg ||
          err.response?.data?.message ||
          "Failed to report violation. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedProperty = properties.find(
    (p) => p._id === form.property
  );

  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-[#f4f7fb] -mx-4 -mt-6 px-4 py-8 sm:-mx-6 sm:px-6 lg:px-8">

        <div className="max-w-7xl mx-auto">

          {/* Back navigation */}
          <Link
            href="/violations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-600 transition mb-6"
          >
            <ArrowLeft size={17} />
            Back to Violations
          </Link>

          {/* Page heading */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold tracking-[0.18em] uppercase mb-3">
              <Sparkles size={16} />
              HOA Compliance Center
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102044]">
              Report a Property Violation
            </h1>

            <p className="text-slate-500 mt-2 max-w-2xl">
              Submit property evidence and let Gemini Vision AI assist
              with the initial evaluation. Every report remains subject
              to human review.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.45fr] gap-7 items-start">

            {/* LEFT INFORMATION PANEL */}
            <div className="space-y-6">

              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07152f] via-[#10264b] to-[#075c55] p-7 sm:p-8 text-white shadow-xl">

                {/* Decorative circles */}
                <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-white/10" />
                <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full border border-white/10" />

                <div className="relative z-10">

                  <div className="inline-flex items-center gap-2 bg-emerald-400/15 border border-emerald-300/20 text-emerald-300 px-3 py-2 rounded-full text-xs font-bold">
                    <ShieldCheck size={15} />
                    SMART HOA MONITORING
                  </div>

                  <h2 className="text-3xl font-extrabold leading-tight mt-7">
                    Keep Your
                    <span className="block text-emerald-400">
                      Community
                    </span>
                    Compliant.
                  </h2>

                  <p className="text-blue-100/80 text-sm leading-7 mt-4">
                    Report concerns, upload evidence and simplify
                    community compliance with AI-assisted monitoring.
                  </p>

                  {/* House illustration */}
                  <div className="relative mt-9 mb-7">

                    <div className="absolute inset-0 bg-emerald-400/10 blur-3xl rounded-full" />

                    <div className="relative h-52 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center overflow-hidden">

                      <div className="absolute bottom-0 left-0 right-0 h-12 bg-emerald-400/10" />

                      <div className="relative flex flex-col items-center">

                        <div className="relative">
                          <House
                            size={142}
                            strokeWidth={1.1}
                            className="text-emerald-300 drop-shadow-lg"
                          />

                          <div className="absolute top-[52%] left-[43%]">
                            <div className="w-7 h-12 rounded-t-md border border-emerald-200/50 bg-emerald-400/20" />
                          </div>
                        </div>

                        <div className="w-48 h-1.5 rounded-full bg-emerald-300/40 mt-1" />
                      </div>

                      {/* Scanning animation */}
                      <div className="absolute left-0 right-0 h-[2px] bg-emerald-300 shadow-[0_0_15px_3px_rgba(52,211,153,0.6)] animate-[scan_3s_ease-in-out_infinite]" />

                      <div className="absolute top-4 right-4 flex items-center gap-2 text-emerald-300 text-[10px] font-bold tracking-wider">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        AI SCANNING
                      </div>
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="space-y-4">

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-400/15 flex items-center justify-center text-emerald-300">
                        <Camera size={19} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Upload Evidence</p>
                        <p className="text-xs text-blue-100/60">
                          Add up to 5 property photos
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-400/15 flex items-center justify-center text-emerald-300">
                        <ScanLine size={19} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">AI-Assisted Analysis</p>
                        <p className="text-xs text-blue-100/60">
                          Gemini Vision evaluates the primary image
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-400/15 flex items-center justify-center text-emerald-300">
                        <ClipboardCheck size={19} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Human Verification</p>
                        <p className="text-xs text-blue-100/60">
                          Authorized staff review the report
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Security information */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck size={21} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#102044]">
                      Secure Reporting
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 leading-6">
                      Your submitted report is handled through the
                      authorized HOA monitoring system.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT FORM PANEL */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_12px_45px_rgba(15,35,70,0.07)] overflow-hidden">

              <div className="bg-gradient-to-r from-[#0b1c3d] to-[#132e55] px-6 sm:px-8 py-6 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-400/15 flex items-center justify-center text-emerald-300">
                    <ClipboardCheck size={23} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">
                      Violation Details
                    </h2>
                    <p className="text-xs text-blue-100/70 mt-1">
                      Complete the information below
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 space-y-6"
              >

                {error && (
                  <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
                    <AlertCircle size={19} className="shrink-0 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}

                {/* Property */}
                <div>
                  <label className="block text-sm font-bold text-[#102044] mb-2">
                    Select Property <span className="text-red-500">*</span>
                  </label>

                  <select
                    required
                    disabled={loadingData}
                    value={form.property}
                    onChange={(e) =>
                      setForm({ ...form, property: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                  >
                    <option value="">
                      {loadingData
                        ? "Loading properties..."
                        : "-- Select Property --"}
                    </option>

                    {properties.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.propertyNumber} - {p.propertyName}
                        {p.address?.street
                          ? ` (${p.address.street})`
                          : ""}
                      </option>
                    ))}
                  </select>

                  {selectedProperty && (
                    <div className="mt-3 flex items-start gap-2 bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm text-emerald-800">
                      <MapPin size={17} className="shrink-0 mt-0.5" />
                      <span>
                        {selectedProperty.address?.street},{" "}
                        {selectedProperty.address?.city},{" "}
                        {selectedProperty.address?.state}
                      </span>
                    </div>
                  )}

                  {!loadingData && properties.length === 0 && (
                    <p className="text-xs text-amber-600 mt-2">
                      No properties are available for your account.
                    </p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-bold text-[#102044] mb-2">
                    Bylaw Category <span className="text-red-500">*</span>
                  </label>

                  <select
                    required
                    disabled={loadingData}
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                  >
                    <option value="">-- Select Category --</option>

                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.categoryName}
                      </option>
                    ))}
                  </select>

                  {!loadingData && categories.length === 0 && (
                    <p className="text-xs text-amber-600 mt-2">
                      No active categories found.
                    </p>
                  )}
                </div>

                {/* Severity and location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-bold text-[#102044] mb-2">
                      Severity
                    </label>

                    <select
                      value={form.severity}
                      onChange={(e) =>
                        setForm({ ...form, severity: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#102044] mb-2">
                      Specific Location
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. Front lawn / Driveway"
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    />
                  </div>

                </div>

                {/* Description */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-bold text-[#102044]">
                      Violation Description{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <span className="text-xs text-slate-400">
                      {form.description.length} characters
                    </span>
                  </div>

                  <textarea
                    required
                    minLength={10}
                    rows={4}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Describe the observed bylaw violation in detail..."
                    className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  />

                  <p className="text-xs text-slate-400 mt-2">
                    Minimum 10 characters required.
                  </p>
                </div>

                {/* Image Upload */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-bold text-[#102044]">
                      Evidence Photos
                    </label>
                    <span className="text-xs font-semibold text-emerald-600">
                      {files.length}/5 Images
                    </span>
                  </div>

                  <label className="group flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50 hover:bg-emerald-50/50 rounded-2xl p-7 cursor-pointer transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <UploadCloud size={28} />
                    </div>

                    <p className="font-bold text-[#102044] mt-4 text-sm">
                      Click to upload evidence images
                    </p>

                    <p className="text-xs text-slate-400 mt-2 text-center">
                      JPG, PNG or WEBP · Maximum 5 images
                    </p>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      disabled={files.length >= 5}
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {/* Image previews */}
                  {previews.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                      {previews.map((src, index) => (
                        <div
                          key={`${src}-${index}`}
                          className="relative group rounded-xl overflow-hidden border border-slate-200"
                        >
                          <img
                            src={src}
                            alt={`Evidence ${index + 1}`}
                            className="w-full h-28 object-cover"
                          />

                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
                              aria-label={`Remove image ${index + 1}`}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>

                          <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-black/60 px-2 py-1 rounded">
                            Image {index + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* AI Option */}
                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4">

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={runAiImmediately}
                      onChange={(e) =>
                        setRunAiImmediately(e.target.checked)
                      }
                      className="w-5 h-5 mt-0.5 accent-emerald-600"
                    />

                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-[#102044]">
                          Enable Gemini Vision AI
                        </span>

                        <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-1 rounded-full">
                          AI POWERED
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 leading-5 mt-1">
                        Automatically analyze the first uploaded image
                        after submitting the violation report.
                      </p>
                    </div>

                    <Sparkles
                      size={22}
                      className="text-emerald-600 shrink-0"
                    />
                  </label>

                  {runAiImmediately && files.length === 0 && (
                    <p className="text-xs text-amber-700 mt-3 ml-8">
                      Upload at least one image to run AI analysis.
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting || loadingData}
                  className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Submitting Report...
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={20} />
                      Submit Violation Report
                      <CheckCircle2
                        size={19}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-400">
                  By submitting, you confirm that the information
                  provided is accurate to the best of your knowledge.
                </p>

              </form>
            </div>
          </div>

          {/* Bottom note */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={15} className="text-emerald-600" />
            HOA Visual Monitor · Smart Community Management
          </div>

        </div>

        <style jsx>{`
          @keyframes scan {
            0%, 100% {
              top: 15%;
              opacity: 0.3;
            }
            50% {
              top: 85%;
              opacity: 1;
            }
          }
        `}</style>

      </div>
    </ProtectedLayout>
  );
}
