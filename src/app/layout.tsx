import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Anand Tours and Travels | Pondicherry Cab, Bus Rental & Tour Packages",
  description:
    "Trusted cab rentals, luxury tourist buses, tempo travellers, and curated holiday packages in Pondicherry. Book Swift Dzire, Innova Crysta, and Goa/Kerala/Mahabalipuram tours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#f4f6fb] text-[#0b1528] font-sans selection:bg-[#1a4fff] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
