import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Background from "@/app/components/Background";
import Footer from "@/app/components/Footer";
import Nav from "@/app/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Azim Usmanov",
  description: "Personal website of Azim Usmanov.",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Background />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
