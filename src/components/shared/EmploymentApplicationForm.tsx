"use client";

import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { CAREER_ROLES, OFFICE_LOCATIONS } from "@/data/siteConfig";

interface HistoryRow {
  employer: string;
  role: string;
  startDate: string;
  endDate: string;
  reasonForLeaving: string;
}

interface ApplicationSuccessData {
  applicationId: string;
  submittedAt: string;
  adminNotificationPreview: {
    to: string;
    cc: string;
    subject: string;
    applicantSummary: {
      name: string;
      email: string;
      phone: string;
      location: string;
      position: string;
      availability: string;
      preferredOffice: string;
      documents: { field: string; name: string; sizeKb: number }[];
      employmentHistoryCount: number;
    };
  };
}

interface EmploymentApplicationFormProps {
  variant: "v1" | "v2";
  preselectedRole?: string;
}

export function EmploymentApplicationForm({
  variant,
  preselectedRole,
}: EmploymentApplicationFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("IL");
  const [zipCode, setZipCode] = useState("");
  const [position, setPosition] = useState(
    preselectedRole || CAREER_ROLES[0].title
  );
  const [availability, setAvailability] = useState("Full-Time (Daytime)");
  const [preferredOffice, setPreferredOffice] = useState(
    OFFICE_LOCATIONS[0].name
  );
  const [yearsExperience, setYearsExperience] = useState("1 - 3 Years");
  const [certificationNumber, setCertificationNumber] = useState("");
  const [workAuthorized, setWorkAuthorized] = useState(false);
  const [hasReliableTransport, setHasReliableTransport] = useState(false);
  const [referenceName, setReferenceName] = useState("");
  const [referencePhone, setReferencePhone] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [history, setHistory] = useState<HistoryRow[]>([
    {
      employer: "",
      role: "",
      startDate: "",
      endDate: "",
      reasonForLeaving: "",
    },
  ]);

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [certFile, setCertFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submittedData, setSubmittedData] =
    useState<ApplicationSuccessData | null>(null);

  const cardRadius = variant === "v1" ? "rounded-xl" : "rounded-2xl";
  const inputBase =
    variant === "v1"
      ? "w-full rounded-lg border border-[#C6D2E4] bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] placeholder:text-[#6B7A90] focus:border-[#1A3E7A] focus:outline-none focus:ring-2 focus:ring-[#1A3E7A]/20"
      : "w-full rounded-xl border border-[#D3DCEB] bg-[#FAFBFD] px-4 py-3 text-sm text-[#0F1D36] placeholder:text-[#6B7A90] focus:border-[#1A3E7A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/25";

  const addHistoryRow = () => {
    setHistory((prev) => [
      ...prev,
      { employer: "", role: "", startDate: "", endDate: "", reasonForLeaving: "" },
    ]);
  };

  const removeHistoryRow = (index: number) => {
    setHistory((prev) => prev.filter((_, i) => i !== index));
  };

  const updateHistoryField = (
    index: number,
    field: keyof HistoryRow,
    value: string
  ) => {
    setHistory((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  const validateClient = () => {
    const nextErrors: Record<string, string> = {};
    if (!firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!streetAddress.trim()) nextErrors.streetAddress = "Street address is required.";
    if (!city.trim()) nextErrors.city = "City is required.";
    if (!zipCode.trim() || !/^\d{5}(-\d{4})?$/.test(zipCode.trim())) {
      nextErrors.zipCode = "Enter a valid 5-digit ZIP code.";
    }
    if (!workAuthorized) {
      nextErrors.workAuthorized = "Please confirm U.S. work authorization.";
    }
    if (!resumeFile) {
      nextErrors.resume = "Please attach your resume or work summary file.";
    }
    if (!consentAccepted) {
      nextErrors.consentAccepted =
        "Please certify your application details to submit.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("firstName", firstName);
      fd.append("lastName", lastName);
      fd.append("email", email);
      fd.append("phone", phone);
      fd.append("streetAddress", streetAddress);
      fd.append("city", city);
      fd.append("state", state);
      fd.append("zipCode", zipCode);
      fd.append("position", position);
      fd.append("availability", availability);
      fd.append("preferredOffice", preferredOffice);
      fd.append("yearsExperience", yearsExperience);
      fd.append("certificationNumber", certificationNumber);
      fd.append("workAuthorized", String(workAuthorized));
      fd.append("hasReliableTransport", String(hasReliableTransport));
      fd.append("referenceName", referenceName);
      fd.append("referencePhone", referencePhone);
      fd.append("coverNote", coverNote);
      fd.append("consentAccepted", String(consentAccepted));

      const filledHistory = history.filter(
        (row) => row.employer.trim() || row.role.trim()
      );
      fd.append("employmentHistory", JSON.stringify(filledHistory));

      if (resumeFile) fd.append("resume", resumeFile);
      if (certFile) fd.append("certificationDoc", certFile);

      const res = await fetch("/api/apply", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.error || "Unable to submit application.");
        }
        return;
      }

      setSubmittedData(data);
    } catch {
      setServerError("Network error while submitting application. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    const preview = submittedData.adminNotificationPreview;
    return (
      <div
        className={`${cardRadius} border border-[#1A3E7A]/30 bg-[#F3F6FA] p-6 sm:p-8 shadow-sm`}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-[#0A224E] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1A3E7A]">
              Application Received
            </p>
            <h3 className="text-2xl font-bold text-[#0A224E] mt-1">
              Thank You for Applying to A1 Home Care Services
            </h3>
            <p className="text-sm text-[#4A5568] mt-2">
              Reference ID:{" "}
              <strong className="text-[#0A224E]">
                {submittedData.applicationId}
              </strong>
              . Our Chicagoland hiring coordinator reviews applications within 1
              to 2 business days.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#C6D2E4] bg-white p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF6A00]">
            <Mail className="w-4 h-4" />
            Automated Admin Email Notification Preview (SOW Deliverable)
          </div>
          <div className="mt-3 space-y-1.5 text-sm text-[#0F1D36]">
            <p>
              <span className="font-semibold text-[#4A5568]">To:</span> {preview.to}
            </p>
            <p>
              <span className="font-semibold text-[#4A5568]">Subject:</span>{" "}
              {preview.subject}
            </p>
            <p>
              <span className="font-semibold text-[#4A5568]">Applicant:</span>{" "}
              {preview.applicantSummary.name} ({preview.applicantSummary.phone},{" "}
              {preview.applicantSummary.email})
            </p>
            <p>
              <span className="font-semibold text-[#4A5568]">Role & Shift:</span>{" "}
              {preview.applicantSummary.position} / {preview.applicantSummary.availability}
            </p>
            <p>
              <span className="font-semibold text-[#4A5568]">Attached Files:</span>{" "}
              {preview.applicantSummary.documents
                .map((doc) => `${doc.name} (${doc.sizeKb} KB)`)
                .join(", ")}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            setErrors({});
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0A224E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A3E7A] transition-colors"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`${cardRadius} border border-[#D3DCEB] bg-white p-6 sm:p-8 shadow-sm space-y-8`}
    >
      <div className="border-b border-[#EAEFF6] pb-5">
        <span className="inline-block rounded-full bg-[#FFF6EE] border border-[#FF6A00]/30 px-3 py-1 text-xs font-semibold text-[#D95200]">
          Online Employment Application
        </span>
        <h3 className="text-2xl font-bold text-[#0A224E] mt-3">
          Apply to Join Our Caregiving Team
        </h3>
        <p className="text-sm text-[#4A5568] mt-1">
          Complete all required sections below. Fields marked with * are required.
        </p>
      </div>

      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {serverError}
        </div>
      )}

      {/* 1. Personal Details */}
      <fieldset className="space-y-4">
        <legend className="text-base font-bold text-[#0A224E] flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#0A224E] text-white text-xs flex items-center justify-center">
            1
          </span>
          Applicant Personal Details
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              First Name *
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Maria"
              className={inputBase}
            />
            {errors.firstName && (
              <p className="text-xs text-red-600 mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Last Name *
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Gonzalez"
              className={inputBase}
            />
            {errors.lastName && (
              <p className="text-xs text-red-600 mt-1">{errors.lastName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="maria.g@example.com"
              className={inputBase}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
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
              placeholder="(708) 555-0148"
              className={inputBase}
            />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Street Address *
            </label>
            <input
              type="text"
              value={streetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
              placeholder="18200 Dixie Hwy"
              className={inputBase}
            />
            {errors.streetAddress && (
              <p className="text-xs text-red-600 mt-1">{errors.streetAddress}</p>
            )}
          </div>

          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              City *
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Chicago"
              className={inputBase}
            />
            {errors.city && (
              <p className="text-xs text-red-600 mt-1">{errors.city}</p>
            )}
          </div>

          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              State
            </label>
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className={inputBase}
            />
          </div>

          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              ZIP *
            </label>
            <input
              type="text"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              placeholder="60601"
              className={inputBase}
            />
            {errors.zipCode && (
              <p className="text-xs text-red-600 mt-1">{errors.zipCode}</p>
            )}
          </div>
        </div>
      </fieldset>

      {/* 2. Role, Availability & Qualifications */}
      <fieldset className="space-y-4 pt-4 border-t border-[#EAEFF6]">
        <legend className="text-base font-bold text-[#0A224E] flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#0A224E] text-white text-xs flex items-center justify-center">
            2
          </span>
          Role Preferences & Qualifications
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Position Applying For *
            </label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className={inputBase}
            >
              {CAREER_ROLES.map((role) => (
                <option key={role.id} value={role.title}>
                  {role.title}
                </option>
              ))}
              <option value="Care Coordinator / Administrative Support">
                Care Coordinator / Administrative Support
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Shift Availability *
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className={inputBase}
            >
              <option value="Full-Time (Daytime)">Full-Time (Daytime)</option>
              <option value="Part-Time (Flexible Hours)">
                Part-Time (Flexible Hours)
              </option>
              <option value="Evening & Weekend Shifts">
                Evening & Weekend Shifts
              </option>
              <option value="Overnight / 24-Hour Rotation">
                Overnight / 24-Hour Rotation
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Preferred Office Base
            </label>
            <select
              value={preferredOffice}
              onChange={(e) => setPreferredOffice(e.target.value)}
              className={inputBase}
            >
              {OFFICE_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Caregiving Experience
            </label>
            <select
              value={yearsExperience}
              onChange={(e) => setYearsExperience(e.target.value)}
              className={inputBase}
            >
              <option value="Under 1 Year">Under 1 Year (Training Provided)</option>
              <option value="1 - 3 Years">1 - 3 Years</option>
              <option value="3 - 5 Years">3 - 5 Years</option>
              <option value="5+ Years">5+ Years</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
            CNA / HHA / CPR Certification Number (Optional)
          </label>
          <input
            type="text"
            value={certificationNumber}
            onChange={(e) => setCertificationNumber(e.target.value)}
            placeholder="IL CNA License # or Certification Details"
            className={inputBase}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <label className="flex items-start gap-2.5 rounded-lg border border-[#EAEFF6] bg-[#F3F6FA] p-3 text-xs text-[#0F1D36] cursor-pointer">
            <input
              type="checkbox"
              checked={workAuthorized}
              onChange={(e) => setWorkAuthorized(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#C6D2E4] text-[#FF6A00] focus:ring-[#1A3E7A]"
            />
            <span>
              I am legally authorized to work in the United States and willing to
              complete a background check. *
            </span>
          </label>

          <label className="flex items-start gap-2.5 rounded-lg border border-[#EAEFF6] bg-[#F3F6FA] p-3 text-xs text-[#0F1D36] cursor-pointer">
            <input
              type="checkbox"
              checked={hasReliableTransport}
              onChange={(e) => setHasReliableTransport(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#C6D2E4] text-[#FF6A00] focus:ring-[#1A3E7A]"
            />
            <span>
              I have a valid driver&apos;s license and reliable personal
              transportation for Chicagoland client visits.
            </span>
          </label>
        </div>
        {errors.workAuthorized && (
          <p className="text-xs text-red-600">{errors.workAuthorized}</p>
        )}
      </fieldset>

      {/* 3. Employment History */}
      <fieldset className="space-y-4 pt-4 border-t border-[#EAEFF6]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="text-base font-bold text-[#0A224E] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#0A224E] text-white text-xs flex items-center justify-center">
              3
            </span>
            Employment History
          </legend>
          <button
            type="button"
            onClick={addHistoryRow}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A3E7A]/30 bg-[#F3F6FA] px-3 py-1.5 text-xs font-semibold text-[#1A3E7A] hover:bg-[#0A224E] hover:text-white transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Another Employer
          </button>
        </div>

        <div className="space-y-4">
          {history.map((row, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#EAEFF6] bg-[#FAFBFD] p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4A5568]">
                  Employer #{index + 1}
                </span>
                {history.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeHistoryRow(index)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={row.employer}
                  onChange={(e) =>
                    updateHistoryField(index, "employer", e.target.value)
                  }
                  placeholder="Employer / Facility Name"
                  className={inputBase}
                />
                <input
                  type="text"
                  value={row.role}
                  onChange={(e) =>
                    updateHistoryField(index, "role", e.target.value)
                  }
                  placeholder="Job Title / Role"
                  className={inputBase}
                />
                <input
                  type="text"
                  value={row.startDate}
                  onChange={(e) =>
                    updateHistoryField(index, "startDate", e.target.value)
                  }
                  placeholder="Start Date (e.g. Jan 2022)"
                  className={inputBase}
                />
                <input
                  type="text"
                  value={row.endDate}
                  onChange={(e) =>
                    updateHistoryField(index, "endDate", e.target.value)
                  }
                  placeholder="End Date (or Present)"
                  className={inputBase}
                />
              </div>

              <input
                type="text"
                value={row.reasonForLeaving}
                onChange={(e) =>
                  updateHistoryField(index, "reasonForLeaving", e.target.value)
                }
                placeholder="Key duties or reason for leaving"
                className={inputBase}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Professional Reference Name
            </label>
            <input
              type="text"
              value={referenceName}
              onChange={(e) => setReferenceName(e.target.value)}
              placeholder="Supervisor or Colleague Name"
              className={inputBase}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
              Reference Phone Number
            </label>
            <input
              type="tel"
              value={referencePhone}
              onChange={(e) => setReferencePhone(e.target.value)}
              placeholder="(708) 555-0199"
              className={inputBase}
            />
          </div>
        </div>
      </fieldset>

      {/* 4. Document & Resume Uploads */}
      <fieldset className="space-y-4 pt-4 border-t border-[#EAEFF6]">
        <legend className="text-base font-bold text-[#0A224E] flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#0A224E] text-white text-xs flex items-center justify-center">
            4
          </span>
          Resume & Certification Upload
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-dashed border-[#1A3E7A]/40 bg-[#F3F6FA] p-4">
            <label className="block text-xs font-semibold text-[#0A224E] mb-2">
              Resume / Work History Document *
            </label>
            <label className="flex flex-col items-center justify-center gap-2 rounded-lg bg-white border border-[#D3DCEB] p-4 text-center cursor-pointer hover:border-[#1A3E7A] transition-colors">
              <Upload className="w-5 h-5 text-[#1A3E7A]" />
              <span className="text-xs font-medium text-[#0F1D36]">
                {resumeFile ? resumeFile.name : "Choose PDF, DOC, DOCX, or Image"}
              </span>
              <span className="text-[11px] text-[#4A5568]">Max file size: 5 MB</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                className="sr-only"
              />
            </label>
            {resumeFile && (
              <div className="mt-2 flex items-center justify-between text-xs text-[#1A3E7A] font-medium">
                <span className="inline-flex items-center gap-1 truncate">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  {resumeFile.name}
                </span>
                <button
                  type="button"
                  onClick={() => setResumeFile(null)}
                  className="text-red-600 hover:underline ml-2 shrink-0"
                >
                  Clear
                </button>
              </div>
            )}
            {errors.resume && (
              <p className="text-xs text-red-600 mt-1.5">{errors.resume}</p>
            )}
          </div>

          <div className="rounded-xl border border-dashed border-[#C6D2E4] bg-[#FAFBFD] p-4">
            <label className="block text-xs font-semibold text-[#0A224E] mb-2">
              CNA / CPR / ID Certification (Optional)
            </label>
            <label className="flex flex-col items-center justify-center gap-2 rounded-lg bg-white border border-[#D3DCEB] p-4 text-center cursor-pointer hover:border-[#1A3E7A] transition-colors">
              <Upload className="w-5 h-5 text-[#FF6A00]" />
              <span className="text-xs font-medium text-[#0F1D36]">
                {certFile ? certFile.name : "Upload supporting certificate"}
              </span>
              <span className="text-[11px] text-[#4A5568]">PDF, JPG, PNG up to 5 MB</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={(e) => setCertFile(e.target.files?.[0] ?? null)}
                className="sr-only"
              />
            </label>
            {certFile && (
              <div className="mt-2 flex items-center justify-between text-xs text-[#1A3E7A] font-medium">
                <span className="inline-flex items-center gap-1 truncate">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  {certFile.name}
                </span>
                <button
                  type="button"
                  onClick={() => setCertFile(null)}
                  className="text-red-600 hover:underline ml-2 shrink-0"
                >
                  Clear
                </button>
              </div>
            )}
            {errors.certificationDoc && (
              <p className="text-xs text-red-600 mt-1.5">
                {errors.certificationDoc}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* 5. Statement & Consent */}
      <fieldset className="space-y-4 pt-4 border-t border-[#EAEFF6]">
        <div>
          <label className="block text-xs font-semibold text-[#0F1D36] mb-1.5">
            Why do you enjoy caring for seniors? (Optional)
          </label>
          <textarea
            rows={3}
            value={coverNote}
            onChange={(e) => setCoverNote(e.target.value)}
            placeholder="Share a brief note about your caregiving style, languages spoken, or special skills..."
            className={inputBase}
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs text-[#4A5568] cursor-pointer">
          <input
            type="checkbox"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#C6D2E4] text-[#FF6A00] focus:ring-[#1A3E7A]"
          />
          <span>
            I certify that all information provided in this employment application
            is accurate and complete, and I consent to A1 Home Care Services
            reviewing my qualifications for employment consideration. *
          </span>
        </label>
        {errors.consentAccepted && (
          <p className="text-xs text-red-600">{errors.consentAccepted}</p>
        )}
      </fieldset>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#4A5568]">
          Submissions route directly to{" "}
          <strong className="text-[#0A224E]">Info@a1-homecareservices.com</strong>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FF6A00] hover:bg-[#D95200] disabled:opacity-60 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          {submitting ? "Submitting Application..." : "Submit Employment Application"}
        </button>
      </div>
    </form>
  );
}
