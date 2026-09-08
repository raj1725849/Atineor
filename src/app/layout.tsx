import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Syne, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atineor — Intelligent Business Systems",
  description: "Atineor eliminates manual business operations — lead management, CRM processes, WhatsApp communication — through bespoke intelligent automation systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${playfair.variable} ${jetbrains.variable} h-full`}>
      <body className="font-body antialiased bg-bg-primary text-text-primary min-h-full flex flex-col justify-between selection:bg-accent-blue/30 selection:text-white">
        <CustomCursor />
        <ScrollProgress />
        <Navigation />
        <PageTransition>
          <main className="relative z-10 bg-bg-primary pt-[72px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {children}
          </main>
          <Footer />
        </PageTransition>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-E3VZBQEYT5"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-E3VZBQEYT5');
          `}
        </Script>
      </body>
    </html>
  );
}
