
import Link from "next/link";

import {
  FiShield,
  FiArrowRight,
  FiCheckCircle,
  FiHome,
  FiCpu,
  FiClipboard,
  FiFileText,
  FiBarChart2,
  FiUsers,
  FiCalendar,
  FiLock,
  FiCamera,
  FiEye,
  FiCheck,
  FiMapPin,
  FiMail,
  FiGithub,
  FiLayers,
  FiActivity,
  FiChevronRight,
  FiZap
} from "react-icons/fi";

const features = [
  {
    icon: FiHome,
    title: "Property Management",
    description:
      "Keep property information organized and accessible through a centralized management workspace.",
    color: "blue"
  },
  {
    icon: FiCpu,
    title: "AI-Powered Detection",
    description:
      "Analyze property images to help identify potential lawn, vehicle and other bylaw violations.",
    color: "teal"
  },
  {
    icon: FiClipboard,
    title: "Violation Tracking",
    description:
      "Create, review and manage violation records with clear status tracking and supporting evidence.",
    color: "violet"
  },
  {
    icon: FiCalendar,
    title: "Inspection Management",
    description:
      "Organize property inspections and maintain structured records of community compliance activities.",
    color: "orange"
  },
  {
    icon: FiFileText,
    title: "PDF Notice Generation",
    description:
      "Generate professional violation notices with descriptions and relevant photo evidence.",
    color: "blue"
  },
  {
    icon: FiBarChart2,
    title: "Management Dashboard",
    description:
      "Get a centralized overview of community properties, inspections and violation activity.",
    color: "teal"
  }
];

const workflow = [
  {
    number: "01",
    icon: FiCamera,
    title: "Upload Property Images",
    description:
      "Inspectors upload property photographs for AI-assisted analysis."
  },
  {
    number: "02",
    icon: FiCpu,
    title: "AI-Assisted Analysis",
    description:
      "The system analyzes images and highlights potential bylaw violations."
  },
  {
    number: "03",
    icon: FiEye,
    title: "Human Review",
    description:
      "Authorized staff review, verify and confirm detected issues before action."
  },
  {
    number: "04",
    icon: FiFileText,
    title: "Generate Notices",
    description:
      "Generate a structured PDF notice for confirmed violations."
  }
];

const roles = [
  {
    icon: FiShield,
    title: "Administrator",
    description: "Manage users, properties and platform operations."
  },
  {
    icon: FiClipboard,
    title: "Inspector",
    description: "Upload property images and review potential violations."
  },
  {
    icon: FiUsers,
    title: "Board Member",
    description: "Access relevant community information and reports."
  },
  {
    icon: FiHome,
    title: "Homeowner",
    description: "Access relevant property and violation information."
  }
];

