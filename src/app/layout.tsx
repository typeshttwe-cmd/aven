import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/config/site";
import { getContent } from "@/content";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const { meta } = getContent();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: meta.title, template: `%s | ${site.name}` },
  description: meta.description,
};

export const viewport: Viewport = {
  themeColor: "#101216",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${archivo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
