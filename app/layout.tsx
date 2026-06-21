import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Bulk Job Applying — apply to hundreds of jobs from your terminal";
const description =
  "jobapply is a CLI that scrapes hiring emails from LinkedIn Posts and sends personalized job applications with your resume attached — in batches, from the command line.";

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
    "MERN developer jobs",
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
  themeColor: "#0a0e0f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
