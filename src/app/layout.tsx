import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IPO Prospectus Reader",
  description: "Summarize and query IPO prospectus documents",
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
