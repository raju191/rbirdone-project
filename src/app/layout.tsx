import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rbirdone Technologies - Building India's First Global Messaging Platform",
  description:
    "Rbirdone Technologies Private Limited is an Indian technology company building world-class messaging platforms. Explore ChatAway+ and ChatApp+ — proudly made in India for the world.",
  keywords: [
    "Rbirdone Technologies",
    "ChatAway+",
    "ChatApp+",
    "Indian messaging app",
    "messaging platform",
    "Made in India",
  ],
  openGraph: {
    title: "Rbirdone Technologies - India's First Global Messaging Platform",
    description:
      "Building world-class messaging platforms from India. ChatApp+ is live on Google Play Store.",
    url: "https://www.rbirdone.com",
    siteName: "Rbirdone Technologies",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
