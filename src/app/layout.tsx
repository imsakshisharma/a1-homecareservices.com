import type { Metadata } from "next";
import "./globals.css";
import { DesignProvider } from "@/components/shared/DesignContext";

export const metadata: Metadata = {
  title: "A1 Home Care Services | Compassion, Care, Community",
  description:
    "Compassionate non-medical in-home senior care headquartered in Chicago with a branch office in Homewood, serving Greater Chicagoland.",
  icons: {
    icon: "/images/brand/logo-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <DesignProvider>{children}</DesignProvider>
      </body>
    </html>
  );
}
