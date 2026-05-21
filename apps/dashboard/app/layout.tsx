import type { Metadata } from "next";
import "../src/styles/dashboard.css";

export const metadata: Metadata = {
  title: "DrainGuard CIRO Dashboard",
  description: "API-backed DrainGuard CIRO crisis command dashboard."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
