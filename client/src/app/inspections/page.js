
"use client";

import { useEffect, useState, useCallback } from "react";
import ProtectedLayout from "@/components/ProtectedLayout";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import {
  ClipboardCheck,
  Plus,
  RefreshCw,
  CalendarDays,
  User,
  MapPin,
  Play,
  CheckCircle2,
  XCircle,
  Loader2
} from "lucide-react";

export default function InspectionsPage() {
  const { user } = useAuth();

  const [inspections, setInspections] = useState([]);
  const [properties, setProperties] = useState([]);
  const [inspectors, setInspectors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    propertyId: "",
    inspectorId: "",
    scheduledDate: "",
    inspectionType: "routine",
    notes: ""
  });

  const isAdmin = user?.role === "admin";
  const isBoard = user?.role === "board_member";
  const isInspector = user?.role === "inspector";

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      let inspectionRequest;

      if (isInspector) {
        inspectionRequest = api.get("/inspections/my");
      } else {
        inspectionRequest = api.get("/inspections");
      }

      const requests = [inspectionRequest];

      if (isAdmin || isBoard) {
        requests.push(api.get("/properties"));
      }

      if (isAdmin) {
        requests.push(api.get("/users?role=inspector"));
      }

      const responses = await Promise.all(requests);

      const inspectionData =
        responses[0].data.data ||
        responses[0].data.inspections ||
        [];

      setInspections(
        Array.isArray(inspectionData) ? inspectionData : []
      );

      let responseIndex = 1;

      if (isAdmin || isBoard) {
        const propertyResponse = responses[responseIndex++];

        const propertyData =
          propertyResponse.data.data?.properties ||
          propertyResponse.data.properties ||
          propertyResponse.data.data ||
          [];

        setProperties(
          Array.isArray(propertyData) ? propertyData : []
        );
      }

      if (isAdmin) {
        const inspectorResponse = responses[responseIndex];

        const inspectorData =
          inspectorResponse.data.data?.users ||
          inspectorResponse.data.users ||
          [];

        setInspectors(
          Array.isArray(inspectorData) ? inspectorData : []
        );
      }
    } catch (err) {
      console.error("Inspection loading error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load inspection details."
      );
    } finally {
      setLoading(false);
    }
  }, [isAdmin, isBoard, isInspector]);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user, loadData]);

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!form.propertyId || !form.inspectorId) {
      alert("Please select property and inspector.");
      return;
    }

    setSaving(true);

    try {
      await api.post("/inspections", {
        propertyId: form.propertyId,
        inspectorId: form.inspectorId,
        scheduledDate: new Date(
          `${form.scheduledDate}T12:00:00`
        ).toISOString(),
        inspectionType: form.inspectionType,
        notes: form.notes
      });

      alert("Inspection scheduled successfully!");

      setShowForm(false);

      setForm({
        propertyId: "",
        inspectorId: "",
        scheduledDate: "",
        inspectionType: "routine",
        notes: ""
      });

      await loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to schedule inspection."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStartInspection = async (id) => {
    setUpdatingId(id);

    try {
      await api.patch(`/inspections/${id}/start`);

      alert("Inspection started successfully!");

      await loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to start inspection."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCompleteInspection = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to mark this inspection as completed?"
    );

    if (!confirmed) return;

    setUpdatingId(id);

    try {
      await api.patch(`/inspections/${id}/complete`, {
        findings: "Inspection completed successfully.",
        result: "compliant",
        checklist: [],
        evidenceImages: []
      });

      alert("Inspection completed successfully!");

      await loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to complete inspection."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCancelInspection = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this inspection?"
    );

    if (!confirmed) return;

    setUpdatingId(id);

    try {
      await api.patch(`/inspections/${id}/cancel`);

      alert("Inspection cancelled successfully!");

      await loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to cancel inspection."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      scheduled: "bg-blue-50 text-blue-700 border-blue-200",
      in_progress: "bg-amber-50 text-amber-700 border-amber-200",
      completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
      cancelled: "bg-red-50 text-red-700 border-red-200"
    };

    return styles[status] || "bg-slate-100 text-slate-700";
  };

  const stats = {
    total: inspections.length,
    scheduled: inspections.filter(
      (i) => i.status === "scheduled"
    ).length,
    inProgress: inspections.filter(
      (i) => i.status === "in_progress"
    ).length,
    completed: inspections.filter(
      (i) => i.status === "completed"
    ).length
  };

  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

        {/* HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-widest mb-2">
              <ClipboardCheck size={16} />
              Property Management
            </div>

            <h1 className="text-3xl font-extrabold text-slate-900">
              Property Inspections
            </h1>

            <p className="text-slate-500 mt-2">
              Schedule, manage and monitor community property inspections.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadData}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            {isAdmin && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"
              >
                <Plus size={18} />
                Schedule Inspection
              </button>
            )}
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Inspections",
              value: stats.total,
              icon: ClipboardCheck,
              color: "blue"
            },
            {
              label: "Scheduled",
              value: stats.scheduled,
              icon: CalendarDays,
              color: "indigo"
            },
            {
              label: "In Progress",
              value: stats.inProgress,
              icon: Play,
              color: "amber"
            },
            {
              label: "Completed",
              value: stats.completed,
              icon: CheckCircle2,
              color: "emerald"
            }
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {stat.label}
                    </p>

                    <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 bg-${stat.color}-50`}>
                    <Icon
                      size={23}
                      className={`text-${stat.color}-600`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* SCHEDULE FORM */}
        {showForm && isAdmin && (
          <form
            onSubmit={handleCreate}
            className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Schedule New Inspection
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Select Property
                </label>

                <select
                  required
                  value={form.propertyId}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      propertyId: e.target.value
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="">Choose Property</option>

                  {properties.map((property) => (
                    <option
                      key={property._id}
                      value={property._id}
                    >
                      {property.propertyNumber} - {property.propertyName || property.address?.street || "Property"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Assign Inspector
                </label>

                <select
                  required
                  value={form.inspectorId}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      inspectorId: e.target.value
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="">Choose Inspector</option>

                  {inspectors.map((inspector) => (
                    <option
                      key={inspector._id}
                      value={inspector._id}
                    >
                      {inspector.fullName} ({inspector.email})
                    </option>
                  ))}
                </select>

                {inspectors.length === 0 && (
                  <p className="mt-1 text-xs text-amber-600">
                    No inspectors found. Add an inspector account first.
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Scheduled Date
                </label>

                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={form.scheduledDate}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      scheduledDate: e.target.value
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Inspection Type
                </label>

                <select
                  value={form.inspectionType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      inspectionType: e.target.value
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="routine">Routine</option>
                  <option value="follow_up">Follow-up</option>
                  <option value="complaint">Complaint Based</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Notes
                </label>

                <textarea
                  rows={3}
                  placeholder="Add inspection instructions or notes..."
                  value={form.notes}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      notes: e.target.value
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || inspectors.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {saving && <Loader2 size={16} className="animate-spin" />}
                {saving ? "Scheduling..." : "Save Inspection"}
              </button>
            </div>
          </form>
        )}

        {/* INSPECTIONS LIST */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Inspections
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                {inspections.length} inspection records found
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-16 text-slate-500">
              <Loader2 className="animate-spin mr-2" size={20} />
              Loading inspections...
            </div>
          ) : inspections.length === 0 ? (
            <div className="py-16 text-center">
              <ClipboardCheck
                size={40}
                className="mx-auto text-slate-300 mb-3"
              />

              <h3 className="font-bold text-slate-800">
                No Inspections Found
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Inspection records will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {inspections.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-5 p-5 transition hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="rounded-xl bg-emerald-50 p-2">
                        <ClipboardCheck
                          size={21}
                          className="text-emerald-600"
                        />
                      </div>

                      <h3 className="font-bold text-slate-900">
                        {item.property?.propertyNumber || "Property"} —{" "}
                        {item.property?.propertyName || "Property Inspection"}
                      </h3>

                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold uppercase ${getStatusStyle(item.status)}`}
                      >
                        {(item.status || "scheduled").replace("_", " ")}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={15} />
                        {item.scheduledDate
                          ? new Date(item.scheduledDate).toLocaleDateString()
                          : "Date unavailable"}
                      </span>

                      <span className="flex items-center gap-1">
                        <User size={15} />
                        {item.inspector?.fullName || "Inspector not assigned"}
                      </span>

                      <span className="flex items-center gap-1">
                        <MapPin size={15} />
                        {item.property?.address?.street || "Property address"}
                      </span>
                    </div>

                    <p className="mt-2 text-xs font-medium text-slate-500">
                      Type:{" "}
                      <span className="capitalize">
                        {(item.inspectionType || "routine").replace("_", " ")}
                      </span>
                    </p>

                    {item.notes && (
                      <p className="mt-2 text-sm text-slate-500">
                        {item.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["admin", "inspector"].includes(user?.role) &&
                      item.status === "scheduled" && (
                        <button
                          onClick={() => handleStartInspection(item._id)}
                          disabled={updatingId === item._id}
                          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                          <Play size={15} />
                          Start Inspection
                        </button>
                      )}

                    {["admin", "inspector"].includes(user?.role) &&
                      item.status === "in_progress" && (
                        <button
                          onClick={() => handleCompleteInspection(item._id)}
                          disabled={updatingId === item._id}
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          <CheckCircle2 size={16} />
                          Mark Completed
                        </button>
                      )}

                    {["admin", "board_member"].includes(user?.role) &&
                      !["completed", "cancelled"].includes(item.status) && (
                        <button
                          onClick={() => handleCancelInspection(item._id)}
                          disabled={updatingId === item._id}
                          className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                        >
                          <XCircle size={16} />
                          Cancel
                        </button>
                      )}

                    {updatingId === item._id && (
                      <Loader2
                        size={18}
                        className="animate-spin text-slate-500 self-center"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
          <strong>Workflow:</strong> Scheduled → In Progress → Completed.
          Inspectors can manage their assigned inspections. Admins can manage all inspections.
        </div>
      </div>
    </ProtectedLayout>
  );
}
