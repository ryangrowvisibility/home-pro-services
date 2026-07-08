import type { Metadata } from "next";
import { Source_Serif_4, Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title:
    "The Home Pro Bulletin — Pressure Washing, Gutters & Air Ducts / Central Valley",
  description:
    "Home Pro Services is a Central Valley home-services outfit — pressure washing, gutter cleaning and repair, air-duct cleaning, and window-leak diagnostics. One phone number: (209) 250-9594.",
  metadataBase: new URL(
    "https://home-pro-services.growlocalvisibility.com"
  ),
  openGraph: {
    title: "Home Pro Services — Central Valley",
    description:
      "Pressure washing, gutter cleaning and repair, air-duct cleaning, and window-leak diagnostics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${bricolage.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
