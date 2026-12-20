
import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "CaterPro | Premium Catering Experiences",
    template: "%s | CaterPro",
  },
  description:
    "Discover catering packages for weddings, corporate events, birthdays and special celebrations with CaterPro.",
  keywords: [
    "CaterPro",
    "Catering Services",
    "Wedding Catering",
    "Corporate Catering",
    "Event Catering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
