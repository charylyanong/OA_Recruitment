import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OA VA Hub",
  description: "Portal for Active Virtual Assistants at Outsourcing Angel",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
