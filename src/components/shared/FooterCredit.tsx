import { SITE_CONFIG } from "@/data/siteConfig";

interface FooterCreditProps {
  tone?: "dark" | "light";
}

export function FooterCredit({ tone = "dark" }: FooterCreditProps) {
  const textClass = tone === "dark" ? "text-white/80" : "text-[#50485B]";
  const linkClass =
    tone === "dark"
      ? "text-[#FF9E64] hover:text-white underline underline-offset-4 font-semibold"
      : "text-[#0083A9] hover:text-[#FF7F32] underline underline-offset-4 font-semibold";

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
