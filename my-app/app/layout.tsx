import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Allura, DM_Sans, Roboto_Condensed } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const condensed = Roboto_Condensed({ subsets: ["latin"], weight: "700", variable: "--font-condensed" });
const script = Allura({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  title: "Harry Grewal",
  description: "Harry Grewal — candidate for Wolverhampton City Council, focused on listening to residents and working for local communities.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${condensed.variable} ${script.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
