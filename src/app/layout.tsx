import type { Metadata } from "next";
import "./globals.css";
import { DesignProvider } from "@/components/shared/DesignContext";

export const metadata: Metadata = {
  title: "A1 Home Care Services | Compassion, Care, Community",
  description:
    "Trusted non-medical in-home senior care in the Chicagoland and surrounding suburbs, with offices in Chicago and Homewood.",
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
