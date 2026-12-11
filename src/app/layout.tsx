import type { Metadata } from "next";
import "./globals.css";
import { DesignProvider } from "@/components/shared/DesignContext";

export const metadata: Metadata = {
  title: "A1 Home Care Services | Compassionate In-Home Senior Care",
  description:
    "Compassionate non-medical in-home senior care in Homewood and South Chicagoland. Explore Design A and Design B concepts.",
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
