import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import CustomCursor from '@/components/CustomCursor';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { schoolData } from '@/data/schoolData';

export const metadata: Metadata = {
  title: `${schoolData.general.name} | shaping Tomorrow's Leaders`,
  description: `Welcome to ${schoolData.general.name}, Noida. A premium UP Board affiliated school offering quality academic, moral, and holistic education for Nursery through Class XII.`,
  keywords: ['NS Academy of Education', 'N.S. Academy Noida', 'Noida schools', 'UP Board School Noida', 'best school in Sector 63', 'admission 2026-27'],
  openGraph: {
    title: `${schoolData.general.name} | shaping Tomorrow's Leaders`,
    description: `Nurturing young minds through quality education, innovation and values at ${schoolData.general.shortName}, Noida.`,
    url: 'https://ns-academy.edu.in',
    siteName: schoolData.general.name,
    images: [
      {
        url: 'https://school-website-phi-eight.vercel.app/resources/logo.jpeg',
        width: 800,
        height: 600,
        alt: `${schoolData.general.name} Logo`,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" style={{ colorScheme: 'light' }}>
      <body className="min-h-full flex flex-col antialiased">
        <ThemeProvider>
          <CustomCursor />
          <WhatsAppFloat />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
