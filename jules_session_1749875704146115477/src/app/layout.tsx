import type { Metadata } from "next";
import { Cinzel, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rasoi Raja | Taste of Village - B2B Spice & Masala Dealer Hub",
  description: "Partner with Rasoi Raja, India's leading ₹10 fixed-rate packaged spice brand from Indore, MP. FSSAI certified masalas, spices & powders for dealers, distributors & retailers.",
  keywords: ["Rasoi Raja", "Spices", "Masala Dealer", "Indore Spices", "B2B Spice Supplier", "Fix Rate Masala", "Distributor Opportunity"],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${playfairDisplay.variable} ${cinzel.variable} antialiased bg-[#FFFDF9] text-[#1A1615]`}
      >
        {children}
      </body>
    </html>
  );
}
