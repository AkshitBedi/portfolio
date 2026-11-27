import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DeveloperTerminal } from "@/components/DeveloperTerminal";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = portfolioData.profile.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolioData.profile.name} — SDE & AI/ML Engineer`,
    template: `%s · ${portfolioData.profile.name}`,
  },
  description: portfolioData.profile.intro,
  keywords: [
    "Akshit Bedi",
    "Software Development Engineer",
    "SDE Intern",
    "AI ML Engineer",
    "Full-Stack Engineer",
    "Python",
    "FastAPI",
    "TypeScript",
    "Thapar Institute of Engineering and Technology",
    "Portfolio",
  ],
  authors: [{ name: portfolioData.profile.name, url: siteUrl }],
  creator: portfolioData.profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${portfolioData.profile.name} Portfolio`,
    title: `${portfolioData.profile.name} — SDE & AI/ML Engineer`,
    description: portfolioData.profile.intro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.profile.name} — SDE & AI/ML Engineer`,
    description: portfolioData.profile.intro,
  },
  verification: {
    // Replace with your Google Search Console verification token via NEXT_PUBLIC_GSC_VERIFICATION
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
      "google-site-verification-placeholder",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MotionProvider>
          <SiteHeader />
          <main className="bg-tech-grid flex-1">{children}</main>
          <SiteFooter />
          <DeveloperTerminal />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
