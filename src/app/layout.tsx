import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Sanjaya Prasad Chaudhary | Senior Full-Stack Engineer | Project Lead",
  description: "Project Lead and Senior Full-Stack Engineer with over 10 years of experience in .NET Core, C#, Next.js, TypeScript, SQL Server, and enterprise software delivery.",
  keywords: [
    "Senior Full-Stack Developer",
    ".NET Core Developer",
    "C# Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "SQL Server Developer",
    "Senior Software Engineer Japan",
    ".NET Engineer",
    "Enterprise Software Developer",
    "Technical Project Lead",
    "Sanjaya Prasad Chaudhary"
  ],
  authors: [{ name: "Sanjaya Prasad Chaudhary" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ja_JP",
    title: "Sanjaya Prasad Chaudhary | Senior Full-Stack Engineer",
    description: "Over 10 years of experience building enterprise systems with .NET Core, C#, Next.js, TypeScript, and SQL Server",
    siteName: "Sanjaya Prasad Chaudhary Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjaya Prasad Chaudhary | Senior Full-Stack Engineer",
    description: "Over 10 years of experience building reliable enterprise software with .NET Core, Next.js, and SQL Server",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
