import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { businessData, aiContent } from "@/data/site-data";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: `${businessData.name} — ${aiContent.tagline}`,
  description: aiContent.metaDescription,
  openGraph: {
    title: `${businessData.name} — ${aiContent.tagline}`,
    description: aiContent.metaDescription,
    images: businessData.images.length > 0 ? [businessData.images[0]] : [],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: businessData.name,
    description: aiContent.metaDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="var(--color-primary)" />
      </head>
      <body className={`${inter.variable} ${playfair.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
