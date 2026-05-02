import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AuthFlow — AI Prior Authorization for Medical Practices",
  description: "Stop losing 16 hours a week to prior auth paperwork. AuthFlow drafts complete, payer-ready prior authorization letters in seconds using AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
