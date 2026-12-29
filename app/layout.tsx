import type { Metadata, Viewport } from "next";
import { Cedarville_Cursive, Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { Stars } from "@/components/main/stars";
import { siteConfig } from "@/config";
import { ThemeProvider } from "@/context/theme-context";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
// Self-hosted lewat next/font: tanpa @import Google Fonts yang render-blocking
const cedarville = Cedarville_Cursive({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cedarville",
});

export const viewport: Viewport = {
  themeColor: "#f8f7ff",
};

export const metadata: Metadata = siteConfig;

const themeInitScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');var d=t==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){}})();`;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={cn(
          "bg-[#f8f7ff] text-slate-900 dark:bg-[#030014] dark:text-white transition-colors duration-300 overflow-y-scroll overflow-x-hidden antialiased",
          inter.className,
          cedarville.variable
        )}
      >
        <ThemeProvider>
          <Stars />
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
