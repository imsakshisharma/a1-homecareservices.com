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
            ? "bg-[#F4F9FB] border-b border-[#DCE7ED] py-14"
            : "bg-gradient-to-r from-[#F4F9FB] to-[#FFF7F2] border-b border-[#DCE7ED] py-14"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4 animate-fade-up">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF7F32]">
            Our Locations
          </p>
          <h1
            className={`text-4xl sm:text-5xl font-bold text-[#014E66] ${
              design === "A" ? "font-editorial" : "font-extrabold"
            }`}
          >
            Serving Families Across Two Chicagoland Offices
          </h1>
          <p className="text-lg text-[#50485B] leading-relaxed">
            Reach our Homewood headquarters or expanded South Chicagoland
            office using our official direct phone line, fax, and email
            support desk.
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
                      ? "bg-[#014E66] text-white shadow-sm"
                      : "bg-[#F4F9FB] text-[#014E66] border border-[#DCE7ED] hover:border-[#0083A9]"
                  }`}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>

          <Reveal>
            <div className="rounded-3xl border border-[#DCE7ED] bg-white p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-full bg-[#FFF7F2] border border-[#FF7F32]/30 px-3.5 py-1 text-xs font-bold text-[#E06319]">
                  {activeOffice.badge}
                </span>
                <h2 className="text-3xl font-extrabold text-[#014E66]">
                  {activeOffice.name}
                </h2>
                <p className="text-sm text-[#50485B] leading-relaxed">
                  {activeOffice.notes}
                </p>

                <div className="rounded-2xl bg-[#F4F9FB] p-5 space-y-3 text-sm">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#FF7F32] mt-0.5 shrink-0" />
                    <span>
                      <strong>Address:</strong> {activeOffice.street},{" "}
                      {activeOffice.cityStateZip}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#0083A9] shrink-0" />
                    <span>
                      <strong>Phone:</strong>{" "}
                      <a
                        href={`tel:+1${activeOffice.phone.replace(/\D/g, "")}`}
                        className="font-bold text-[#0083A9]"
                      >
                        {activeOffice.phone}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Printer className="w-4 h-4 text-[#0083A9] shrink-0" />
                    <span>
                      <strong>Fax:</strong> {activeOffice.fax}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#0083A9] shrink-0" />
                    <span>
                      <strong>Email:</strong>{" "}
                      <a
                        href={`mailto:${activeOffice.email}`}
                        className="font-bold text-[#0083A9]"
                      >
                        {activeOffice.email}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#FF7F32] mt-0.5 shrink-0" />
                    <span>
                      <strong>Hours:</strong> {activeOffice.hours}
                    </span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="rounded-2xl border border-[#DCE7ED] bg-[#FAFCFD] p-6">
                  <h3 className="text-base font-bold text-[#014E66] mb-3">
                    Primary Towns & Neighborhoods Served
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {activeOffice.serviceAreas.map((town) => (
                      <div
                        key={town}
                        className="flex items-center gap-2 rounded-xl bg-white border border-[#E2EDF2] px-3 py-2 text-xs font-semibold text-[#1B2A34]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#0083A9] shrink-0" />
                        {town}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact?mode=appointment"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF7F32] hover:bg-[#E06319] px-6 py-3 text-sm font-bold text-white transition-colors"
                  >
                    Book In-Home Assessment
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-full border border-[#014E66] px-6 py-3 text-sm font-bold text-[#014E66] hover:bg-[#F4F9FB] transition-colors"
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
              <article className="h-full rounded-2xl border border-[#DCE7ED] bg-white p-7 sm:p-9 shadow-sm flex flex-col justify-between space-y-6 hover-lift">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        loc.isPrimary
                          ? "bg-[#014E66] text-white"
                          : "bg-[#FFF7F2] text-[#E06319] border border-[#FF7F32]/30"
                      }`}
                    >
                      {loc.badge}
                    </span>
                    {loc.isPlaceholder && (
                      <span className="text-[11px] font-semibold text-[#50485B]">
                        Editable SOW Slot
                      </span>
                    )}
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#014E66]">
                    {loc.name}
                  </h2>

                  <div className="rounded-xl bg-[#F4F9FB] border border-[#E2EDF2] p-4 space-y-2.5 text-sm text-[#1B2A34]">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#FF7F32] mt-0.5 shrink-0" />
                      <span>
                        <strong>Address:</strong> {loc.street}, {loc.cityStateZip}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#0083A9] shrink-0" />
                      <span>
                        <strong>Phone:</strong>{" "}
                        <a
                          href={`tel:+1${loc.phone.replace(/\D/g, "")}`}
                          className="text-[#0083A9] font-semibold hover:underline"
                        >
                          {loc.phone}
                        </a>
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Printer className="w-4 h-4 text-[#0083A9] shrink-0" />
                      <span>
                        <strong>Fax:</strong> {loc.fax}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#0083A9] shrink-0" />
                      <span>
                        <strong>Email:</strong>{" "}
                        <a
                          href={`mailto:${loc.email}`}
                          className="text-[#0083A9] font-semibold hover:underline"
                        >
                          {loc.email}
                        </a>
                      </span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#FF7F32] mt-0.5 shrink-0" />
                      <span>
                        <strong>Hours:</strong> {loc.hours}
                      </span>
                    </p>
                  </div>

                  <p className="text-sm text-[#50485B] leading-relaxed">
                    {loc.notes}
                  </p>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#014E66] mb-2.5">
                      Communities Served From This Office
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {loc.serviceAreas.map((town) => (
                        <span
                          key={town}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#DCE7ED] bg-[#FAFCFD] px-2.5 py-1 text-xs font-medium text-[#1B2A34]"
                        >
                          <Check className="w-3 h-3 text-[#0083A9]" />
                          {town}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6EEF2] flex flex-wrap gap-3">
                  <Link
                    href="/contact?mode=appointment"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF7F32] hover:bg-[#E06319] px-5 py-2.5 text-sm font-bold text-white transition-colors"
                  >
                    Schedule In-Home Visit
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#014E66]/25 px-5 py-2.5 text-sm font-semibold text-[#014E66] hover:bg-[#F4F9FB] transition-colors"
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
