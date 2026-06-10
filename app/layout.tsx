// app/layout.tsx

import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STARWORKS",
  description: "Web3 Content Creator, Strategist & Event host Portfolio",

  openGraph: {
    title: "STARWORKS",
    description: "Web3 Content Creator, Strategist & Event host Portfolio",
    url: "https://lulu-portfolio-vc.vercel.app",
    siteName: "STARWORKS",
    images: [
      {
        url: "/starjessei.jpeg", // image inside /public
        width: 1200,
        height: 630,
        alt: "STARJESSEI Portfolio",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "STARWORKS",
    description: "Web3 Content Creator, Strategist & Event host Portfolio",
    images: ["/starjessei.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}