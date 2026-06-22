import type { Metadata } from "next";
import { Geist, Source_Serif_4 } from "next/font/google";
import "./globals.css";
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const sourceSerif = Source_Serif_4({ variable: "--font-source", subsets: ["latin"] });
export const metadata: Metadata = { title: "ClearDraft AI | Writing with integrity", description: "Ethical writing improvement and integrity review." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${geist.variable} ${sourceSerif.variable}`}><body>{children}</body></html>; }
