import type { Metadata, Viewport } from 'next';
import { Instrument_Sans } from 'next/font/google';
import './globals.css';

const instrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'My Bae — Meet Your Soulmate',
  description:
    'An inclusive AI dating and companion experience for everyone. Discover unique personalities, create your ideal companion, and connect through interactive chat and voice conversations.',
  applicationName: 'My Bae',
  openGraph: {
    title: 'My Bae — Meet Your Soulmate',
    description: 'An inclusive AI dating and companion experience for everyone.',
    siteName: 'My Bae',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0f0f14',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={instrument.variable}>
      <body className="min-h-screen bg-ink text-white">{children}</body>
    </html>
  );
}
