"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Printer,
  Menu,
  X,
  MapPin,
  ArrowUpRight,
  CalendarCheck,
  Type,
  ChevronDown,
} from "lucide-react";
import { OFFICE_LOCATIONS, SERVICES, SITE_CONFIG } from "@/data/siteConfig";
import { PrototypeBar } from "@/components/shared/PrototypeBar";
import { FooterCredit } from "@/components/shared/FooterCredit";
import { useDesign } from "@/components/shared/DesignContext";

const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services", hasDropdown: true },
  { label: "Careers", href: "/careers" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { design, largeText, setLargeText } = useDesign();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        design === "A" ? "bg-[#FAFCFD]" : "bg-white"
      } text-[#1B2A34] ${largeText && design === "B" ? "text-[17px] leading-relaxed" : ""}`}
    >
      <PrototypeBar />

      {/* Top Official Utility Bar (Design A vs Design B) */}
      {design === "A" ? (
        <div className="bg-[#014E66] text-white text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white/90">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#7FE6EE] transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF7F32]" />
                Call {SITE_CONFIG.contact.phone}
              </a>
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <Printer className="w-3.5 h-3.5 text-[#00C1CF]" />
                Fax {SITE_CONFIG.contact.fax}
              </span>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#7FE6EE] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00C1CF]" />
                {SITE_CONFIG.contact.email}
              </a>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-white/85">
              <MapPin className="w-3.5 h-3.5 text-[#FF7F32]" />
              <span>920 175th Street, Suite 6, Homewood, IL 60430</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#F4F9FB] border-b border-[#DCE7ED] text-xs text-[#1B2A34]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#014E66] hover:text-[#FF7F32]"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF7F32]" />
                {SITE_CONFIG.contact.phone}
              </a>
              <span className="inline-flex items-center gap-1.5 text-[#50485B]">
                <Printer className="w-3.5 h-3.5 text-[#0083A9]" />
                Fax: {SITE_CONFIG.contact.fax}
              </span>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="hidden sm:inline-flex items-center gap-1.5 text-[#50485B] hover:text-[#0083A9]"
              >
                <Mail className="w-3.5 h-3.5 text-[#0083A9]" />
                {SITE_CONFIG.contact.email}
              </a>
            </div>

            {/* <button
              type="button"
              onClick={() => setLargeText((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD8E0] bg-white px-3 py-1 text-[11px] font-semibold text-[#014E66] hover:border-[#0083A9] cursor-pointer"
            >
              <Type className="w-3.5 h-3.5 text-[#0083A9]" />
              {largeText ? "Standard Text Size" : "Larger Reading Text (A+)"}
            </button> */}
          </div>
        </div>
      )}

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#DCE7ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src={SITE_CONFIG.logo.full}
              alt="A1 Home Care Services"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          <nav
            className={
              design === "A"
                ? "hidden lg:flex items-center gap-1"
                : "hidden lg:flex items-center rounded-full bg-[#F4F9FB] border border-[#E2EDF2] p-1"
            }
          >
            {MAIN_NAV.map((item) => {
              const active = isActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative group"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={
                        design === "A"
                          ? `inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                              active
                                ? "bg-[#F4F9FB] text-[#0083A9] font-semibold"
                                : "text-[#1B2A34] hover:text-[#0083A9] hover:bg-[#F4F9FB]/60"
                            }`
                          : `inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                              active
                                ? "bg-[#014E66] text-white shadow-sm font-semibold"
                                : "text-[#1B2A34] hover:text-[#0083A9]"
                            }`
                      }
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                    </Link>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-2 w-72 z-50">
                        <div className="rounded-2xl border border-[#DCE7ED] bg-white shadow-xl p-2 space-y-0.5">
                          <Link
                            href="/services"
                            onClick={() => setServicesOpen(false)}
                            className="block rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#FF7F32] hover:bg-[#FFF7F2]"
                          >
                            All Home Care Services
                          </Link>
                          <div className="border-t border-[#EDF3F6] my-1" />
                          {SERVICES.map((svc) => (
                            <Link
                              key={svc.id}
                              href={`/services/${svc.slug}`}
                              onClick={() => setServicesOpen(false)}
                              className="block rounded-xl px-3.5 py-2 text-sm text-[#1B2A34] hover:bg-[#F4F9FB] hover:text-[#0083A9] transition-colors"
                            >
                              {svc.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    design === "A"
                      ? `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#F4F9FB] text-[#0083A9] font-semibold"
                            : "text-[#1B2A34] hover:text-[#0083A9] hover:bg-[#F4F9FB]/60"
                        }`
                      : `px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          active
                            ? "bg-[#014E66] text-white shadow-sm font-semibold"
                            : "text-[#1B2A34] hover:text-[#0083A9]"
                        }`
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact?mode=appointment"
              className={
                design === "A"
                  ? "inline-flex items-center gap-2 rounded-lg bg-[#FF7F32] hover:bg-[#E06319] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors"
                  : "inline-flex items-center gap-2 rounded-full bg-[#FF7F32] hover:bg-[#E06319] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors"
              }
            >
              {design === "A" ? (
                <>
                  Request Appointment
                  <ArrowUpRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <CalendarCheck className="w-4 h-4" />
                  Book Free Visit
                </>
              )}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 border border-[#DCE7ED] text-[#014E66] ${
              design === "A" ? "rounded-lg" : "rounded-full"
            }`}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DCE7ED] bg-white px-4 py-4 space-y-2">
            {MAIN_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                      active
                        ? "bg-[#F4F9FB] text-[#0083A9] font-semibold"
                        : "text-[#1B2A34]"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.hasDropdown && (
                    <div className="pl-4 mt-1 space-y-1 border-l-2 border-[#E2EDF2]">
                      {SERVICES.map((svc) => (
                        <Link
                          key={svc.id}
                          href={`/services/${svc.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 pl-3 text-xs font-medium text-[#50485B] hover:text-[#0083A9]"
                        >
                          {svc.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href="/contact?mode=appointment"
              onClick={() => setMobileOpen(false)}
              className="block text-center rounded-xl bg-[#FF7F32] px-4 py-3 text-sm font-bold text-white mt-3"
            >
              Request Free In-Home Assessment
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer (Design A Dark vs Design B Light Architectural) */}
      {design === "A" ? (
        <footer className="bg-[#014E66] text-white mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <div className="inline-block rounded-xl bg-white px-3.5 py-2.5">
                <img
                  src={SITE_CONFIG.logo.full}
                  alt="A1 Home Care Services"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Person-centered non-medical in-home care helping seniors across
                Homewood and South Chicagoland stay safe, comfortable, and
                independent.
              </p>
              <div className="space-y-1.5 text-sm text-white/90">
                <p>
                  <strong>Phone:</strong> {SITE_CONFIG.contact.phone}
                </p>
                <p>
                  <strong>Fax:</strong> {SITE_CONFIG.contact.fax}
                </p>
                <p>
                  <strong>Email:</strong> {SITE_CONFIG.contact.email}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7FE6EE] mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-white/85">
                {MAIN_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-[#FF9E64] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7FE6EE] mb-4">
                Our Home Care Services
              </h4>
              <ul className="space-y-2.5 text-sm text-white/85">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="hover:text-[#FF9E64] transition-colors"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7FE6EE] mb-4">
                Office Locations
              </h4>
              <div className="space-y-4 text-sm text-white/85">
                {OFFICE_LOCATIONS.map((loc) => (
                  <div key={loc.id} className="border-l-2 border-[#FF7F32] pl-3">
                    <p className="font-semibold text-white">{loc.name}</p>
                    <p className="text-xs text-white/80 mt-0.5">{loc.street}</p>
                    <p className="text-xs text-white/80">{loc.cityStateZip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/75">
              <p>
                &copy; {new Date().getFullYear()} A1 Home Care Services. All
                rights reserved.
              </p>
              <FooterCredit tone="dark" />
            </div>
          </div>
        </footer>
      ) : (
        <footer className="bg-[#F4F9FB] border-t border-[#DCE7ED] mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <img
                src={SITE_CONFIG.logo.full}
                alt="A1 Home Care Services"
                className="h-10 w-auto object-contain"
              />
              <p className="text-sm text-[#50485B] leading-relaxed">
                Trusted non-medical senior care across Homewood and South
                Chicagoland for over 30 years.
              </p>
              <div className="space-y-1 text-sm text-[#1B2A34]">
                <p>
                  <strong>Phone:</strong>{" "}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="text-[#0083A9] font-semibold"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                </p>
                <p>
                  <strong>Fax:</strong> {SITE_CONFIG.contact.fax}
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="text-[#0083A9] font-semibold"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#014E66] mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm text-[#50485B]">
                {MAIN_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-[#0083A9] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#014E66] mb-4">
                Care Offerings
              </h4>
              <ul className="space-y-2.5 text-sm text-[#50485B]">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="hover:text-[#0083A9] transition-colors"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#014E66] mb-4">
                Chicagoland Offices
              </h4>
              <div className="space-y-3.5 text-sm">
                {OFFICE_LOCATIONS.map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-xl bg-white border border-[#DCE7ED] p-3.5"
                  >
                    <p className="font-bold text-[#014E66] text-xs">{loc.name}</p>
                    <p className="text-xs text-[#50485B] mt-1">{loc.street}</p>
                    <p className="text-xs text-[#50485B]">{loc.cityStateZip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#DCE7ED] bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#50485B]">
              <p>
                &copy; {new Date().getFullYear()} A1 Home Care Services. All
                rights reserved.
              </p>
              <FooterCredit tone="light" />
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
