import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalesPulse | Sales Dashboard",
  description: "A Next.js 15 sales analytics dashboard built with Atomic Design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
