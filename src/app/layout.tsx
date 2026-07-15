import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { APP_DESCRIPTION, APP_NAME } from "@/config/app";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = { title: `${APP_NAME} | Studio Campo`, description: APP_DESCRIPTION };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="it"><body className={`${inter.variable} ${cormorant.variable}`}>{children}</body></html>;
}
