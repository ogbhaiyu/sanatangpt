import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SanatanGPT — Ancient Wisdom for Modern Chaos",
  description:
    "An AI-powered spiritual companion that answers your daily life problems using the timeless philosophy of Sanatan Dharma.",
  keywords: [
    "SanatanGPT",
    "Sanatan Dharma",
    "Bhagavad Gita",
    "spiritual guidance",
    "AI wisdom",
    "vedic philosophy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
