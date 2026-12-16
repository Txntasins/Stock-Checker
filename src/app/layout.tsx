import './globals.css';
import type { Metadata } from 'next';
import { Prompt } from 'next/font/google';

const appFont = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-app',
});

export const metadata: Metadata = {
  title: 'MinimalStock — ระบบเช็คสต็อกร้านอาหารและเครื่องดื่ม',
  description: 'ระบบเช็คสต็อกสินค้าและวัตถุดิบภายในร้าน',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={appFont.variable}>
      <body className={appFont.className}>{children}</body>
    </html>
  );
}
