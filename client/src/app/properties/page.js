
"use client";

import { useEffect, useMemo, useState } from "react";
import ProtectedLayout from "@/components/ProtectedLayout";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";

import {
  Building2,
  Plus,
  Search,
  MapPin,
  Home,
  Users,
  X,
  RefreshCw,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  House,
  ArrowUpRight,
} from "lucide-react";

const initialForm = {
  propertyNumber: "",
  propertyName: "",
  street: "",
  city: "",
  state: "",
  zipCode: "",
  propertyType: "single_family",
};

const propertyTypeLabels = {
  single_family: "Single Family",
  townhouse: "Townhouse",
  condo: "Condo",
  commercial: "Commercial",
};

export default function PropertiesPage() {
  const { user } = useAuth();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // LOAD PROPERTIES
  const loadProperties = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/properties");

      setProperties(
        Array.isArray(res.data.properties)
          ? res.data.properties
          : []
      );
    } catch (err) {
      console.error("Properties loading error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load properties. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  // SEARCH AND FILTER
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const address = [
        property.address?.street,
        property.address?.city,
        property.address?.state,
        property.address?.zipCode,
      ]
        .filter(Boolean)
        .join(" ");

      const searchableText = [
        property.propertyName,
        property.propertyNumber,
        address,
        property.owner?.fullName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        search.trim().toLowerCase()
      );

      const matchesType =
        typeFilter === "all" ||
        property.propertyType === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [properties, search, typeFilter]);

  // STATISTICS
  const totalProperties = properties.length;

  const assignedProperties = properties.filter(
    (property) => property.owner?.fullName
  ).length;

  const unassignedProperties =
    totalProperties - assignedProperties;

  const propertyTypes = new Set(
    properties.map((property) => property.propertyType)
  ).size;

  // CREATE PROPERTY
  const handleCreate = async (e) => {
    e.preventDefault();

    setCreating(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/properties", {
        propertyNumber: form.propertyNumber.trim(),
        propertyName: form.propertyName.trim(),
        propertyType: form.propertyType,
        address: {
          street: form.street.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          zipCode: form.zipCode.trim(),
        },
      });

      setForm(initialForm);
      setShowForm(false);
      setSuccess("Property successfully created!");

      await loadProperties();
    } catch (err) {
      console.error("Property creation error:", err);

      setError(
        err.response?.data?.errors?.[0]?.msg ||
        err.response?.data?.message ||
        "Failed to create property."
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <ProtectedLayout>
      <div className="space-y-8 pb-12">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl min-h-[260px] shadow-xl">

          <div
            className="absolute inset-0 property-hero-image"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-900/30" />

          <div className="absolute -right-20 -top-20 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl" />

          <div className="relative z-10 p-7 sm:p-10 min-h-[260px] flex flex-col justify-center">

            <div className="flex items-center gap-2 text-emerald-300 text-sm font-bold mb-4">
              <Sparkles size={17} />
              PROPERTY MANAGEMENT
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold !text-white">
              HOA Properties
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-7 !text-slate-200">
              Manage your community properties, explore registered
              homes and keep property information organized in
              one centralized platform.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">

              <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 backdrop-blur-md">
                <House size={17} className="text-emerald-300" />
                <span className="text-sm font-semibold !text-white">
                  Community Properties
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 backdrop-blur-md">
                <CheckCircle2 size={17} className="text-emerald-300" />
                <span className="text-sm font-semibold !text-white">
                  Centralized Records
                </span>
              </div>

            </div>

          </div>
        </section>

        {/* PAGE HEADING */}
        <section className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          <div>
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm mb-2">
              <Building2 size={17} />
              COMMUNITY DIRECTORY
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Property Overview
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Browse and manage registered HOA properties.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={loadProperties}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm shadow-sm hover:bg-slate-50 transition disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            {user?.role === "admin" && (
              <button
                onClick={() => {
                  setShowForm(!showForm);
                  setError("");
                  setSuccess("");
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white font-semibold text-sm shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1"
              >
                {showForm ? <X size={18} /> : <Plus size={18} />}
                {showForm ? "Close Form" : "Add Property"}
              </button>
            )}

          </div>
        </section>

        {/* ALERTS */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 flex items-start justify-between gap-3">
            <span>{error}</span>
            <button
              onClick={() => setError("")}
              className="font-bold"
              aria-label="Dismiss error"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {success && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 flex items-center gap-2">
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        {/* ADD PROPERTY FORM */}
        {showForm && user?.role === "admin" && (
          <section className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden animate-property-enter">

            <div className="bg-gradient-to-r from-slate-950 to-blue-950 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-emerald-500/15 border border-emerald-400/30 rounded-xl flex items-center justify-center">
                  <Building2 className="text-emerald-400" size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold !text-white">
                    Register New Property
                  </h3>
                  <p className="text-xs !text-blue-200 mt-1">
                    Enter the property information below.
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleCreate}
              className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >

              <div>
                <label className="property-label">
                  Property Number *
                </label>
                <input
                  required
                  placeholder="e.g. LOT-101"
                  value={form.propertyNumber}
                  onChange={(e) =>
                    setForm({ ...form, propertyNumber: e.target.value })
                  }
                  className="property-input"
                />
              </div>

              <div>
                <label className="property-label">
                  Property Name *
                </label>
                <input
                  required
                  placeholder="e.g. Green Valley House"
                  value={form.propertyName}
                  onChange={(e) =>
                    setForm({ ...form, propertyName: e.target.value })
                  }
                  className="property-input"
                />
              </div>

              <div>
                <label className="property-label">
                  Property Type *
                </label>
                <div className="relative">
                  <select
                    value={form.propertyType}
                    onChange={(e) =>
                      setForm({ ...form, propertyType: e.target.value })
                    }
                    className="property-input appearance-none pr-10"
                  >
                    <option value="single_family">Single Family</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="condo">Condo</option>
                    <option value="commercial">Commercial</option>
                  </select>
                  <ChevronDown
                    size={17}
                    className="absolute right-3 top-3 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              <div>
                <label className="property-label">
                  Street Address *
                </label>
                <input
                  required
                  placeholder="Enter street address"
                  value={form.street}
                  onChange={(e) =>
                    setForm({ ...form, street: e.target.value })
                  }
                  className="property-input"
                />
              </div>

              <div>
                <label className="property-label">
                  City *
                </label>
                <input
                  required
                  placeholder="Enter city"
                  value={form.city}
                  onChange={(e) =>
                    setForm({ ...form, city: e.target.value })
                  }
                  className="property-input"
                />
              </div>

              <div>
                <label className="property-label">
                  State *
                </label>
                <input
                  required
                  placeholder="Enter state"
                  value={form.state}
                  onChange={(e) =>
                    setForm({ ...form, state: e.target.value })
                  }
                  className="property-input"
                />
              </div>

              <div>
                <label className="property-label">
                  ZIP Code *
                </label>
                <input
                  required
                  placeholder="Enter ZIP code"
                  value={form.zipCode}
                  onChange={(e) =>
                    setForm({ ...form, zipCode: e.target.value })
                  }
                  className="property-input"
                />
              </div>

              <div className="md:col-span-2 lg:col-span-3 flex flex-wrap justify-end gap-3 pt-4 border-t border-slate-100">

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setForm(initialForm);
                  }}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white font-semibold text-sm shadow-lg transition disabled:opacity-50"
                >
                  {creating ? (
                    <>
                      <RefreshCw size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      Save Property
                    </>
                  )}
                </button>

              </div>

            </form>
          </section>
        )}

        {/* STATISTICS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {[
            {
              title: "Total Properties",
              value: totalProperties,
              subtitle: "Registered properties",
              icon: Building2,
              color: "blue",
            },
            {
              title: "Assigned Owners",
              value: assignedProperties,
              subtitle: "Properties with owners",
              icon: Users,
              color: "emerald",
            },
            {
              title: "Unassigned",
              value: unassignedProperties,
              subtitle: "Without assigned owner",
              icon: Home,
              color: "orange",
            },
            {
              title: "Property Types",
              value: propertyTypes,
              subtitle: "Different property categories",
              icon: House,
              color: "purple",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            const iconColors = {
              blue: "bg-blue-100 text-blue-700",
              emerald: "bg-emerald-100 text-emerald-700",
              orange: "bg-orange-100 text-orange-700",
              purple: "bg-purple-100 text-purple-700",
            };

            return (
              <div
                key={item.title}
                style={{ animationDelay: `${index * 100}ms` }}
                className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-property-enter"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-500">
                    {item.title}
                  </p>

                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconColors[item.color]}`}>
                    <Icon size={21} />
                  </div>
                </div>

                <h3 className="text-3xl font-extrabold text-slate-900 mt-4">
                  {loading ? "—" : item.value}
                </h3>

                <p className="text-xs text-slate-400 mt-2">
                  {item.subtitle}
                </p>
              </div>
            );
          })}

        </section>

        {/* SEARCH AND FILTER */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">

          <div className="flex flex-col md:flex-row gap-3">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search by property name, number, address or owner..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              />
            </div>

            <div className="relative md:w-56">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full appearance-none px-4 py-3 pr-10 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 font-medium outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Property Types</option>
                <option value="single_family">Single Family</option>
                <option value="townhouse">Townhouse</option>
                <option value="condo">Condo</option>
                <option value="commercial">Commercial</option>
              </select>

              <ChevronDown
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>

          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mt-4 px-1">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <strong className="text-slate-800">
                {filteredProperties.length}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800">
                {properties.length}
              </strong>{" "}
              properties
            </p>

            {(search || typeFilter !== "all") && (
              <button
                onClick={() => {
                  setSearch("");
                  setTypeFilter("all");
                }}
                className="text-xs text-emerald-700 font-bold hover:underline"
              >
                Clear Filters
              </button>
            )}
          </div>

        </section>

        {/* PROPERTY LIST */}
        <section>

          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Registered Properties
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Explore homes across your HOA community.
              </p>
            </div>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden animate-pulse"
                >
                  <div className="h-44 bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-1/2" />
                    <div className="h-5 bg-slate-200 rounded w-3/4" />
                    <div className="h-4 bg-slate-100 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm">

              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                <Building2 size={30} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                {properties.length === 0
                  ? "No Properties Found"
                  : "No Matching Properties"}
              </h3>

              <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
                {properties.length === 0
                  ? "There are no registered properties available right now."
                  : "Try changing your search or selecting a different property type."}
              </p>

              {properties.length > 0 && (
                <button
                  onClick={() => {
                    setSearch("");
                    setTypeFilter("all");
                  }}
                  className="mt-5 text-emerald-700 font-bold text-sm hover:underline"
                >
                  Clear Search Filters
                </button>
              )}

            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

              {filteredProperties.map((property, index) => {
                const address = [
                  property.address?.street,
                  property.address?.city,
                  property.address?.state,
                  property.address?.zipCode,
                ]
                  .filter(Boolean)
                  .join(", ");

                return (
                  <article
                    key={property._id}
                    style={{ animationDelay: `${index * 90}ms` }}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-emerald-200 transition-all duration-300 animate-property-enter"
                  >

                    {/* PROPERTY IMAGE */}
                    <div className="relative h-48 overflow-hidden property-card-image">

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/10" />

                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-emerald-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow">
                          <Building2 size={14} />
                          {property.propertyNumber || "Property"}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">

                        <span className="text-xs font-semibold text-white bg-slate-950/50 backdrop-blur-md px-3 py-1.5 rounded-lg">
                          {propertyTypeLabels[property.propertyType] ||
                            property.propertyType ||
                            "Property"}
                        </span>

                        <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition">
                          <Home size={21} />
                        </div>

                      </div>
                    </div>

                    {/* PROPERTY DETAILS */}
                    <div className="p-5">

                      <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-700 transition">
                        {property.propertyName || "Unnamed Property"}
                      </h3>

                      <div className="flex items-start gap-2 mt-3 text-slate-500">
                        <MapPin
                          size={17}
                          className="shrink-0 mt-0.5 text-emerald-600"
                        />

                        <p className="text-sm leading-6">
                          {address || "Address not available"}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">

                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                            Property Owner
                          </p>

                          <p className="text-sm font-bold text-slate-800 mt-1 truncate">
                            {property.owner?.fullName || "Unassigned"}
                          </p>
                        </div>

                        <div className="shrink-0 w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                          {property.owner?.fullName ? (
                            <CheckCircle2 size={18} />
                          ) : (
                            <Users size={18} />
                          )}
                        </div>

                      </div>

                      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                        <span>HOA Property Record</span>
                        <ArrowUpRight
                          size={16}
                          className="text-emerald-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                        />
                      </div>

                    </div>
                  </article>
                );
              })}

            </div>
          )}

        </section>

      </div>

      {/* GLOBAL PAGE STYLES */}
      <style jsx global>{`
        .property-hero-image {
          background-image:
            url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85");
          background-size: cover;
          background-position: center;
          animation: propertyHeroZoom 25s ease-in-out infinite alternate;
        }

        .property-card-image {
          background-image:
            linear-gradient(135deg, rgba(15, 23, 42, 0.15), rgba(5, 150, 105, 0.2)),
            url("https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85");
          background-size: cover;
          background-position: center;
        }

        .property-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #334155;
          margin-bottom: 8px;
        }

        .property-input {
          width: 100%;
          padding: 11px 13px;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          background: #f8fafc;
          color: #0f172a;
          font-size: 14px;
          outline: none;
          transition: all 0.2s ease;
        }

        .property-input::placeholder {
          color: #94a3b8;
        }

        .property-input:focus {
          border-color: #10b981;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.12);
        }

        @keyframes propertyHeroZoom {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.1);
          }
        }

        @keyframes propertyEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-property-enter {
          animation: propertyEnter 0.55s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .property-hero-image,
          .animate-property-enter {
            animation: none;
          }
        }
      `}</style>

    </ProtectedLayout>
  );
}
