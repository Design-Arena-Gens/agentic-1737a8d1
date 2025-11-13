import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STEMI Detector",
  description: "Educational STEMI detection demo (not for medical use)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
