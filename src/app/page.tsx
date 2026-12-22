"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  HeartHandshake,
  Clock,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { TestimonialsSlider } from "@/components/shared/TestimonialsSlider";
import { Reveal } from "@/components/shared/Reveal";
import { useDesign } from "@/components/shared/DesignContext";
import {
  OFFICE_LOCATIONS,
  ONBOARDING_STEPS,
  SERVICES,
  SITE_CONFIG,
  WHY_CHOOSE_PILLARS,
} from "@/data/siteConfig";

export default function HomePage() {
  const { design } = useDesign();
  const router = useRouter();
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [selectedOffice, setSelectedOffice] = useState(
    OFFICE_LOCATIONS[0].name
  );

  const handleQuickStart = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(
      `/contact?mode=appointment&service=${encodeURIComponent(
        selectedService
      )}&office=${encodeURIComponent(selectedOffice)}`
    );
  };

  return (
    <SiteShell>
      {/* HERO: Design A vs Design B */}
      {design === "A" ? (
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F3F6FA] to-white border-b border-[#DCE3EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#0A224E] leading-[1.12] tracking-tight">
                You can&apos;t always be there.{" "}
                <span className="text-[#FF6A00]">But we can.</span>
              </h1>

              <p className="text-lg text-[#4A5568] leading-relaxed max-w-xl">
                Trusted home care in the Chicagoland and surrounding suburbs,
                helping older adults remain safe, comfortable, and independent
                in the homes they love through attentive, person-centered
                non-medical care.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact?mode=appointment"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF6A00] hover:bg-[#D95200] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors"
                >
                  Request Free In-Home Assessment
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0A224E]/30 bg-white hover:bg-[#F3F6FA] px-6 py-3.5 text-sm font-semibold text-[#0A224E] transition-colors"
                >
                  Explore Care Services
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#DCE3EE]">
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#0A224E]">
                    {SITE_CONFIG.satisfactionRate}
                  </p>
                  <p className="text-xs text-[#4A5568] mt-0.5">
                    Client satisfaction rating
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#1A3E7A]">
                    {SITE_CONFIG.applicantSelectivity}
                  </p>
                  <p className="text-xs text-[#4A5568] mt-0.5">
                    Caregiver applicants selected
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#FF6A00]">
                    {SITE_CONFIG.serviceCoverage}
                  </p>
                  <p className="text-xs text-[#4A5568] mt-0.5">
                    Local Chicagoland Offices
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative animate-fade-up">
              <div className="relative rounded-2xl overflow-hidden border border-[#DCE3EE] shadow-lg bg-white">
                <img
                  src="/images/hero-care.jpg"
                  alt="Caregiver sharing warm morning conversation with an older adult at home"
                  className="w-full h-[380px] sm:h-[460px] object-cover"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/95 backdrop-blur border border-[#DCE3EE] p-4 sm:p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1A3E7A]">
                      Speak With a Care Coordinator
                    </p>
                    <p className="text-sm text-[#0F1D36] mt-0.5 font-medium">
                      Complimentary home walkthroughs with zero long-term contracts
                    </p>
                  </div>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A224E] hover:bg-[#1A3E7A] px-4 py-2.5 text-sm font-bold text-white shrink-0 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FF6A00]" />
                    {SITE_CONFIG.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative bg-gradient-to-br from-[#F3F6FA] via-white to-[#FFF6EE] border-b border-[#EAEFF6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6 animate-fade-up">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#0A224E] text-white px-4 py-1.5 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
                  Trusted Chicagoland &amp; Suburban Home Care
                </div>

                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A224E] leading-[1.1] tracking-tight">
                  Dependable Senior Care, Built Around{" "}
                  <span className="text-[#FF6A00]">Home</span>.
                </h1>

                <p className="text-lg text-[#4A5568] leading-relaxed">
                  {SITE_CONFIG.tagline} Our screened, compassionate caregivers
                  bring steady daily support and warm companionship directly to
                  your loved one&apos;s doorstep.
                </p>

                <form
                  onSubmit={handleQuickStart}
                  className="rounded-2xl border border-[#D3DCEB] bg-white p-4 sm:p-5 shadow-md space-y-3"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1A3E7A]">
                    Quick Care Planner
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#4A5568] mb-1">
                        Care Needed
                      </label>
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full rounded-xl border border-[#D3DCEB] bg-[#F3F6FA] px-3 py-2.5 text-xs font-semibold text-[#0A224E]"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#4A5568] mb-1">
                        Nearest Office
                      </label>
                      <select
                        value={selectedOffice}
                        onChange={(e) => setSelectedOffice(e.target.value)}
                        className="w-full rounded-xl border border-[#D3DCEB] bg-[#F3F6FA] px-3 py-2.5 text-xs font-semibold text-[#0A224E]"
                      >
                        {OFFICE_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF6A00] hover:bg-[#D95200] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
                    >
                      Start Free Assessment
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A224E] hover:text-[#FF6A00]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#FF6A00]" />
                      Or Call {SITE_CONFIG.contact.phone}
                    </a>
                  </div>
                </form>
              </div>

              <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch animate-fade-up">
                <div className="col-span-8 rounded-3xl overflow-hidden border border-[#DCE3EE] shadow-md">
                  <img
                    src="/images/hero-care.jpg"
                    alt="Caregiver and elderly client talking warmly over tea"
                    className="w-full h-[360px] sm:h-[420px] object-cover"
                  />
                </div>
                <div className="col-span-4 flex flex-col gap-4">
                  <div className="rounded-3xl bg-[#0A224E] text-white p-5 flex-1 flex flex-col justify-between">
                    <ShieldCheck className="w-6 h-6 text-[#FF6A00]" />
                    <div>
                      <p className="text-3xl font-extrabold">97%</p>
                      <p className="text-xs text-white/80 mt-1">
                        Family Satisfaction Score
                      </p>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-[#FF6A00] text-white p-5 flex-1 flex flex-col justify-between">
                    <Users className="w-6 h-6 text-white" />
                    <div>
                      <p className="text-3xl font-extrabold">1 in 25</p>
                      <p className="text-xs text-white/95 mt-1">
                        Caregivers Pass Screening
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* OUR SERVICES 6 IMAGE CARDS GRID (No Carousel) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF6A00]">
                Our Home Care Services
              </p>
              <h2
                className={`text-3xl sm:text-4xl font-bold text-[#0A224E] mt-2 ${
                  design === "A" ? "font-editorial" : "font-extrabold"
                }`}
              >
                Personalized Care Built Around Daily Comfort
              </h2>
              <p className="text-[#4A5568] mt-2.5 leading-relaxed">
                Explore our individualized home care services below or open any
                card to read full details.
              </p>
            </div>
            <Link
              href="/services"
              className={`inline-flex items-center gap-2 text-sm font-bold shrink-0 transition-colors ${
                design === "A"
                  ? "text-[#1A3E7A] hover:text-[#FF6A00]"
                  : "rounded-full border border-[#0A224E]/25 px-5 py-2.5 text-[#0A224E] hover:bg-[#F3F6FA]"
              }`}
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delayMs={idx * 50}>
                <article
                  className={`group h-full border border-[#DCE3EE] bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-[#1A3E7A] hover-lift flex flex-col ${
                    design === "A" ? "rounded-2xl" : "rounded-3xl"
                  }`}
                >
                  <Link
                    href={`/services/${svc.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-[#F3F6FA]"
                  >
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 text-[11px] font-bold shadow-sm ${
                        design === "A"
                          ? "rounded-md bg-white/95 text-[#0A224E]"
                          : "rounded-full bg-[#0A224E]/90 text-white"
                      }`}
                    >
                      {svc.shortLabel}
                    </span>
                  </Link>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3
                        className={`text-xl font-bold text-[#0A224E] group-hover:text-[#FF6A00] transition-colors ${
                          design === "A" ? "font-editorial" : ""
                        }`}
                      >
                        <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
                      </h3>
                      <p className="text-sm text-[#4A5568] mt-2 leading-relaxed line-clamp-2">
                        {svc.tagline}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EFF3F8] flex items-center justify-between">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A3E7A] group-hover:text-[#FF6A00] transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href={`/contact?mode=appointment&service=${encodeURIComponent(
                          svc.title
                        )}`}
                        className="text-xs font-semibold text-[#4A5568] hover:text-[#0A224E]"
                      >
                        Book Visit
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* WHY CHOOSE A1 */}
      <section
        className={
          design === "A"
            ? "bg-[#F3F6FA] border-y border-[#DCE3EE] py-16 lg:py-20"
            : "bg-[#FFF6EE] border-y border-[#F5DFCC] py-16 lg:py-20"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div
              className={`overflow-hidden border bg-white shadow-sm ${
                design === "A"
                  ? "rounded-2xl border-[#DCE3EE]"
                  : "rounded-3xl border-[#F0D4BC]"
              }`}
            >
              <img
                src="/images/memory-care.jpg"
                alt="Caregiver and senior reviewing family photographs together"
                className="w-full h-[340px] object-cover"
              />
              <div className="p-6 bg-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6A00]">
                  The A1 Standard
                </p>
                <p
                  className={`text-xl font-bold text-[#0A224E] mt-1 ${
                    design === "A" ? "font-editorial" : ""
                  }`}
                >
                  Balanced Care for Mind, Body &amp; Routine
                </p>
                <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">
                  We hire only {SITE_CONFIG.applicantSelectivity} applicants,
                  provide ongoing training, and never lock families into rigid
                  long-term contracts.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1A3E7A]">
                Why Choose A1 Home Care Services
              </p>
              <h2
                className={`text-3xl sm:text-4xl font-bold text-[#0A224E] mt-2 ${
                  design === "A" ? "font-editorial" : "font-extrabold"
                }`}
              >
                A Shoulder to Lean On During Delicate Transitions
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className={`border bg-white p-5 hover-lift ${
                    design === "A"
                      ? "rounded-xl border-[#DCE3EE]"
                      : "rounded-3xl border-[#F0D4BC]"
                  }`}
                >
                  <span className="inline-block rounded-md bg-[#FFF6EE] px-2.5 py-1 text-xs font-bold text-[#D95200]">
                    {pillar.metric}
                  </span>
                  <h3 className="text-base font-bold text-[#0A224E] mt-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] mt-1.5 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3-STEP GETTING STARTED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6A00]">
              Simple Onboarding
            </p>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-[#0A224E] mt-2 ${
                design === "A" ? "font-editorial" : "font-extrabold"
              }`}
            >
              How to Start Your Care Plan
            </h2>
            <p className="text-[#4A5568] mt-3">
              From your first phone call to welcoming your matched caregiver,
              our process keeps your family informed at every step.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className={`border border-[#DCE3EE] bg-white p-7 hover-lift ${
                  design === "A" ? "rounded-2xl" : "rounded-3xl shadow-sm"
                }`}
              >
                {design === "A" ? (
                  <span className="font-editorial text-4xl font-bold text-[#1A3E7A]/25">
                    {item.step}
                  </span>
                ) : (
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A224E] text-white text-sm font-bold">
                    {item.step}
                  </span>
                )}
                <h3 className="text-lg font-bold text-[#0A224E] mt-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS AUTO-SLIDING CAROUSEL */}
      <section className="bg-[#0A224E] text-white py-16">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 px-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFA95E]">
                Family Voices
              </p>
              <h2
                className={`text-3xl font-bold mt-2 ${
                  design === "A" ? "font-editorial" : "font-extrabold"
                }`}
              >
                Trusted Across Chicago, Homewood &amp; South Suburbs
              </h2>
            </div>
            <Link
              href="/about"
              className="text-sm font-semibold text-[#FF9A4D] hover:text-white transition-colors"
            >
              Read About Our Care Philosophy
            </Link>
          </div>

          <TestimonialsSlider />
        </Reveal>
      </section>

      {/* CAREERS & LOCATIONS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div
            className={`border border-[#DCE3EE] bg-[#FFF6EE] p-8 flex flex-col justify-between hover-lift ${
              design === "A" ? "rounded-2xl" : "rounded-3xl"
            }`}
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D95200]">
                <HeartHandshake className="w-4 h-4" />
                Caregiver Careers
              </div>
              <h3
                className={`text-2xl font-bold text-[#0A224E] mt-3 ${
                  design === "A" ? "font-editorial" : ""
                }`}
              >
                Compassionate Caregivers Wanted
              </h3>
              <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">
                Join a supportive local agency with flexible shifts, paid
                training, and a streamlined online employment application.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/careers"
                className={`inline-flex items-center gap-2 bg-[#FF6A00] hover:bg-[#D95200] px-5 py-3 text-sm font-bold text-white transition-colors ${
                  design === "A" ? "rounded-xl" : "rounded-full"
                }`}
              >
                Explore Caregiver Careers
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div
            className={`border border-[#DCE3EE] bg-[#F3F6FA] p-8 flex flex-col justify-between hover-lift ${
              design === "A" ? "rounded-2xl" : "rounded-3xl"
            }`}
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1A3E7A]">
                <MapPin className="w-4 h-4" />
                Serving Two Chicagoland Offices
              </div>
              <h3
                className={`text-2xl font-bold text-[#0A224E] mt-3 ${
                  design === "A" ? "font-editorial" : ""
                }`}
              >
                Chicago &amp; Homewood Offices
              </h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#0F1D36]">
                {OFFICE_LOCATIONS.map((loc) => (
                  <div key={loc.id} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                    <span>
                      <strong>{loc.name}:</strong> {loc.street},{" "}
                      {loc.cityStateZip}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/locations"
                className={`inline-flex items-center gap-2 bg-[#0A224E] hover:bg-[#1A3E7A] px-5 py-3 text-sm font-bold text-white transition-colors ${
                  design === "A" ? "rounded-xl" : "rounded-full"
                }`}
              >
                View Offices &amp; Service Areas
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5568]">
                <Clock className="w-4 h-4 text-[#FF6A00]" />
                Mon - Fri: 9:00 AM - 5:00 PM
              </span>
            </div>
          </div>
        </Reveal>
      </section>
    </SiteShell>
  );
}
