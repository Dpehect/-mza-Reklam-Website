import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/instrument-sans/index.css";
import "lenis/dist/lenis.css";
import "./globals.scss";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "İMZA REKLAM — Reklam filmi & kampanya stüdyosu",
  description:
    "İMZA REKLAM; reklam filmi, kampanya, sosyal medya içerikleri ve prodüksiyon hizmeti veren İstanbul merkezli yaratıcı stüdyo.",
  openGraph: {
    title: "İMZA REKLAM — Her karede bir imza.",
    description: "Reklam filmi, kampanya ve sosyal medya içerikleri.",
    type: "website",
    locale: "tr_TR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
