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
  title: "Sanjay Chaudhary | Senior .NET Engineer | C# Developer in Japan",
  description: "10+ years building reliable enterprise software with .NET, C#, ASP.NET, and SQL Server. Senior Software Engineer and Project Lead currently working in Japan.",
  keywords: [
    "Senior .NET Developer Japan",
    "C# Developer Japan",
    "ASP.NET Developer",
    "SQL Server Developer",
    "Senior Software Engineer Japan",
    ".NET Engineer",
    "Enterprise Software Developer",
    "Project Lead"
  ],
  authors: [{ name: "Sanjay Chaudhary" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ja_JP",
    title: "Sanjay Chaudhary | Senior .NET Engineer",
    description: "10+ years of engineering experience building enterprise systems with .NET, C#, and SQL Server",
    siteName: "Sanjay Chaudhary Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjay Chaudhary | Senior .NET Engineer",
    description: "10+ years building reliable enterprise software with .NET, C#, ASP.NET, and SQL Server",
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
