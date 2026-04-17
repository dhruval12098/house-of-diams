import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LenisProvider from "@/components/common/LenisProvider";

export const metadata: Metadata = {
  title: "Veloura - Premium Diamonds & Jewelry",
  description: "Discover exquisite diamonds and premium jewelry pieces crafted with perfection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body 
        className="min-h-full flex flex-col bg-white dark:bg-black text-black dark:text-white overflow-x-hidden" 
        suppressHydrationWarning
      >
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}