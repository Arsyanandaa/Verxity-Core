import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "./providers"; // <--- IMPORT INI

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Verxity Core",
  description: "Future Digital Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Tambahin suppressHydrationWarning biar gak error pas reload
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        {/* BUNGKUS KONTEN DENGAN PROVIDERS */}
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}