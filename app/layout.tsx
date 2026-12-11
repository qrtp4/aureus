import type { Metadata, Viewport } from 'next';
import '@fontsource/cinzel/latin-400.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/latin-400-italic.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'AUREUS GENESIS — Warrior NFTs on Polygon',
  description:
    '100 genesis warrior NFTs. Mint on Polygon. True ownership. No intermediaries. Be first.',
  openGraph: {
    title: 'AUREUS GENESIS',
    description: '100 Warriors. One Chain. Eternal Legacy. Mint now on Polygon.',
    type: 'website',
    url: 'https://aureus-omega.vercel.app',
    siteName: 'AUREUS GENESIS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AUREUS GENESIS — 100 NFTs on Polygon',
    description: '100 Warriors. One Chain. Eternal Legacy.',
  },

};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="font-cinzel antialiased"
      >
        {children}
      </body>
    </html>
  );
}
