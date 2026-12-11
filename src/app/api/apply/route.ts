import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/siteConfig";

interface EmploymentHistoryEntry {
  employer: string;
  role: string;
  startDate: string;
  endDate: string;
  reasonForLeaving?: string;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const streetAddress = String(formData.get("streetAddress") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const state = String(formData.get("state") ?? "").trim();
    const zipCode = String(formData.get("zipCode") ?? "").trim();
    const position = String(formData.get("position") ?? "").trim();
    const availability = String(formData.get("availability") ?? "").trim();
    const preferredOffice = String(formData.get("preferredOffice") ?? "").trim();
    const workAuthorized = String(formData.get("workAuthorized") ?? "") === "true";
    const hasReliableTransport = String(formData.get("hasReliableTransport") ?? "") === "true";
    const certificationNumber = String(formData.get("certificationNumber") ?? "").trim();
    const yearsExperience = String(formData.get("yearsExperience") ?? "").trim();
    const referenceName = String(formData.get("referenceName") ?? "").trim();
    const referencePhone = String(formData.get("referencePhone") ?? "").trim();
    const coverNote = String(formData.get("coverNote") ?? "").trim();
    const consentAccepted = String(formData.get("consentAccepted") ?? "") === "true";

    let employmentHistory: EmploymentHistoryEntry[] = [];
    const historyRaw = String(formData.get("employmentHistory") ?? "[]");
    try {
      const parsed = JSON.parse(historyRaw);
      if (Array.isArray(parsed)) {
        employmentHistory = parsed;
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid employment history format." },
        { status: 400 }
      );
    }

    const errors: Record<string, string> = {};
    if (!firstName) errors.firstName = "First name is required.";
    if (!lastName) errors.lastName = "Last name is required.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "A valid email address is required.";
    }
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      errors.phone = "A valid 10-digit phone number is required.";
    }
    if (!streetAddress) errors.streetAddress = "Street address is required.";
    if (!city) errors.city = "City is required.";
    if (!zipCode || !/^\d{5}(-\d{4})?$/.test(zipCode)) {
      errors.zipCode = "Valid 5-digit ZIP code is required.";
    }
    if (!position) errors.position = "Please select a position.";
    if (!availability) errors.availability = "Please select your shift availability.";
    if (!workAuthorized) {
      errors.workAuthorized = "Work authorization confirmation is required.";
    }
    if (!consentAccepted) {
      errors.consentAccepted = "Please confirm applicant certification and consent.";
    }

    const resumeFile = formData.get("resume");
    const certFile = formData.get("certificationDoc");

    const allowedExtensions = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];
    const maxBytes = 5 * 1024 * 1024;
    const uploadedDocuments: { field: string; name: string; sizeKb: number }[] = [];

    for (const [field, fileValue] of [
      ["resume", resumeFile],
      ["certificationDoc", certFile],
    ] as const) {
      if (fileValue && typeof fileValue === "object" && "name" in fileValue && fileValue.size > 0) {
        const lowerName = fileValue.name.toLowerCase();
        const validExt = allowedExtensions.some((ext) => lowerName.endsWith(ext));
        if (!validExt) {
          errors[field] = `Unsupported file type for ${fileValue.name}. Use PDF, DOC, DOCX, JPG, or PNG.`;
        } else if (fileValue.size > maxBytes) {
          errors[field] = `${fileValue.name} exceeds the 5 MB file limit.`;
        } else {
          uploadedDocuments.push({
            field,
            name: fileValue.name,
            sizeKb: Math.max(1, Math.round(fileValue.size / 1024)),
          });
        }
      }
    }

    if (uploadedDocuments.length === 0 && !errors.resume) {
      errors.resume = "Please upload your resume or caregiver profile document.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 422 });
    }

    const applicationId = `A1-APP-${Date.now().toString().slice(-6)}`;
    const submittedAt = new Date().toISOString();

    return NextResponse.json({
      ok: true,
      applicationId,
      submittedAt,
      adminNotificationPreview: {
        to: SITE_CONFIG.contact.email,
        cc: "hr-intake@a1-homecareservices.com",
        subject: `[New Caregiver Application] ${firstName} ${lastName} for ${position} (${applicationId})`,
        applicantSummary: {
          name: `${firstName} ${lastName}`,
          email,
          phone,
          location: `${streetAddress}, ${city}, ${state || "IL"} ${zipCode}`,
          position,
          availability,
          preferredOffice: preferredOffice || "Homewood Headquarters",
          yearsExperience: yearsExperience || "Not specified",
          certificationNumber: certificationNumber || "None listed",
          hasReliableTransport,
          employmentHistoryCount: employmentHistory.length,
          employmentHistory,
          reference: referenceName ? `${referenceName} (${referencePhone || "No phone"})` : "Not provided",
          documents: uploadedDocuments,
          coverNote: coverNote || "None provided",
        },
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process employment application. Please try again." },
      { status: 500 }
    );
  }
}
