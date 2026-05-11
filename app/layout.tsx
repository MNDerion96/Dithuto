import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dithuto English Medium School",
    template: "%s | Dithuto English Medium School"
  },
  description:
    "Dithuto English Medium School in Tlokweng, Botswana. Where Quality Matters Most.",
  keywords: [
    "Dithuto English Medium School",
    "Tlokweng school",
    "Botswana private school",
    "English medium school",
    "primary education Botswana"
  ],
  metadataBase: new URL("https://dithuto.co.bw"),
  openGraph: {
    title: "Dithuto English Medium School",
    description:
      "A premium English medium school in Tlokweng, Botswana, committed to quality education.",
    url: "https://dithuto.co.bw",
    siteName: "Dithuto English Medium School",
    images: [
      {
        url: "/brand/dithuto-logo.jpg",
        width: 500,
        height: 722,
        alt: "Dithuto English Medium School crest"
      }
    ],
    locale: "en_BW",
    type: "website"
  },
  icons: {
    icon: "/brand/dithuto-logo.jpg",
    shortcut: "/brand/dithuto-logo.jpg",
    apple: "/brand/dithuto-logo.jpg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
