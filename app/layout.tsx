import './globals.css';
import type { Metadata } from 'next';
import { SFProDisplay } from '@/styles/fonts';

export const metadata: Metadata = {
  title: 'macOS Aurora',
  description: 'An interactive macOS experience crafted for the web.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black">
      <body className={`${SFProDisplay.variable} antialiased bg-black text-white font-sans`}>{children}</body>
    </html>
  );
}
