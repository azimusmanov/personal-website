import { Arimo, Doto } from "next/font/google";
import Backdrop from "@/app/components/Backdrop";
import Header from "@/app/components/Header";
import "./globals.css";

// Stands in for Helvetica where it isn't installed
const sans = Arimo({ variable: "--font-sans", subsets: ["latin"] });
// Round dots, like the LEDs on the train
const led = Doto({ variable: "--font-led", subsets: ["latin"], axes: ["ROND"] });

export const metadata = {
  title: "Azim Usmanov",
  description: "Personal website of Azim Usmanov.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${led.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Backdrop />
        <Header />
        {children}
      </body>
    </html>
  );
}
