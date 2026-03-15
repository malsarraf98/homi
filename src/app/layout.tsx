import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Homi — AI Lead Scoring for Real Estate",
  description:
    "Stop chasing every lead. Homi uses AI to score and rank your real estate leads so you can focus on the ones most likely to close.",
  keywords: ["real estate", "lead scoring", "AI", "CRM", "real estate agent"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${dmSans.variable} ${playfairDisplay.variable} antialiased bg-[#0B0E11] text-[#F1F5F9]`}
      >
        {children}
      </body>
    </html>
  );
}
