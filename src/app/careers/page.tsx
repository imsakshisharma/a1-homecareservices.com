"use client";

import React, { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Printer,
  Clock,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Reveal } from "@/components/shared/Reveal";
import { EmploymentApplicationForm } from "@/components/shared/EmploymentApplicationForm";
import { useDesign } from "@/components/shared/DesignContext";
import {
  CAREER_ROLES,
  CAREGIVER_BENEFITS,
  OFFICE_LOCATIONS,
  SITE_CONFIG,
} from "@/data/siteConfig";

export default function CareersPage() {
  const { design } = useDesign();
  const [selectedRole, setSelectedRole] = useState(CAREER_ROLES[0].title);
  const variant = design === "A" ? "v1" : "v2";

  return (
    <SiteShell>
      {/* Hero */}
      <section
        className={
          design === "A"
            ? "bg-[#F4F9FB] border-b border-[#DCE7ED] py-14"
            : "bg-gradient-to-br from-[#F4F9FB] to-[#FFF7F2] border-b border-[#DCE7ED] py-14"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 animate-fade-up">
            {/* <span
              className={`inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold ${
                design === "A"
                  ? "rounded-full bg-white border border-[#0083A9]/25 text-[#014E66]"
                  : "rounded-full bg-[#014E66] text-white"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-[#FF7F32]" />
              Home Care Careers in Homewood & South Chicagoland
            </span> */}
            <h1
              className={`text-4xl sm:text-5xl font-bold text-[#014E66] leading-tight ${
                design === "A" ? "font-editorial" : "font-extrabold"
              }`}
            >
              Are You the Compassionate Caregiver We&apos;re Looking For?
            </h1>
            <p className="text-lg text-[#50485B] leading-relaxed">
              At A1 Home Care Services, caregivers are the heart of everything we
              do. Join an agency that respects your schedule, supports you 24/7,
              and matches you with families close to home.
            </p>
            <a
              href="#employment-application"
              className={`inline-flex items-center gap-2 bg-[#FF7F32] hover:bg-[#E06319] px-6 py-3.5 text-sm font-bold text-white transition-colors ${
                design === "A" ? "rounded-xl" : "rounded-full"
              }`}
            >
              Complete Online Application
            </a>
          </div>

          <div className="lg:col-span-5 animate-fade-up">
            <div
              className={`overflow-hidden border border-[#DCE7ED] bg-white shadow-sm ${
                design === "A" ? "rounded-2xl" : "rounded-3xl"
              }`}
            >
              <img
                src="/images/careers-team.jpg"
                alt="A1 Home Care Services caregivers and nurse coordinators"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAREGIVER_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className={`border border-[#DCE7ED] p-5 hover-lift ${
                design === "A"
                  ? "rounded-xl bg-white"
                  : "rounded-3xl bg-[#F4F9FB]"
              }`}
            >
              <h2 className="text-base font-bold text-[#014E66]">
                {benefit.title}
              </h2>
              <p className="text-sm text-[#50485B] mt-2 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Open Positions */}
        <Reveal>
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF7F32]">
              Current Openings
            </p>
            <h2
              className={`text-3xl font-bold text-[#014E66] mt-1 ${
                design === "A" ? "font-editorial" : "font-extrabold"
              }`}
            >
              Available Caregiving Positions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CAREER_ROLES.map((role) => {
              const isSelected = selectedRole === role.title;
              return (
                <div
                  key={role.id}
                  onClick={() => setSelectedRole(role.title)}
                  className={`border p-6 flex flex-col justify-between cursor-pointer transition-all hover-lift ${
                    design === "A" ? "rounded-2xl" : "rounded-3xl"
                  } ${
                    isSelected
                      ? "border-[#0083A9] bg-[#F4F9FB] ring-2 ring-[#0083A9]/15"
                      : "border-[#DCE7ED] bg-white hover:border-[#0083A9]/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-white border border-[#DCE7ED] px-3 py-1 font-semibold text-[#0083A9]">
                        {role.type}
                      </span>
                      <span className="text-[#50485B] inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#FF7F32]" />
                        {role.schedule}
                      </span>
                    </div>
                    <h3
                      className={`text-xl font-bold text-[#014E66] mt-3 ${
                        design === "A" ? "font-editorial" : ""
                      }`}
                    >
                      {role.title}
                    </h3>
                    <p className="text-sm text-[#50485B] mt-2 leading-relaxed">
                      {role.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#EDF3F6] pt-4">
                      {role.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-2 text-xs text-[#1B2A34]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0083A9] mt-0.5 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#employment-application"
                    onClick={() => setSelectedRole(role.title)}
                    className={`mt-6 block text-center px-4 py-2.5 text-xs font-bold text-white transition-colors ${
                      design === "A" ? "rounded-xl" : "rounded-full"
                    } ${
                      isSelected
                        ? "bg-[#FF7F32] hover:bg-[#E06319]"
                        : "bg-[#014E66] hover:bg-[#0083A9]"
                    }`}
                  >
                    {isSelected ? "Selected Below" : "Apply for This Role"}
                  </a>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Form + Direct HR Contact Sidebar */}
        <div
          id="employment-application"
          className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-8">
            <EmploymentApplicationForm
              key={selectedRole}
              variant={variant}
              preselectedRole={selectedRole}
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div
              className={`bg-[#014E66] text-white p-7 space-y-5 ${
                design === "A" ? "rounded-2xl" : "rounded-3xl"
              }`}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#7FE6EE]">
                  Hiring & HR Contact
                </p>
                <h3
                  className={`text-2xl font-bold mt-2 ${
                    design === "A" ? "font-editorial" : ""
                  }`}
                >
                  Prefer to Speak With Our Team?
                </h3>
                <p className="text-sm text-white/80 mt-2 leading-relaxed">
                  Stay connected with our Homewood office for caregiver
                  interview scheduling or application follow-ups.
                </p>
              </div>

              <div className="space-y-3 text-sm border-t border-white/15 pt-4">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FF7F32] shrink-0" />
                  <span>
                    <strong>Phone:</strong> {SITE_CONFIG.contact.phone}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Printer className="w-4 h-4 text-[#7FE6EE] shrink-0" />
                  <span>
                    <strong>Fax:</strong> {SITE_CONFIG.contact.fax}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#7FE6EE] shrink-0" />
                  <span>
                    <strong>Email:</strong> {SITE_CONFIG.contact.email}
                  </span>
                </p>
              </div>

              <div className="space-y-3 border-t border-white/15 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7FE6EE]">
                  Office Addresses
                </p>
                {OFFICE_LOCATIONS.map((loc) => (
                  <div key={loc.id} className="flex items-start gap-2 text-xs text-white/85">
                    <MapPin className="w-4 h-4 text-[#FF7F32] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">{loc.name}</p>
                      <p>{loc.street}</p>
                      <p>{loc.cityStateZip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`border border-[#DCE7ED] bg-[#FFF7F2] p-6 ${
                design === "A" ? "rounded-2xl" : "rounded-3xl"
              }`}
            >
              <h4 className="text-sm font-bold text-[#014E66]">
                Equal Opportunity Employer
              </h4>
              <p className="text-xs text-[#50485B] mt-2 leading-relaxed">
                A1 Home Care Services welcomes dedicated applicants from all
                backgrounds. Paid orientation, ongoing skills coaching, and
                local shift matching are provided to every hired caregiver.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
