import { Doto, Overpass } from "next/font/google";
import "./globals.css";

const overpass = Overpass({ variable: "--font-overpass", subsets: ["latin"] });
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
    <html lang="en" className={`${overpass.variable} ${led.variable}`}>
      <body>{children}</body>
    </html>
  );
}