const footerLinks = {
  platform: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "User Roles", href: "#roles" },
    { label: "About", href: "#about" }
  ],
  account: [
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/register" },
    { label: "Get Started", href: "/register" }
  ]
};

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-teal-500 text-white shadow-lg shadow-blue-900/20 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
              <FiShield size={23} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-wide text-slate-900">
                HOA MONITOR
              </h1>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-slate-500">
                SMART COMMUNITY MANAGEMENT
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {[
              ["Home", "#home"],
              ["Features", "#features"],
              ["How It Works", "#how-it-works"],
              ["About", "#about"]
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-blue-700"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className="hoa-button flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 hover:shadow-blue-900/30"
            >
              Get Started <FiArrowRight />
            </Link>
          </div>

        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="hoa-hero relative overflow-hidden bg-[#101B35] text-white"
      >
        <div className="hoa-orb hoa-orb-one" />
        <div className="hoa-orb hoa-orb-two" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-28">

          {/* HERO CONTENT */}
          <div className="hoa-fade-up relative z-10">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-sm text-teal-200">
              <FiZap className="text-teal-300" />
              AI-Powered HOA Compliance Platform
            </div>

            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Smarter Community Management
              <span className="hoa-gradient-text block">
                Starts Here.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Simplify property management, analyze property images,
              monitor potential bylaw violations and organize
              inspections with one centralized platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="hoa-button group flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-7 py-4 font-semibold text-white shadow-xl shadow-blue-950/30 hover:shadow-teal-500/20"
              >
                Get Started
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="#features"
                className="hoa-button rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Explore Features
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-slate-300">
              {[
                "AI-assisted analysis",
                "Human verification",
                "Secure role-based access"
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <FiCheckCircle className="text-teal-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="hoa-fade-up hoa-float relative z-10">
            <div className="hoa-dashboard-glow absolute -inset-5 rounded-3xl blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white p-5 shadow-2xl sm:p-7">

              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-teal-500 text-white">
                    <FiShield size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      HOA Dashboard
                    </h3>
                    <p className="text-xs text-slate-500">
                      Community Management Overview
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-teal-500" />
                  Platform Preview
                </span>
              </div>

              {/* DASHBOARD CARDS */}
              <div className="grid grid-cols-2 gap-3 py-6">
                {[
                  { label: "Properties", value: "Management", icon: FiHome },
                  { label: "Violations", value: "Monitoring", icon: FiClipboard },
                  { label: "Inspections", value: "Scheduling", icon: FiCalendar },
                  { label: "Notices", value: "Documentation", icon: FiFileText }
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50/50"
                    >
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                        <Icon size={20} />
                      </div>

                      <p className="text-sm font-bold text-slate-800">
                        {item.value}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* WORKFLOW PREVIEW */}
              <div className="rounded-xl bg-[#101B35] p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Compliance Workflow</p>
                    <p className="mt-1 text-xs text-slate-400">
                      From image analysis to human review
                    </p>
                  </div>

                  <FiActivity size={25} className="text-teal-300" />
                </div>

                <div className="mt-6 flex items-center justify-between gap-2">
                  {[
                    { icon: FiCamera, label: "Upload" },
                    { icon: FiCpu, label: "AI Analysis" },
                    { icon: FiEye, label: "Review" },
                    { icon: FiFileText, label: "Notice" }
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.label} className="flex flex-1 flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                          <Icon size={19} />
                        </div>

                        <span className="mt-2 text-center text-[10px] text-slate-300">
                          {item.label}
                        </span>

                        {index !== 3 && (
                          <div className="hidden" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] text-slate-400">
                Illustrative product interface
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="border-b border-slate-100 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-9 sm:grid-cols-3 lg:px-8">
          {[
            {
              icon: FiLock,
              title: "Role-Based Access",
              desc: "Structured access for different users"
            },
            {
              icon: FiEye,
              title: "Human Verification",
              desc: "Review AI findings before confirmation"
            },
            {
              icon: FiLayers,
              title: "Centralized Workflow",
              desc: "Manage operations in one workspace"
            }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-center justify-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="hoa-section mx-auto max-w-7xl px-5 py-24 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Platform Features
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything You Need to Manage Your Community
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            Bring property management, AI-assisted monitoring,
            inspections and violation documentation together
            in one organized experience.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="hoa-feature-card group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-teal-100 text-blue-800 transition duration-300 group-hover:scale-110 group-hover:from-blue-700 group-hover:to-teal-500 group-hover:text-white">
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

                <Link
                  href="/register"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:gap-3 hover:text-teal-700"
                >
                  Get Started <FiArrowRight />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-[#101B35] py-24 text-white"
      >
        <div className="hoa-orb hoa-orb-three" />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-300">
              Our Workflow
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              From Property Image to Action
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              A structured process that combines AI-assisted analysis
              with human verification and documentation.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="hoa-workflow-card relative rounded-2xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-extrabold text-blue-300/30">
                      {step.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/30 to-teal-500/30 text-teal-300">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3 className="mt-7 text-lg font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {step.description}
                  </p>

                  {index !== 3 && (
                    <FiChevronRight className="absolute -right-4 top-1/2 z-10 hidden text-teal-300 lg:block" size={25} />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-teal-300/20 bg-teal-300/10 p-6 text-center">
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <FiShield className="text-2xl text-teal-300" />
              <p className="text-sm leading-7 text-slate-200">
                <strong className="text-white">Human-in-the-loop approach:</strong>{" "}
                AI findings are intended for human review before a violation is confirmed and a notice is issued.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* USER ROLES */}
      <section id="roles" className="hoa-section bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              Designed for Every Role
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              One Platform, Different Responsibilities
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              Role-based access helps users work with the information
              and tools relevant to their responsibilities.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role) => {
              const Icon = role.icon;

              return (
                <div
                  key={role.title}
                  className="hoa-feature-card rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 font-bold text-slate-900">
                    {role.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {role.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="hoa-section mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8">

        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            About HOA Monitor
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            Making Community Compliance More Organized
          </h2>

          <p className="mt-6 leading-8 text-slate-500">
            HOA Bylaw Violation Visual Monitor is designed to help
            community management teams organize property information,
            review potential violations and manage compliance workflows.
          </p>

          <p className="mt-4 leading-8 text-slate-500">
            By combining image-based AI analysis with human review,
            the platform supports a more structured approach to
            identifying, documenting and managing potential
            bylaw violations.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "AI-assisted property image analysis",
              "Human-reviewed violation records",
              "Centralized property information",
              "Structured PDF notice generation"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                <FiCheckCircle className="shrink-0 text-teal-600" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-blue-200/60 to-teal-200/60 blur-2xl" />

          <div className="relative rounded-3xl bg-gradient-to-br from-[#101B35] to-[#1d3b67] p-8 text-white shadow-2xl sm:p-12">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-300">
              <FiShield size={34} />
            </div>

            <h3 className="mt-8 text-2xl font-bold">
              Better Visibility. Smarter Workflows.
            </h3>

            <p className="mt-4 leading-8 text-slate-300">
              Keep essential community management activities
              connected through one centralized workspace.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-4">
              {[
                { icon: FiHome, label: "Properties" },
                { icon: FiCpu, label: "AI Analysis" },
                { icon: FiClipboard, label: "Violations" },
                { icon: FiFileText, label: "Notices" }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <Icon className="shrink-0 text-teal-300" size={21} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </section>

      {/* CTA */}
      <section className="px-5 pb-24 lg:px-8">
        <div className="hoa-cta relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-800 via-blue-700 to-teal-700 px-6 py-16 text-center text-white sm:px-12">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <FiShield size={27} />
            </div>

           
<h2 className="mt-7 text-3xl font-extrabold sm:text-4xl">
  Ready to Simplify Your HOA Management?
</h2>

<p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
  Get started with a centralized platform for property
  management, inspections and bylaw compliance monitoring.
</p>

<div className="mt-9 flex flex-wrap justify-center gap-4">
  <Link
    href="/register"
    className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold !text-blue-950 shadow-lg shadow-blue-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl active:scale-95"
  >
    <span className="!text-blue-950">Create Your Account</span>
    <FiArrowRight className="!text-blue-950 transition-transform duration-300 group-hover:translate-x-2" />
  </Link>

  <Link
    href="/login"
    className="inline-flex items-center justify-center rounded-xl border-2 border-white/70 bg-blue-950/20 px-7 py-4 font-semibold !text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:!text-blue-950 active:scale-95"
  >
    <span>Existing User? Sign In</span>
  </Link>
</div>

          </div>

        </div>
      </section>

      {/* PREMIUM FOOTER */}
      <footer className="bg-[#0B1429] text-white">

        {/* FOOTER MAIN */}
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

          {/* BRAND */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-teal-500">
                <FiShield size={23} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold tracking-wide">
                  HOA MONITOR
                </h3>
                <p className="text-[10px] tracking-[0.15em] text-slate-400">
                  SMART COMMUNITY MANAGEMENT
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-slate-400">
              AI-assisted HOA bylaw violation monitoring,
              property management and organized community compliance
              workflows in one platform.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300">
                <FiCpu />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300">
                <FiShield />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300">
                <FiActivity />
              </span>
            </div>
          </div>

          {/* PLATFORM LINKS */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">
              Platform
            </h4>

            <ul className="mt-6 space-y-4">
              {footerLinks.platform.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-teal-300"
                  >
                    <FiChevronRight className="text-teal-500 opacity-0 transition duration-200 group-hover:translate-x-1 group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ACCOUNT LINKS */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">
              Account
            </h4>

            <ul className="mt-6 space-y-4">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-teal-300"
                  >
                    <FiChevronRight className="text-teal-500 opacity-0 transition duration-200 group-hover:translate-x-1 group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PLATFORM HIGHLIGHTS */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">
              What We Offer
            </h4>

            <ul className="mt-6 space-y-4">
              {[
                "AI-assisted image analysis",
                "Violation review workflow",
                "Property management",
                "Inspection tracking",
                "PDF notice generation"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-slate-400">
                  <FiCheckCircle className="shrink-0 text-teal-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:text-left lg:px-8">

            <p className="text-xs text-slate-500">
  © 2026 HOA Monitor. All rights reserved.
</p>

            <p className="text-xs text-slate-500">
              Built for smarter community management.
            </p>

            <Link
              href="#home"
              className="group flex items-center gap-2 text-xs font-semibold text-slate-300 transition hover:text-teal-300"
            >
              Back to Top
              <FiArrowRight className="-rotate-90 transition-transform group-hover:-translate-y-1" />
            </Link>

          </div>
        </div>

      </footer>

    </main>
  );
}
