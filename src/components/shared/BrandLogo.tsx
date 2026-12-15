"use client";

import React from "react";
import { SITE_CONFIG } from "@/data/siteConfig";

export type BrandLogoVariant = "full" | "compact" | "mark";
export type BrandLogoTone = "light" | "dark";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  className?: string;
}

/**
 * Responsive, adjustable brand logo powered by the cropped transparent PNG.
 */
export function BrandLogo({
  variant = "full",
  tone = "light",
  className = "h-12 sm:h-14 w-auto",
}: BrandLogoProps) {
  const src =
    variant === "mark" ? SITE_CONFIG.logo.mark : SITE_CONFIG.logo.full;

  if (tone === "dark" && variant !== "mark") {
    return (
      <span className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
        <img
          src={src}
          alt="A1 Home Care Services — Compassion, Care, Community"
          className={`object-contain select-none ${className}`}
        />
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="A1 Home Care Services — Compassion, Care, Community"
      className={`object-contain select-none ${className}`}
    />
  );
}
