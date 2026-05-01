import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swalty Banana Chips — Crispy. Fresh. Irresistible.",
  description: "Swalty Banana Chips are made from 100% real bananas, sliced thin and cooked to crispy perfection. No artificial flavors, no preservatives — just pure crunchy goodness from Cebu, Philippines.",
  keywords: ["banana chips", "Swalty", "Filipino snack", "Cebu", "crispy snacks", "natural chips", "Philippine products"],
  authors: [{ name: "Swalty Banana Chips" }],
  icons: {
    icon: "/images/logo.jpg",
  },
  openGraph: {
    title: "Swalty Banana Chips — Crispy. Fresh. Irresistible.",
    description: "Made from 100% real bananas from Cebu, Philippines. No artificial flavors or preservatives.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swalty Banana Chips — Crispy. Fresh. Irresistible.",
    description: "Made from 100% real bananas from Cebu, Philippines.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('swalty-theme-v2');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
