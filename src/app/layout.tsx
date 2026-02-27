import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Carter — Full Stack Developer",
  description:
    "Full Stack Developer specializing in React, Node.js, and cloud-native applications. Building scalable products that users love.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Alex Carter" }],
  openGraph: {
    title: "Alex Carter — Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Node.js, and cloud-native applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
