"use client";

import React, { useState } from "react";
import { CalendarCheck, MessageSquare, CheckCircle2, Mail, Send } from "lucide-react";
import { OFFICE_LOCATIONS, SERVICES, SITE_CONFIG } from "@/data/siteConfig";

interface InquirySuccessData {
  referenceId: string;
  adminNotificationPreview: {
    to: string;
    subject: string;
    summary: {
      inquiryType: string;
      fullName: string;
      phone: string;
      email: string;
      preferredOffice: string;
      serviceInterest: string;
      preferredDate: string;
      preferredTime: string;
    };
  };
}

interface InquiryAppointmentFormProps {
  variant: "v1" | "v2";
  defaultMode?: "appointment" | "general";
  defaultService?: string;
  defaultOffice?: string;
}

export function InquiryAppointmentForm({
  variant,
  defaultMode = "appointment",
  defaultService = SERVICES[0].title,
  defaultOffice = OFFICE_LOCATIONS[0].name,
}: InquiryAppointmentFormProps) {
  const [inquiryType, setInquiryType] = useState<"appointment" | "general">(
    defaultMode
  );
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredOffice, setPreferredOffice] = useState(defaultOffice);
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [recipientRelation, setRecipientRelation] = useState(
    "For My Parent / Mother / Father"
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning (9 AM - 12 PM)");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submittedData, setSubmittedData] = useState<InquirySuccessData | null>(
    null
  );

  const inputClass =
    variant === "v1"
      ? "w-full rounded-lg border border-[#C6D2E4] bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] placeholder:text-[#6B7A90] focus:border-[#1A3E7A] focus:outline-none focus:ring-2 focus:ring-[#1A3E7A]/20"
      : "w-full rounded-xl border border-[#D3DCEB] bg-[#FAFBFD] px-4 py-3 text-sm text-[#0F1D36] placeholder:text-[#6B7A90] focus:border-[#1A3E7A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/25";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 8) {
      nextErrors.message = "Please add a brief note so our coordinator can prepare.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          fullName,
          phone,
          email,
          preferredOffice,
          serviceInterest:
            inquiryType === "appointment" ? serviceInterest : "General Inquiry",
          recipientRelation,
          preferredDate,
          preferredTime,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        else setServerError(data.error || "Unable to submit request.");
        return;
      }
      setSubmittedData(data);
    } catch {
      setServerError("Network error while submitting form. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    const preview = submittedData.adminNotificationPreview;
    return (
      <div className="rounded-2xl border border-[#1A3E7A]/30 bg-[#F3F6FA] p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-[#0A224E] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1A3E7A]">
              Request Confirmed
            </p>
            <h3 className="text-2xl font-bold text-[#0A224E] mt-1">
              We Received Your Request
            </h3>
            <p className="text-sm text-[#4A5568] mt-2">
              Reference ID: <strong>{submittedData.referenceId}</strong>. A care
              coordinator will reach out promptly, or call us directly at{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-semibold text-[#1A3E7A] underline"
              >
                {SITE_CONFIG.contact.phone}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-[#C6D2E4] bg-white p-4 text-sm space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF6A00] mb-2">
            <Mail className="w-4 h-4" />
            Admin Notification Preview
          </div>
          <p>
            <strong>To:</strong> {preview.to}
          </p>
          <p>
            <strong>Subject:</strong> {preview.subject}
          </p>
          <p>
            <strong>Service / Office:</strong> {preview.summary.serviceInterest} (
            {preview.summary.preferredOffice})
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            setMessage("");
            setErrors({});
          }}
          className="mt-5 rounded-lg bg-[#0A224E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A3E7A] transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#D3DCEB] bg-white p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3F6FA] p-1.5 border border-[#E5EAF3]">
        <button
          type="button"
          onClick={() => setInquiryType("appointment")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            inquiryType === "appointment"
              ? "bg-[#0A224E] text-white shadow-sm"
              : "text-[#4A5568] hover:text-[#0A224E]"
          }`}
        >
          <CalendarCheck className="w-4 h-4" />
          Request Free Assessment
        </button>
        <button
          type="button"
          onClick={() => setInquiryType("general")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            inquiryType === "general"
              ? "bg-[#0A224E] text-white shadow-sm"
              : "text-[#4A5568] hover:text-[#0A224E]"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          General Inquiry
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {serverError && (
          <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
            {serverError}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Your Full Name *
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Robert Miller"
              className={inputClass}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Phone Number *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(708) 555-0124"
              className={inputClass}
            />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="family@example.com"
              className={inputClass}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Closest Office Location
            </label>
            <select
              value={preferredOffice}
              onChange={(e) => setPreferredOffice(e.target.value)}
              className={inputClass}
            >
              {OFFICE_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {inquiryType === "appointment" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
                  Primary Care Service Needed
                </label>
                <select
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className={inputClass}
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
                  Who Is Care For?
                </label>
                <select
                  value={recipientRelation}
                  onChange={(e) => setRecipientRelation(e.target.value)}
                  className={inputClass}
                >
                  <option value="For My Parent / Mother / Father">
                    For My Parent (Mother / Father)
                  </option>
                  <option value="For My Spouse / Partner">
                    For My Spouse / Partner
                  </option>
                  <option value="For Myself">For Myself</option>
                  <option value="For Another Relative / Client">
                    For Another Relative / Referral
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
                  Preferred Assessment Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
                  Preferred Callback / Visit Window
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className={inputClass}
                >
                  <option value="Morning (9 AM - 12 PM)">
                    Morning (9 AM - 12 PM)
                  </option>
                  <option value="Afternoon (12 PM - 4 PM)">
                    Afternoon (12 PM - 4 PM)
                  </option>
                  <option value="Late Afternoon (4 PM - 6 PM)">
                    Late Afternoon (4 PM - 6 PM)
                  </option>
                </select>
              </div>
            </div>
          </>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
            {inquiryType === "appointment"
              ? "Tell Us About Daily Routine & Care Needs *"
              : "How Can We Help You? *"}
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              inquiryType === "appointment"
                ? "Example: Looking for morning hourly assistance in Chicago or Homewood for meals, mobility, and companionship 4 days per week."
                : "Ask about rates, service availability in your town, or scheduling options..."
            }
            className={inputClass}
          />
          {errors.message && (
            <p className="text-xs text-red-600 mt-1">{errors.message}</p>
          )}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#4A5568]">
            No long-term contracts. Free, no-obligation in-home consultation.
          </span>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF6A00] hover:bg-[#D95200] disabled:opacity-60 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitting
              ? "Sending..."
              : inquiryType === "appointment"
              ? "Request Free Assessment"
              : "Send General Inquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}
