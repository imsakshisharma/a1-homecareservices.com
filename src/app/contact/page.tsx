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

  const defaultMode = modeParam === "general" ? "general" : "appointment";
  const matchedService =
    SERVICES.find((s) => s.title === serviceParam)?.title || SERVICES[0].title;

  return (
    <InquiryAppointmentForm
      key={`${defaultMode}-${matchedService}`}
      variant={design === "A" ? "v1" : "v2"}
      defaultMode={defaultMode}
      defaultService={matchedService}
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
            ? "bg-[#F4F9FB] border-b border-[#DCE7ED] py-14"
            : "bg-gradient-to-r from-[#F4F9FB] to-[#FFF7F2] border-b border-[#DCE7ED] py-14"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4 animate-fade-up">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF7F32]">
            Contact & Appointment Requests
          </p>
          <h1
            className={`text-4xl sm:text-5xl font-bold text-[#014E66] ${
              design === "A" ? "font-editorial" : "font-extrabold"
            }`}
          >
            Let&apos;s Talk About Care for Your Loved One
          </h1>
          <p className="text-lg text-[#50485B] leading-relaxed">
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
                ? "rounded-2xl bg-[#014E66] text-white"
                : "rounded-3xl border border-[#DCE7ED] bg-[#F4F9FB] text-[#1B2A34]"
            }`}
          >
            <h2
              className={`text-2xl font-bold ${
                design === "A" ? "font-editorial text-white" : "text-[#014E66]"
              }`}
            >
              Official Contact Information
            </h2>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#FF7F32]" />
                <span>
                  <strong>Phone:</strong>{" "}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className={`underline font-semibold ${
                      design === "B" ? "text-[#0083A9]" : ""
                    }`}
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Printer
                  className={`w-4 h-4 ${
                    design === "A" ? "text-[#7FE6EE]" : "text-[#0083A9]"
                  }`}
                />
                <span>
                  <strong>Fax:</strong> {SITE_CONFIG.contact.fax}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail
                  className={`w-4 h-4 ${
                    design === "A" ? "text-[#7FE6EE]" : "text-[#0083A9]"
                  }`}
                />
                <span>
                  <strong>Email:</strong>{" "}
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className={`underline font-semibold ${
                      design === "B" ? "text-[#0083A9]" : ""
                    }`}
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </span>
              </p>
            </div>

            <div
              className={`border-t pt-4 space-y-3 ${
                design === "A" ? "border-white/15" : "border-[#DCE7ED]"
              }`}
            >
              {OFFICE_LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className={`flex items-start gap-2.5 text-xs ${
                    design === "B"
                      ? "rounded-2xl bg-white border border-[#E2EDF2] p-3.5"
                      : ""
                  }`}
                >
                  <MapPin className="w-4 h-4 text-[#FF7F32] mt-0.5 shrink-0" />
                  <div>
                    <p
                      className={`font-semibold ${
                        design === "A" ? "text-white" : "text-[#014E66]"
                      }`}
                    >
                      {loc.name}
                    </p>
                    <p className={design === "A" ? "text-white/80" : "text-[#50485B]"}>
                      {loc.street}, {loc.cityStateZip}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`border border-[#DCE7ED] bg-white p-6 space-y-2 ${
              design === "A" ? "rounded-2xl" : "rounded-3xl"
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[#014E66]">
              <ShieldCheck className="w-5 h-5 text-[#0083A9]" />
              What Happens After You Submit?
            </div>
            <p className="text-sm text-[#50485B] leading-relaxed">
              Our Homewood coordinator calls you during your chosen window to
              listen to your situation, outline hourly or daily care options,
              and arrange a complimentary in-home visit if you would like to
              proceed.
            </p>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}
