import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono, VT323 } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "VEIL_PROTOCOL",
  description: "A classified philosophical operating system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${vt323.variable} antialiased bg-veil-black text-veil-white min-h-screen crt-effect`}
      >
        <div className="fixed inset-0 scanlines pointer-events-none z-50"></div>
        {children}
      </body>
    </html>
  );
}
