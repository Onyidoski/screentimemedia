import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Shell from "@/components/shell";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://screentime.media"),
  title: {
    default: "SCREENTIME MEDIA · Video, Design & Photography Studio",
    template: "%s · SCREENTIME MEDIA",
  },
  description:
    "ScreenTime Media is a creative studio for video editing, graphic design, photography, videography, motion design and thumbnail design. We make stories people actually watch.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b09",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plex.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
