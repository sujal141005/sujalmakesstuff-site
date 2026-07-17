import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SujalMakesStuff | Real Estate Media, Portraits & 3D Printing in GTA",
  description:
    "GTA-based media studio offering real estate photography, videography & drone/FPV, portrait, pet & event photography, and custom 3D printing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-neutral-900 text-neutral-50">
        {children}
      </body>
    </html>
  );
}
