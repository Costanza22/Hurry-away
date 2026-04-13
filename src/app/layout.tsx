import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist } from "next/font/google";
import { GovAccessibilityFab, GovHeader } from "@/components/GovHeader";
import { ScrollTo } from "@/components/ScrollTo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hurry Away — monitor meteorológico · Norte de SC",
  description:
    "Monitor do Norte de SC: ciclone extratropical, vento e chuva. Mapa e boletins a partir da API pública WordPress da Defesa Civil de Santa Catarina quando disponível.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} font-sans`}>
        <div className="app-shell">
          <GovHeader />
          <Suspense fallback={null}>
            <ScrollTo />
          </Suspense>
          <main id="conteudo-principal" className="app-main">
            {children}
          </main>
          <GovAccessibilityFab />
        </div>
      </body>
    </html>
  );
}
