import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import MainProvider from "./components/MainProvider";
import CursorGlow from "./components/CursorGlow";
import { ScrollProvider } from "./context/ScrollContext";

export const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://harshshukla2002in.vercel.app";
const DESCRIPTION =
  "React Native / Software Engineer with 2.5+ years building production-grade mobile apps across EV-tech, aviation, and fitness domains.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Harsh Shukla — React Native / Software Engineer",
  description: DESCRIPTION,
  keywords: [
    "Harsh Shukla",
    "React Native Developer",
    "Software Engineer",
    "Mobile App Developer",
    "TypeScript",
    "Full Stack Developer",
  ],
  authors: [{ name: "Harsh Shukla" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Harsh Shukla",
    title: "Harsh Shukla — React Native / Software Engineer",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Shukla — React Native / Software Engineer",
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}>
        <CursorGlow />
        <ScrollProvider>
          <MainProvider>
            <Navbar />
            {children}
          </MainProvider>
        </ScrollProvider>
      </body>
    </html>
  );
}
