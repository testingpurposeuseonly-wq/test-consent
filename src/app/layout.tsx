import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skillmine — Operations & Redirect Test Dashboard",
  description:
    "Interactive Skillmine Technology Consulting test dashboard with proprietary platform overview, backend APIs, and redirect/SSO test flows.",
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
