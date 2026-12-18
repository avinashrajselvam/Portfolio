import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Avinashraj Selvam — Sovereign AI | Founder, AI Engineer & Technology Architect',
  description:
    'Executive personal brand portfolio of Avinashraj Selvam — Founder of Zentavix Private Limited, Co-Founder of Tech Spark Academy, AI Engineer, and Artificial Intelligence & Data Science professional.',
  keywords: [
    'Avinashraj Selvam',
    'Zentavix Private Limited',
    'Tech Spark Academy',
    'AI Engineer',
    'Artificial Intelligence',
    'Data Science',
    'Technology Architect',
    'Digital Transformation',
    'Sovereign AI',
  ],
  authors: [{ name: 'Avinashraj Selvam' }],
  creator: 'Avinashraj Selvam',
  openGraph: {
    title: 'Avinashraj Selvam — The Architect of Intelligent Systems',
    description:
      'Founder of Zentavix Private Limited & Co-Founder of Tech Spark Academy. Building intelligence and engineering the future.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avinashraj Selvam — Sovereign AI',
    description:
      'Founder. AI Engineer. Technology Architect. Zentavix Private Limited & Tech Spark Academy.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#07090D',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${cormorant.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-obsidian font-sans text-ice antialiased selection:bg-gold/30 selection:text-ice">
        {/* Global subtle architectural grain overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[90]"
        />
        {children}
      </body>
    </html>
  );
}
