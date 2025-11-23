import "./globals.css";
import { Playfair_Display } from "next/font/google";
import Navbar from "./Navbar";
import Footer from "./Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Bloom Atelier",
  description: "Ethereal Florist Boutique – Soft & Elegant Designs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} bg-[#faf8f7] text-[#333]`}>
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 py-16 space-y-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}