import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hitesh Bhogal — Growth Marketing | CX & AI",
  description: "Marketing leader driving growth with Digital Strategy, CX, and AI.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Hitesh Bhogal — Growth Marketing | CX & AI",
    description: "Marketing leader driving growth with Digital Strategy, CX, and AI.",
    url: "https://example.com",
    siteName: "Hitesh Bhogal",
    images: ["/images/hitesh-portrait.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Hitesh Bhogal — Growth Marketing | CX & AI",
    description: "Marketing leader driving growth with Digital Strategy, CX, and AI.",
    images: ["/images/hitesh-portrait.jpg"]
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
