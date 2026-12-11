import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/siteConfig";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const inquiryType = String(body.inquiryType ?? "appointment").trim();
    const fullName = String(body.fullName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const preferredOffice = String(body.preferredOffice ?? "Homewood Headquarters").trim();
    const serviceInterest = String(body.serviceInterest ?? "").trim();
    const preferredDate = String(body.preferredDate ?? "").trim();
    const preferredTime = String(body.preferredTime ?? "").trim();
    const recipientRelation = String(body.recipientRelation ?? "").trim();
    const message = String(body.message ?? "").trim();

    const errors: Record<string, string> = {};
    if (!fullName) errors.fullName = "Full name is required.";
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      errors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (inquiryType === "appointment" && !serviceInterest) {
      errors.serviceInterest = "Please select a care service for the assessment.";
    }
    if (!message || message.length < 8) {
      errors.message = "Please share a brief note about your care needs or question.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 422 });
    }

    const referenceId = `A1-INQ-${Date.now().toString().slice(-6)}`;
    const submittedAt = new Date().toISOString();
    const label = inquiryType === "appointment" ? "Free In-Home Assessment Request" : "General Inquiry";

    return NextResponse.json({
      ok: true,
      referenceId,
      submittedAt,
      adminNotificationPreview: {
        to: SITE_CONFIG.contact.email,
        subject: `[${label}] ${fullName} (${preferredOffice}) - ${referenceId}`,
        summary: {
          inquiryType: label,
          fullName,
          phone,
          email,
          preferredOffice,
          serviceInterest: serviceInterest || "General Information",
          preferredDate: preferredDate || "Flexible",
          preferredTime: preferredTime || "Anytime",
          recipientRelation: recipientRelation || "Self / Family Member",
          message,
        },
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not submit request. Please try again." },
      { status: 500 }
    );
  }
}
