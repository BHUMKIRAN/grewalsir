import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Allura, DM_Sans, Roboto_Condensed } from "next/font/google";
import Navbar from "@/components/Navbar";

import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const condensed = Roboto_Condensed({ subsets: ["latin"], weight: "700", variable: "--font-condensed" });
const script = Allura({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  title: "Harry Grewal",
  description: "A political leader ",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${condensed.variable} ${script.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
