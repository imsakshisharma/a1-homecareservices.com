"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, Printer, Mail, MapPin, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { InquiryAppointmentForm } from "@/components/shared/InquiryAppointmentForm";
import { useDesign } from "@/components/shared/DesignContext";
import { OFFICE_LOCATIONS, SERVICES, SITE_CONFIG } from "@/data/siteConfig";

function ContactFormWithParams() {
  const { design } = useDesign();
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");
  const serviceParam = searchParams.get("service");
  const officeParam = searchParams.get("office");

  const defaultMode = modeParam === "general" ? "general" : "appointment";
  const matchedService =
    SERVICES.find((s) => s.title === serviceParam)?.title || SERVICES[0].title;
  const matchedOffice =
    OFFICE_LOCATIONS.find((o) => o.name === officeParam)?.name ||
    OFFICE_LOCATIONS[0].name;

  return (
    <InquiryAppointmentForm
      key={`${defaultMode}-${matchedService}-${matchedOffice}`}
      variant={design === "A" ? "v1" : "v2"}
      defaultMode={defaultMode}
      defaultService={matchedService}
      defaultOffice={matchedOffice}
    />
  );
}

export default function ContactPage() {
  const { design } = useDesign();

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
            Contact &amp; Appointment Requests
          </p>
          <h1
            className={`text-4xl sm:text-5xl font-bold text-[#0A224E] ${
              design === "A" ? "font-editorial" : "font-extrabold"
            }`}
          >
            Let&apos;s Talk About Care for Your Loved One
          </h1>
          <p className="text-lg text-[#4A5568] leading-relaxed">
            Schedule a free, no-obligation in-home assessment or send a general
            question directly to our care coordination desk.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <Suspense fallback={<div className="p-8 text-sm">Loading form...</div>}>
            <ContactFormWithParams />
          </Suspense>
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div
            className={`p-7 space-y-5 ${
              design === "A"
                ? "rounded-2xl bg-[#0A224E] text-white"
                : "rounded-3xl border border-[#DCE3EE] bg-[#F3F6FA] text-[#0F1D36]"
            }`}
          >
            <h2
              className={`text-2xl font-bold ${
                design === "A" ? "font-editorial text-white" : "text-[#0A224E]"
              }`}
            >
              Official Contact Information
            </h2>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#FF6A00]" />
                <span>
                  <strong>Phone:</strong>{" "}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className={`underline font-semibold ${
                      design === "B" ? "text-[#1A3E7A]" : ""
                    }`}
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Printer
                  className={`w-4 h-4 ${
                    design === "A" ? "text-[#FFA95E]" : "text-[#1A3E7A]"
                  }`}
                />
                <span>
                  <strong>Fax:</strong> {SITE_CONFIG.contact.fax}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail
                  className={`w-4 h-4 ${
                    design === "A" ? "text-[#FFA95E]" : "text-[#1A3E7A]"
                  }`}
                />
                <span>
                  <strong>Email:</strong>{" "}
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className={`underline font-semibold ${
                      design === "B" ? "text-[#1A3E7A]" : ""
                    }`}
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </span>
              </p>
            </div>

            <div
              className={`border-t pt-4 space-y-3 ${
                design === "A" ? "border-white/15" : "border-[#DCE3EE]"
              }`}
            >
              {OFFICE_LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className={`flex items-start gap-2.5 text-xs ${
                    design === "B"
                      ? "rounded-2xl bg-white border border-[#E5EAF3] p-3.5"
                      : ""
                  }`}
                >
                  <MapPin className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                  <div>
                    <p
                      className={`font-semibold ${
                        design === "A" ? "text-white" : "text-[#0A224E]"
                      }`}
                    >
                      {loc.name}
                    </p>
                    <p className={design === "A" ? "text-white/80" : "text-[#4A5568]"}>
                      {loc.street}, {loc.cityStateZip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`border border-[#DCE3EE] bg-white p-6 space-y-2 ${
              design === "A" ? "rounded-2xl" : "rounded-3xl"
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A224E]">
              <ShieldCheck className="w-5 h-5 text-[#FF6A00]" />
              What Happens After You Submit?
            </div>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              Our Chicago &amp; Homewood care coordination team calls you during
              your chosen window to listen to your situation, outline hourly or
              daily care options, and arrange a complimentary in-home visit if
              you would like to proceed.
            </p>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}
