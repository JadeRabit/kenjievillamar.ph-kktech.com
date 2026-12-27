import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kenjie B. Villamar — Creative Web Developer",
  description:
    "Portfolio of Kenjie B. Villamar, Web Developer and BS Information Technology graduate. Modern, functional, and user-friendly digital experiences.",
  keywords: [
    "kenjie",
    "villamar",
    "portfolio",
    "web developer",
    "react",
    "nextjs",
    "threejs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-background text-foreground overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
