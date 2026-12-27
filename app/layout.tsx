import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Archivo } from "next/font/google";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "../public/fonts/Inter-Regular.ttf", weight: "400" },
    { path: "../public/fonts/Inter-Bold.ttf", weight: "700" },
  ],
  variable: "--font-body",
});

// Downloaded once at build time and served from this site.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const description =
  "Full stack software engineer in Dhaka, Bangladesh, building case management, payroll and order systems with Laravel, Vue.js, MySQL and Docker.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "MD. Masud Rana | Full Stack Software Engineer",
  description,
  keywords: ["Masud Rana", "Full Stack Developer", "Software Engineer", "Laravel", "Vue.js", "Docker", "Bangladesh"],
  openGraph: {
    title: "MD. Masud Rana | Full Stack Software Engineer",
    description,
    type: "website",
    images: siteUrl ? [{ url: "/portrait.png", alt: "MD. Masud Rana" }] : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#0f1b4c" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
