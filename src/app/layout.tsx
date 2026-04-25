import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AB Corporation | Premium Real Estate Consultancy in Navrangpura, Ahmedabad",
  description:
    "AB Corporation — Ahmedabad's trusted real estate consultancy since 2010. Expert property consulting, residential & commercial real estate solutions in Navrangpura and across Ahmedabad. Book a free consultation today.",
  keywords: [
    "AB Corporation",
    "real estate Ahmedabad",
    "property consultant Navrangpura",
    "luxury apartments Ahmedabad",
    "commercial property Ahmedabad",
    "real estate agent Ahmedabad",
    "Navrangpura property",
    "Ahmedabad real estate",
  ],
  authors: [{ name: "AB Corporation" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "AB Corporation | Premium Real Estate Consultancy",
    description:
      "Ahmedabad's trusted real estate consultancy. Expert property consulting for residential & commercial properties.",
    siteName: "AB Corporation",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=5" />
        <meta name="theme-color" content="#1a1a2e" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
