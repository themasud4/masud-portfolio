import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "MD. Masud Rana | Full Stack Software Engineer",
  description: "Full stack software engineer based in Dhaka, Bangladesh. Laravel, Vue.js, Docker, REST APIs and enterprise application development.",
  keywords: ["Masud Rana", "Full Stack Developer", "Software Engineer", "Laravel", "Vue.js", "Docker", "Bangladesh"],
  openGraph: {
    title: "MD. Masud Rana | Software Engineer",
    description: "Portfolio, projects, technical skills and career experience.",
    type: "website",
    images: siteUrl ? [{ url: "/portrait.png", alt: "MD. Masud Rana" }] : undefined,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
