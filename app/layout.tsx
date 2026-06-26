import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import './globals.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://archievex.com'),
  title: 'Archievex | Trusted Digital Business Assistant',
  description:
    'Corporate Services, Accounting, HR, IT, Business Consultancy and Digital Transformation.',
  applicationName: 'Archievex',
  keywords: [
    'corporate services',
    'accounting',
    'HR',
    'IT',
    'business consultancy',
    'digital transformation',
    'business support',
  ],
  authors: [{ name: 'Archievex' }],
  creator: 'Archievex',
  publisher: 'Archievex',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://archievex.com/',
    title: 'Archievex | Trusted Digital Business Assistant',
    description:
      'Corporate Services, Accounting, HR, IT, Business Consultancy and Digital Transformation.',
    siteName: 'Archievex',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Archievex brand preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Archievex | Trusted Digital Business Assistant',
    description:
      'Corporate Services, Accounting, HR, IT, Business Consultancy and Digital Transformation.',
    images: ['/og-image.svg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#020617',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
