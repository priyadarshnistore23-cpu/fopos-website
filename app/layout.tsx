import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FOPOS - Funding One Place One Solution",
  description: "Compare loan options and connect with funding experts.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
