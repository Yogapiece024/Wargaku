import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "WargaKu-Pintar — Sistem Informasi Kependudukan Cerdas",
  description:
    "Aplikasi pencatatan dan pengelolaan data kependudukan berbasis AI. Kelola data warga dengan mudah menggunakan WargaKu-Pintar.",
  keywords: ["kependudukan", "data warga", "KTP", "KK", "AI", "WargaKu"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
