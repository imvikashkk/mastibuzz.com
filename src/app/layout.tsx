import type { Metadata, Viewport } from "next";
import { Geist, Bebas_Neue } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Masti Buzz — Coming Soon",
  description:
    "Masti Buzz is a new home for Originals, movies and web series in your language. Launching soon. A Zenz World product.",
  openGraph: {
    title: "Masti Buzz — Coming Soon",
    description: "Entertainment ki nonstop Masti. Originals, movies and web series — launching soon.",
    siteName: "Masti Buzz",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${bebas.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
