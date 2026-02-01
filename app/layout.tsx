import type { Metadata } from "next";
import { Inter, Titan_One, Nunito, Baloo_2, Great_Vibes } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";
import WhatsappButton from "@/components/WhatsappButton";
import BackButton from "@/components/BackButton";
import { LanguageProvider } from "@/components/LanguageContext";

const inter = Inter({ subsets: ["latin"] });
const titanOne = Titan_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-titan",
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});
const baloo2 = Baloo_2({
  subsets: ["latin", "devanagari"],
  variable: "--font-baloo",
});
const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
});

export const metadata: Metadata = {
  title: "Babyland English School",
  description: "Nurturing young minds from Nursery to Class 4.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${titanOne.variable} ${nunito.variable} ${baloo2.variable} ${greatVibes.variable}`}>
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <WhatsappButton />
            <BackButton />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
