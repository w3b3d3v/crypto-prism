import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";

import { ThemeProvider } from "@/lib/theme-provider";
import AnimateProvider from "@/lib/animate-provider";
import { LoadingProvider } from "@/lib/loading-provider";
import { SessionProvider } from "next-auth/react";
import { Toaster, TooltipProvider } from "@/components/ui";
import { TRPCProvider } from "@/lib/trpc/client";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "CryptoPrism",
  description: "A nova era da confiança no Mercado de Capitais",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark"
      style={{ colorScheme: "dark", backgroundColor: "#151515" }}
      suppressHydrationWarning
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <SessionProvider>
            <AnimateProvider>
              <Toaster richColors />
              <LoadingProvider>
                <TooltipProvider>
                  <TRPCProvider>{children}</TRPCProvider>
                </TooltipProvider>
              </LoadingProvider>
            </AnimateProvider>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
