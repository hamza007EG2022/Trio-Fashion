import type { Metadata } from 'next';
import { initializeData } from '@/lib/storage';
import './globals.css';

export const metadata: Metadata = {
  title: 'TRIO-Fashion | Premium Streetwear',
  description: 'Minimalist luxury streetwear collection',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  initializeData();

  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
