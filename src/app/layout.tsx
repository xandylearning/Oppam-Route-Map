import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Oppam Family Meet - Route Guide",
  description: "Connect with fellow aspirants and educators at the Calicut Trade Centre",
  metadataBase: new URL("https://oppam.route.xandylearning.in"),
  openGraph: {
    title: "Oppam Family Meet - Route Guide",
    description: "Connect with fellow aspirants and educators at the Calicut Trade Centre",
    url: "https://oppam.route.xandylearning.in",
    siteName: "Oppam Family Meet",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Oppam Family Meet - Route Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oppam Family Meet - Route Guide",
    description: "Connect with fellow aspirants and educators at the Calicut Trade Centre",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
