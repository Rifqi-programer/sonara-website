import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sonara v2.5.5 | Native Android Music Player by RIFQI.DEV",
  description:
    "Unduh Sonara v2.5.5 (Sonara.zip), pemutar musik Android native oleh RIFQI.DEV dengan Kotlin, Jetpack Compose, Media3 ExoPlayer, antarmuka OLED Liquid Glass, dan lirik tersinkron.",
  keywords: [
    "Sonara",
    "Sonara APK",
    "Android Music Player",
    "Kotlin",
    "Jetpack Compose",
    "Media3",
    "ExoPlayer",
    "RIFQI.DEV",
  ],
  openGraph: {
    title: "Sonara v2.5.5 | Native Android Music Player by RIFQI.DEV",
    description:
      "Pemutar musik Android native dengan tema OLED Liquid Glass, lirik tersinkron multi-sumber, dan mesin audio Media3.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#F9F9FB] font-sans text-[#09090B] antialiased">
        {children}
      </body>
    </html>
  );
}
