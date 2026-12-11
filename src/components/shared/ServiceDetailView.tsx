"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Reveal } from "@/components/shared/Reveal";
import { useDesign } from "@/components/shared/DesignContext";
import { SERVICES, SITE_CONFIG, type ServiceItem } from "@/data/siteConfig";

interface ServiceDetailViewProps {
  service: ServiceItem;
}

const AGENCY_ASSURANCES = [
  "Flexible and fast scheduling",
  "Regular quality assurance check-ins",
  "Thorough care management and family support",
  "Dedicated, thoroughly vetted local care team",
];

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const { design } = useDesign();
  const radius = design === "A" ? "rounded-2xl" : "rounded-3xl";

  return (
    <SiteShell>
      {/* WordPress Single-Service Page Banner */}
      <section
        className={
          design === "A"
            ? "bg-[#F4F9FB] border-b border-[#DCE7ED] py-12"
            : "bg-gradient-to-r from-[#F4F9FB] to-[#FFF7F2] border-b border-[#DCE7ED] py-12"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 animate-fade-up">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#50485B]"
          >
            <Link href="/" className="hover:text-[#0083A9]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/services" className="hover:text-[#0083A9]">
              Our Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-[#014E66]">
              {service.title}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              {/* <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7F2] border border-[#FF7F32]/30 px-3 py-1 text-xs font-bold text-[#E06319]">
                <Clock className="w-3.5 h-3.5" />
                {service.scheduleNote}
              </span> */}
              <h1
                className={`text-3xl sm:text-5xl font-bold text-[#014E66] pt-1 ${
                  design === "A" ? "font-editorial" : "font-extrabold"
                }`}
              >
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#50485B]">
                {service.tagline}
              </p>
            </div>

            <Link
              href={`/contact?mode=appointment&service=${encodeURIComponent(
                service.title
              )}`}
              className={`inline-flex items-center gap-2 bg-[#FF7F32] hover:bg-[#E06319] px-6 py-3.5 text-sm font-bold text-white shrink-0 transition-colors ${
                design === "A" ? "rounded-xl" : "rounded-full"
              }`}
            >
              Request Free Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WordPress Template 2-Column Single Service Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-10">
          <Reveal>
            <div
              className={`overflow-hidden border border-[#DCE7ED] bg-white shadow-sm ${radius}`}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[280px] sm:h-[380px] object-cover"
              />
            </div>
          </Reveal>

          <Reveal className="space-y-4">
            <h2
              className={`text-2xl sm:text-3xl font-bold text-[#014E66] ${
                design === "A" ? "font-editorial" : "font-extrabold"
              }`}
            >
              {service.title} for Your Loved One
            </h2>
            <p className="text-base text-[#50485B] leading-relaxed">
              {service.summary}
            </p>
            <div
              className={`border border-[#DCE7ED] bg-[#F4F9FB] p-5 ${
                design === "A" ? "rounded-xl" : "rounded-2xl"
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#0083A9]">
                Who This Service Is Ideal For
              </p>
              <p className="text-sm text-[#1B2A34] mt-1.5 font-medium">
                {service.idealFor}
              </p>
            </div>
          </Reveal>

          {/* "We are here to help when you need us" block from WordPress template */}
          <Reveal className="space-y-4">
            <h3
              className={`text-xl sm:text-2xl font-bold text-[#014E66] ${
                design === "A" ? "font-editorial" : ""
              }`}
            >
              We Are Here to Help When You Need Us
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AGENCY_ASSURANCES.map((item) => (
                <div
                  key={item}
                  className={`flex items-center gap-3 border border-[#DCE7ED] bg-white p-4 ${
                    design === "A" ? "rounded-xl" : "rounded-2xl"
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0083A9] shrink-0" />
                  <span className="text-sm font-semibold text-[#1B2A34]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* "Providing [Service]" Checklist */}
          <Reveal
            className={`border border-[#DCE7ED] bg-white p-6 sm:p-8 space-y-5 ${radius}`}
          >
            <h3
              className={`text-xl sm:text-2xl font-bold text-[#014E66] ${
                design === "A" ? "font-editorial" : ""
              }`}
            >
              What Our {service.title} Plan Includes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.highlights.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#1B2A34]"
                >
                  <Check className="w-4 h-4 text-[#FF7F32] mt-0.5 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right Sticky WordPress Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div
            className={`border border-[#DCE7ED] bg-white p-6 shadow-sm ${radius}`}
          >
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#014E66] mb-4">
              Care Services
            </h3>
            <ul className="space-y-1.5">
              {SERVICES.map((item) => {
                const isCurrent = item.slug === service.slug;
                return (
                  <li key={item.id}>
                    <Link
                      href={`/services/${item.slug}`}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                        isCurrent
                          ? "bg-[#014E66] text-white font-semibold"
                          : "text-[#1B2A34] hover:bg-[#F4F9FB] hover:text-[#0083A9]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={`bg-[#014E66] text-white p-7 space-y-4 ${radius}`}>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7FE6EE]">
              <ShieldCheck className="w-4 h-4" />
              24/7 Care Coordinators
            </div>
            <h3
              className={`text-2xl font-bold ${
                design === "A" ? "font-editorial" : ""
              }`}
            >
              Have Questions?
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              Your local Homewood care coordination team is ready to answer
              questions and design a personalized care schedule that fits your
              loved one.
            </p>
            <div className="space-y-2.5 pt-2">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className={`w-full inline-flex items-center justify-center gap-2 bg-white text-[#014E66] hover:bg-[#F4F9FB] px-4 py-3 text-sm font-bold transition-colors ${
                  design === "A" ? "rounded-xl" : "rounded-full"
                }`}
              >
                <Phone className="w-4 h-4 text-[#FF7F32]" />
                Call {SITE_CONFIG.contact.phone}
              </a>
              <Link
                href={`/contact?mode=appointment&service=${encodeURIComponent(
                  service.title
                )}`}
                className={`w-full inline-flex items-center justify-center gap-2 bg-[#FF7F32] hover:bg-[#E06319] px-4 py-3 text-sm font-bold text-white transition-colors ${
                  design === "A" ? "rounded-xl" : "rounded-full"
                }`}
              >
                Contact Us Today
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}
