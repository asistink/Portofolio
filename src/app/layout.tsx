import type { Metadata, Viewport } from "next";
import { MotionRoot } from "@/components/MotionRoot";
import { profile } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.shortName} — Software Engineering & Quality Assurance Portfolio`,
  description: profile.tagline,
  keywords: [
    "Ardi",
    "Software Engineering",
    "IT Quality Assurance",
    "QA Intern",
    "UGM Computer Science",
    "SEPSES",
    "PySHACL",
    "Grafana k6",
    "RBAC Security",
    "IEEE 829",
    "IEEE 730",
  ],
  authors: [{ name: profile.fullName }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "200x192" },
    ],
    apple: [{ url: "/icon.png", type: "image/png", sizes: "200x192" }],
  },
  openGraph: {
    title: `${profile.shortName} — Quality Bound in Proof`,
    description: profile.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F1ECE2",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F1ECE2] text-[#3E3328] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:border focus:border-[#7A5A3E] focus:bg-[#F1ECE2] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.08em] focus:text-[#3E3328] focus:shadow-md"
        >
          Skip to main content
        </a>
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
