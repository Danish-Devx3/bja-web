import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const title = "Bulk Job Applying — a roadmap to your next job";
const description =
  "jobapply is a CLI that scrapes hiring emails from LinkedIn Posts and sends personalized job applications with your résumé attached — in batches, from the command line. A roadmap for your job search.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · Bulk Job Applying",
  },
  description,
  applicationName: "Bulk Job Applying",
  keywords: [
    "job search",
    "CLI",
    "LinkedIn scraper",
    "cold email",
    "Nodemailer",
    "Puppeteer",
    "bulk apply",
  ],
  authors: [{ name: "Danish Ansari" }],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Bulk Job Applying",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3ead7",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
