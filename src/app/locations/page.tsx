"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Printer, Mail, Clock, ArrowRight, Check } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Reveal } from "@/components/shared/Reveal";
import { useDesign } from "@/components/shared/DesignContext";
import { OFFICE_LOCATIONS } from "@/data/siteConfig";

export default function LocationsPage() {
  const { design } = useDesign();
  const [activeId, setActiveId] = useState(OFFICE_LOCATIONS[0].id);
  const activeOffice =
    OFFICE_LOCATIONS.find((l) => l.id === activeId) || OFFICE_LOCATIONS[0];

  return (
    <SiteShell>
      <section
        className={
          design === "A"
            ? "bg-[#F3F6FA] border-b border-[#DCE3EE] py-14"
            : "bg-gradient-to-r from-[#F3F6FA] to-[#FFF6EE] border-b border-[#DCE3EE] py-14"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4 animate-fade-up">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF6A00]">
            Our Locations
          </p>
          <h1
            className={`text-4xl sm:text-5xl font-bold text-[#0A224E] ${
              design === "A" ? "font-editorial" : "font-extrabold"
            }`}
          >
            Serving Families Across Two Chicagoland Offices
          </h1>
          <p className="text-lg text-[#4A5568] leading-relaxed">
            Reach our Chicago headquarters or Homewood branch office using our
            official direct phone line, fax, and email support desk.
          </p>
        </div>
      </section>

      {design === "B" ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
          <div className="flex flex-wrap gap-3">
            {OFFICE_LOCATIONS.map((loc) => {
              const active = loc.id === activeOffice.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveId(loc.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0A224E] text-white shadow-sm"
                      : "bg-[#F3F6FA] text-[#0A224E] border border-[#DCE3EE] hover:border-[#1A3E7A]"
                  }`}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>

          <Reveal>
            <div className="rounded-3xl border border-[#DCE3EE] bg-white p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-full bg-[#FFF6EE] border border-[#FF6A00]/30 px-3.5 py-1 text-xs font-bold text-[#D95200]">
                  {activeOffice.badge}
                </span>
                <h2 className="text-3xl font-extrabold text-[#0A224E]">
                  {activeOffice.name}
                </h2>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {activeOffice.notes}
                </p>

                <div className="rounded-2xl bg-[#F3F6FA] p-5 space-y-3 text-sm">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                    <span>
                      <strong>Address:</strong> {activeOffice.street},{" "}
                      {activeOffice.cityStateZip}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#1A3E7A] shrink-0" />
                    <span>
                      <strong>Phone:</strong>{" "}
                      <a
                        href={`tel:+1${activeOffice.phone.replace(/\D/g, "")}`}
                        className="font-bold text-[#1A3E7A]"
                      >
                        {activeOffice.phone}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Printer className="w-4 h-4 text-[#1A3E7A] shrink-0" />
                    <span>
                      <strong>Fax:</strong> {activeOffice.fax}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#1A3E7A] shrink-0" />
                    <span>
                      <strong>Email:</strong>{" "}
                      <a
                        href={`mailto:${activeOffice.email}`}
                        className="font-bold text-[#1A3E7A]"
                      >
                        {activeOffice.email}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                    <span>
                      <strong>Hours:</strong> {activeOffice.hours}
                    </span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="rounded-2xl border border-[#DCE3EE] bg-[#F8FAFC] p-6">
                  <h3 className="text-base font-bold text-[#0A224E] mb-3">
                    Primary Towns &amp; Neighborhoods Served
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {activeOffice.serviceAreas.map((town) => (
                      <div
                        key={town}
                        className="flex items-center gap-2 rounded-xl bg-white border border-[#E5EAF3] px-3 py-2 text-xs font-semibold text-[#0F1D36]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                        {town}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact?mode=appointment"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF6A00] hover:bg-[#D95200] px-6 py-3 text-sm font-bold text-white transition-colors"
                  >
                    Book In-Home Assessment
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0A224E] px-6 py-3 text-sm font-bold text-[#0A224E] hover:bg-[#F3F6FA] transition-colors"
                  >
                    Caregiver Careers Here
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      ) : (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {OFFICE_LOCATIONS.map((loc) => (
            <Reveal key={loc.id}>
              <article className="h-full rounded-2xl border border-[#DCE3EE] bg-white p-7 sm:p-9 shadow-sm flex flex-col justify-between space-y-6 hover-lift">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        loc.isPrimary
                          ? "bg-[#0A224E] text-white"
                          : "bg-[#FFF6EE] text-[#D95200] border border-[#FF6A00]/30"
                      }`}
                    >
                      {loc.badge}
                    </span>
                    {loc.isPlaceholder && (
                      <span className="text-[11px] font-semibold text-[#4A5568]">
                        Street Address Pending Confirmation
                      </span>
                    )}
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0A224E]">
                    {loc.name}
                  </h2>

                  <div className="rounded-xl bg-[#F3F6FA] border border-[#E5EAF3] p-4 space-y-2.5 text-sm text-[#0F1D36]">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                      <span>
                        <strong>Address:</strong> {loc.street}, {loc.cityStateZip}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#1A3E7A] shrink-0" />
                      <span>
                        <strong>Phone:</strong>{" "}
                        <a
                          href={`tel:+1${loc.phone.replace(/\D/g, "")}`}
                          className="text-[#1A3E7A] font-semibold hover:underline"
                        >
                          {loc.phone}
                        </a>
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Printer className="w-4 h-4 text-[#1A3E7A] shrink-0" />
                      <span>
                        <strong>Fax:</strong> {loc.fax}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#1A3E7A] shrink-0" />
                      <span>
                        <strong>Email:</strong>{" "}
                        <a
                          href={`mailto:${loc.email}`}
                          className="text-[#1A3E7A] font-semibold hover:underline"
                        >
                          {loc.email}
                        </a>
                      </span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                      <span>
                        <strong>Hours:</strong> {loc.hours}
                      </span>
                    </p>
                  </div>

                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    {loc.notes}
                  </p>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0A224E] mb-2.5">
                      Communities Served From This Office
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {loc.serviceAreas.map((town) => (
                        <span
                          key={town}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#DCE3EE] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#0F1D36]"
                        >
                          <Check className="w-3 h-3 text-[#FF6A00]" />
                          {town}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EAEFF6] flex flex-wrap gap-3">
                  <Link
                    href="/contact?mode=appointment"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF6A00] hover:bg-[#D95200] px-5 py-2.5 text-sm font-bold text-white transition-colors"
                  >
                    Schedule In-Home Visit
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0A224E]/25 px-5 py-2.5 text-sm font-semibold text-[#0A224E] hover:bg-[#F3F6FA] transition-colors"
                  >
                    Apply at This Office
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </section>
      )}
    </SiteShell>
  );
}
