import type { Metadata } from "next";
import "./globals.css";
import { DM_Serif_Display, Inter } from "next/font/google";

const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"], variable: "--font-serif" });
const sans = Inter({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "Sandrielly & Amonael - Convite de Casamento",
  description: "Convite oficial - confirme presenca e veja detalhes do evento.",
  openGraph: {
    title: "Sandrielly & Amonael - 13/04/2026 as 09h",
    description: "Convite oficial - confirme presenca e veja detalhes do evento.",
    images: ["/og.png"],
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-[var(--font-sans)] antialiased">{children}</body>
    </html>
  );
}
