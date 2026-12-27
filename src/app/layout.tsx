import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Prompt Playground",
  description: "Compare and test LLM prompts side by side",
  icons: {
    icon: "/brand/6play_favicon_transparent.png",
  },
  openGraph: {
    title: "Prompt Playground",
    description: "Compare and test LLM prompts side by side",
    type: "website",
    images: [{ url: "/brand/6play_web_banner_transparent.png", alt: "Prompt Playground" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt Playground",
    description: "Compare and test LLM prompts side by side",
    images: ["/brand/6play_web_banner_transparent.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
