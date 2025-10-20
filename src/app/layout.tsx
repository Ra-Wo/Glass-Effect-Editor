import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Glass Effect Editor",
    template: "%s | Glass Effect Editor",
  },
  description:
    "An interactive web-based glassmorphism style editor. Design your perfect glass effect in real-time with live preview and export configurations as CSS or JSON.",
  keywords: [
    "glassmorphism",
    "glass effect",
    "UI design",
    "CSS generator",
    "web design",
    "design tool",
    "React",
    "Next.js",
  ],
  authors: [
    {
      name: "Ra-Wo",
      url: "https://github.com/Ra-Wo",
    },
  ],
  creator: "Ra-Wo",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://glass-effect-editor.vercel.app",
    title: "Glass Effect Editor",
    description:
      "An interactive web-based glassmorphism style editor. Design your perfect glass effect in real-time with live preview and export configurations as CSS or JSON.",
    siteName: "Glass Effect Editor",
    images: [
      {
        url: "https://glass-effect-editor.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Glass Effect Editor",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glass Effect Editor",
    description:
      "An interactive web-based glassmorphism style editor. Design your perfect glass effect in real-time.",
    images: ["https://glass-effect-editor.vercel.app/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
