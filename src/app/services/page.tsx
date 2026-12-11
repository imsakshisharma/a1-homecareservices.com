"use client";

import Link from "next/link";
import { ArrowRight, Phone, CalendarCheck } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Reveal } from "@/components/shared/Reveal";
import { useDesign } from "@/components/shared/DesignContext";
import { SERVICES, SITE_CONFIG } from "@/data/siteConfig";

export default function ServicesPage() {
  const { design } = useDesign();
  const cardRadius = design === "A" ? "rounded-2xl" : "rounded-3xl";

  return (
    <SiteShell>
      {/* WordPress-aligned Services Page Banner */}
      <section
        className={
          design === "A"
            ? "bg-[#F4F9FB] border-b border-[#DCE7ED] py-14"
            : "bg-gradient-to-r from-[#F4F9FB] to-[#FFF7F2] border-b border-[#DCE7ED] py-14"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3 animate-fade-up">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF7F32]">
              Our Services
            </p>
            <h1
              className={`text-4xl sm:text-5xl font-bold text-[#014E66] leading-tight ${
                design === "A" ? "font-editorial" : "font-extrabold"
              }`}
            >
              Home Care Services
            </h1>
            <p className="text-lg text-[#50485B] leading-relaxed">
              Would you rather stay at home than go into a health care facility
              or nursing home? Explore each individualized service below and
              click any card to view full details.
            </p>
          </div>

          <Link
            href="/contact?mode=appointment"
            className={`inline-flex items-center gap-2 bg-[#FF7F32] hover:bg-[#E06319] px-6 py-3.5 text-sm font-bold text-white shrink-0 transition-colors ${
              design === "A" ? "rounded-xl" : "rounded-full"
            }`}
          >
            <CalendarCheck className="w-4 h-4" />
            Request Free Assessment
          </Link>
        </div>
      </section>

      {/* Clean Image Cards Grid for All Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((svc, idx) => (
            <Reveal key={svc.id} delayMs={idx * 60}>
              <article
                className={`group h-full ${cardRadius} border border-[#DCE7ED] bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-[#0083A9] hover-lift flex flex-col`}
              >
                <Link
                  href={`/services/${svc.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-[#F4F9FB]"
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 text-[11px] font-bold shadow-sm ${
                      design === "A"
                        ? "rounded-md bg-white/95 text-[#014E66]"
                        : "rounded-full bg-[#014E66]/90 text-white"
                    }`}
                  >
                    {svc.shortLabel}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2
                      className={`text-xl font-bold text-[#014E66] group-hover:text-[#0083A9] transition-colors ${
                        design === "A" ? "font-editorial" : ""
                      }`}
                    >
                      <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
                    </h2>
                    <p className="text-sm text-[#50485B] mt-2 leading-relaxed">
                      {svc.tagline}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EDF3F6] flex items-center justify-between">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0083A9] group-hover:text-[#FF7F32] transition-colors"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href={`/contact?mode=appointment&service=${encodeURIComponent(
                        svc.title
                      )}`}
                      className="text-xs font-semibold text-[#50485B] hover:text-[#014E66]"
                    >
                      Book Visit
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WordPress-Style Bottom Rate & Consultation Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <Reveal>
          <div
            className={`bg-[#014E66] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
              design === "A" ? "rounded-2xl" : "rounded-3xl"
            }`}
          >
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#7FE6EE]">
                Flexible Schedules & Transparent Rates
              </p>
              <h2
                className={`text-2xl sm:text-3xl font-bold ${
                  design === "A" ? "font-editorial" : "font-extrabold"
                }`}
              >
                Need Help Choosing the Right Care Schedule?
              </h2>
              <p className="text-sm text-white/85">
                Call our care coordination desk to discuss flexible hourly or
                daily rates and arrange a free, no-obligation in-home visit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className={`inline-flex items-center gap-2 bg-white text-[#014E66] hover:bg-[#F4F9FB] px-5 py-3 text-sm font-bold transition-colors ${
                  design === "A" ? "rounded-xl" : "rounded-full"
                }`}
              >
                <Phone className="w-4 h-4 text-[#FF7F32]" />
                {SITE_CONFIG.contact.phone}
              </a>
              <Link
                href="/contact?mode=appointment"
                className={`inline-flex items-center gap-2 bg-[#FF7F32] hover:bg-[#E06319] px-5 py-3 text-sm font-bold text-white transition-colors ${
                  design === "A" ? "rounded-xl" : "rounded-full"
                }`}
              >
                Schedule Assessment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </SiteShell>
  );
}
