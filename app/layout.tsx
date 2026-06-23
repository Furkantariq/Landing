import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Text, Hanken_Grotesk } from "next/font/google";

import "./globals.css";

const libreCaslon = Libre_Caslon_Text({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fbf9f8",
};

export const metadata: Metadata = {
  title: {
    default: "Alfred",
    template: "%s · Alfred",
  },
  description:
    "Mobile dine-in ordering for modern restaurants — QR menus, live kitchen board, tabs, and analytics.",
  openGraph: {
    type: "website",
    siteName: "Alfred",
    title: "Alfred",
    description:
      "Mobile dine-in ordering for modern restaurants — QR menus, live kitchen board, tabs, and analytics.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${libreCaslon.variable} ${hankenGrotesk.variable}`} lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className={hankenGrotesk.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
