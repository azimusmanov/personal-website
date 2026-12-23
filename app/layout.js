import { Inter } from "next/font/google";
import Header from "@/app/components/Header";
import Motion from "@/app/components/Motion";
import Reveals from "@/app/components/Reveals";
import "./globals.css";

// Stands in for San Francisco where it isn't installed. The optical size axis
// tightens it up for headlines, the way SF Pro Display does.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], axes: ["opsz"] });

export const metadata = {
  title: "Azim Usmanov",
  description: "Personal website of Azim Usmanov.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        {children}
        <footer>
          <div className="wrap">
            <span>© 2026 AU</span>
            <Motion />
          </div>
        </footer>
        <Reveals />
      </body>
    </html>
  );
}
