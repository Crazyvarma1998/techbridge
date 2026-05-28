import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TechBridge | Enterprise Consulting & Recruitment',
  description: 'Premium IT consultancy, non-IT consultancy, recruitment, and staffing solutions for enterprise growth.',
  metadataBase: new URL('https://techbridge.example.com')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
