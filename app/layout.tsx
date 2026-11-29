import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Long Cốc Recycling Home | Homestay trên đồi chè',
  description:
    'Một homestay tái chế giữa đồi chè Long Cốc — nơi nghỉ chậm, gần thiên nhiên và những vật liệu được trao vòng đời mới.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
