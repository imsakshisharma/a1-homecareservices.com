import { SITE_CONFIG } from "@/data/siteConfig";

interface FooterCreditProps {
  tone?: "dark" | "light";
}

export function FooterCredit({ tone = "dark" }: FooterCreditProps) {
  const textClass = tone === "dark" ? "text-white/80" : "text-[#4A5568]";
  const linkClass =
    tone === "dark"
      ? "text-[#FF9A4D] hover:text-white underline underline-offset-4 font-semibold"
      : "text-[#1A3E7A] hover:text-[#FF6A00] underline underline-offset-4 font-semibold";

  return (
    <p className={`text-sm ${textClass}`}>
      {SITE_CONFIG.footerCredit.prefix}{" "}
      <a
        href={SITE_CONFIG.footerCredit.url}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {SITE_CONFIG.footerCredit.label}
      </a>
    </p>
  );
}
