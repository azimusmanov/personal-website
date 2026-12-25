import { Roboto, Saira_Semi_Condensed } from "next/font/google";
import "./globals.css";
import Bios from "@/app/components/Bios";
import { jobs, links, profile } from "@/app/data/site";

const body = Roboto({ variable: "--font-body", subsets: ["latin"], weight: ["300", "400", "500", "700"] });
const head = Saira_Semi_Condensed({
  variable: "--font-head",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal"],
});

export const metadata = {
  title: "Azim Usmanov",
  description: "Personal website of Azim Usmanov.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#000000", viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`}>
      <body>
        <Bios profile={profile} jobs={jobs} cv={links.cv}>
          {children}
        </Bios>
      </body>
    </html>
  );
}
