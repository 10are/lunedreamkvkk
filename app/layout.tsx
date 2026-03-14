import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lune Dream — AI Sleep Coach & Dream Journal",
  description: "Track your sleep, analyze your dreams with AI, and improve your sleep quality every night. Binaural beats, breathing exercises, and personalized coaching.",
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "Lune Dream",
    description: "AI-powered sleep coaching and dream analysis",
    url: "https://lunedream.com",
    siteName: "Lune Dream",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
