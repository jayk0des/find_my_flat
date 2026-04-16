import type { Metadata } from "next";
// import { Plus_Jakarta_Sans } from "next/font/google";
import { Arvo } from "next/font/google";

import { AuthModalProvider } from "@/components/auth-modal-provider";
import { AppStateProvider } from "@/components/app-state-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

// const jakarta = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   variable: "--font-jakarta",
// });

const arvo = Arvo({
  subsets: ["latin"],
  weight: ["400", "700"], // Arvo only has 400 and 700
  variable: "--font-arvo",
});

export const metadata: Metadata = {
  title: "FindMyFlat",
  description: "Your next home, no stress.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={arvo.variable}>
        <AppStateProvider>
          <AuthModalProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </AuthModalProvider>
        </AppStateProvider>
      </body>
    </html>
  );
}
