import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google"; // Updated font
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cek Resi - DigiPX Solusi Logistik Digital",
  description: "Pantau posisi paket Anda secara real-time dengan akurasi tinggi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="light">
      <body className={`${plusJakartaSans.variable} font-sans antialiased`} suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}
