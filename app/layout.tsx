import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Student Information Portal",
  description: "Student Information Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-mono">
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="w-full max-w-2xl px-8 py-12">
            <div className="border-b border-dashed border-gray-600 pb-4 mb-4">
              <nav className="flex justify-center gap-4 text-sm mb-4">
                <Link href="/home" className="text-blue-600 hover:underline">Home</Link>
                <span className="text-gray-600">|</span>
                <Link href="/about" className="text-blue-600 hover:underline">About</Link>
                <span className="text-gray-600">|</span>
                <Link href="/students" className="text-blue-600 hover:underline">Students</Link>
                <span className="text-gray-600">|</span>
                <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
              </nav>
            </div>
            <div className="border-t border-dashed border-gray-600 pt-6">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
