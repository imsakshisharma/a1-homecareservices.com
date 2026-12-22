"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Users,
  Award,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Reveal } from "@/components/shared/Reveal";
import { useDesign } from "@/components/shared/DesignContext";
import { SITE_CONFIG, WHY_CHOOSE_PILLARS } from "@/data/siteConfig";

const VETTING_STEPS = [
  {
    step: "01",
    title: "Rigorous Screening & Background Checks",
    detail:
      "Only 1 in 25 applicants joins our team after multi-stage interviews, identity checks, and reference verification.",
  },
  {
    step: "02",
    title: "Ongoing Practical & Memory Care Coaching",
    detail:
      "Caregivers receive continuous instruction in safe mobility transfers, nutrition, and cognitive therapeutics.",
  },
  {
    step: "03",
    title: "Personalized Personality & Routine Match",
    detail:
      "Our local care coordinators pair caregivers with families based on daily habits, schedule, and shared interests.",
  },
];

export default function AboutPage() {
  const { design } = useDesign();

  if (design === "B") {
    return (
      <SiteShell>
        {/* Polished Design B Architectural Hero */}
        <section className="bg-gradient-to-br from-[#F3F6FA] via-white to-[#FFF6EE] border-b border-[#DCE3EE] py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0A224E] text-white px-4 py-1.5 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
                About A1 Home Care Services
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A224E] leading-[1.1] tracking-tight">
                Helping Chicagoland Seniors{" "}
                <span className="text-[#FF6A00]">Thrive at Home</span>.
              </h1>
              <p className="text-lg text-[#4A5568] leading-relaxed">
                With offices in Chicago and Homewood, we partner with families
                across Chicagoland and the surrounding suburbs who want warm,
                dependable, one-on-one support so aging parents stay confident
                and safe in familiar surroundings.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact?mode=appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6A00] hover:bg-[#D95200] px-6 py-3.5 text-sm font-bold text-white transition-colors"
                >
                  Schedule Free Assessment
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0A224E]/30 bg-white hover:bg-[#F3F6FA] px-6 py-3.5 text-sm font-bold text-[#0A224E] transition-colors"
                >
                  Explore Care Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative animate-fade-up">
              <div className="rounded-3xl overflow-hidden border border-[#DCE3EE] shadow-lg bg-white">
                <img
                  src="/images/careers-team.jpg"
                  alt="A1 Home Care Services caregivers and nurse coordinators"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#0A224E] text-white p-4 shadow-md">
                  <p className="text-xl sm:text-2xl font-extrabold">
                    {SITE_CONFIG.serviceCoverage}
                  </p>
                  <p className="text-xs text-[#FFA95E] mt-0.5">
                    Trusted Home Care Across Chicagoland
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FF6A00] text-white p-4 shadow-md">
                  <p className="text-2xl font-extrabold">
                    {SITE_CONFIG.satisfactionRate}
                  </p>
                  <p className="text-xs text-white/95 mt-0.5">
                    Independent Client Satisfaction
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story & Memory Care Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#DCE3EE] shadow-sm bg-white">
              <img
                src="/images/memory-care.jpg"
                alt="Caregiver and older adult sharing family memories"
                className="w-full h-[340px] object-cover"
              />
              <div className="p-6 bg-[#F3F6FA] border-t border-[#DCE3EE]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1A3E7A]">
                  Our Core Promise
                </p>
                <p className="text-base font-bold text-[#0A224E] mt-1">
                  Dignity, Honest Advice &amp; Zero Long-Term Lock-In
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF6A00]">
              Person-Centered Approach
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A224E]">
              Care That Honors Who Your Loved One Is
            </h2>
            <p className="text-base text-[#4A5568] leading-relaxed">
              Every senior deserves support that feels respectful, unhurried,
              and familiar. Before starting any care schedule, our local
              coordinators meet your family in person to learn household
              preferences, nutrition habits, and safety priorities.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "No long-term contracts or rigid minimums",
                "Local Chicago & Homewood care supervision",
                "Responsive coordinator access when plans change",
                "Consistent caregiver continuity and updates",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#DCE3EE] bg-white p-3.5 text-sm font-medium text-[#0F1D36]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* 3-Step Screening Standard */}
        <section className="bg-[#FFF6EE] border-y border-[#F5DFCC] py-16">
          <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D95200]">
                How We Build Trust
              </p>
              <h2 className="text-3xl font-extrabold text-[#0A224E] mt-2">
                Our Caregiver Selection &amp; Support Standard
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VETTING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl bg-white border border-[#F0D4BC] p-7 space-y-3 hover-lift"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A224E] text-white text-sm font-bold">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A224E]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* 4 Pillars + CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-[#DCE3EE] bg-[#F3F6FA] p-6 hover-lift"
              >
                <span className="inline-block rounded-full bg-white border border-[#DCE3EE] px-3 py-1 text-xs font-bold text-[#D95200]">
                  {pillar.metric}
                </span>
                <h3 className="text-lg font-bold text-[#0A224E] mt-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal>
            <div className="rounded-3xl bg-[#0A224E] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#FFA95E]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" /> Thoroughly Screened
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <HeartHandshake className="w-4 h-4" /> Compassionate Match
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  Let&apos;s Build a Care Plan That Fits Your Family
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact?mode=appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6A00] hover:bg-[#D95200] px-6 py-3.5 text-sm font-bold text-white transition-colors"
                >
                  Request Free Visit
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white transition-colors"
                >
                  Caregiver Careers
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </SiteShell>
    );
  }

  /* Design A About Page */
  return (
    <SiteShell>
      <section className="bg-[#F3F6FA] border-b border-[#DCE3EE] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 animate-fade-up">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF6A00]">
              About A1 Home Care Services
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0A224E] leading-tight">
              Extraordinary Care, Every Single Day
            </h1>
            <p className="text-lg text-[#4A5568] leading-relaxed">
              With offices in Chicago and Homewood, Illinois, A1 Home Care
              Services provides trusted, compassionate senior home care across
              Chicagoland and the surrounding suburbs for families who want their
              loved ones cared for at home rather than in an institutional
              setting.
            </p>
          </div>
          <div className="lg:col-span-5 animate-fade-up">
            <div className="rounded-2xl overflow-hidden border border-[#DCE3EE] bg-white shadow-sm">
              <img
                src="/images/careers-team.jpg"
                alt="A1 Home Care Services care coordinators and caregivers"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-6 space-y-5">
          <h2 className="font-editorial text-3xl font-bold text-[#0A224E]">
            Our Person-Centered Care Philosophy
          </h2>
          <p className="text-[#4A5568] leading-relaxed">
            A great caregiver is compassionate, reliable, knowledgeable, and
            above all, trustworthy. Before matching anyone with your family, our
            local coordinators take time to understand personal routines,
            hobbies, nutrition preferences, and mobility needs.
          </p>
          <p className="text-[#4A5568] leading-relaxed">
            We believe in transparent guidance with zero pressure and zero
            long-term lock-in contracts. Whether your family needs four hours of
            companionship twice a week or full daily support, we stand
            beside you as a steady, dependable partner.
          </p>

          <div className="pt-4 space-y-3">
            {[
              "Multi-step applicant interviews, background screening, and reference checks",
              "Ongoing training in dementia care, safe mobility, and cognitive therapeutics",
              "Consistent coordinator follow-ups so care evolves with your loved one",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm text-[#0F1D36]">
                <CheckCircle2 className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={80} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#DCE3EE] bg-white p-6 hover-lift"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF6A00]">
                {pillar.metric}
              </p>
              <h3 className="text-lg font-bold text-[#0A224E] mt-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <Reveal>
          <div className="rounded-2xl bg-[#0A224E] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-4 text-xs font-semibold text-[#FFA95E]">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> Screened Caregivers
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-4 h-4" /> Family Owned Values
                </span>
                <span className="inline-flex items-center gap-1">
                  <Award className="w-4 h-4" /> 97% Satisfaction
                </span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
                Ready to Explore Care Options for Your Loved One?
              </h2>
            </div>
            <Link
              href="/contact?mode=appointment"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF6A00] hover:bg-[#D95200] px-6 py-3.5 text-sm font-bold text-white shrink-0 transition-colors"
            >
              Schedule Free Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </SiteShell>
  );
}
