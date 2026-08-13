import './globals.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LifeSpring Fertility & IVF Centre | Your Journey to Parenthood',
  description:
    'LifeSpring Fertility & IVF Centre in Banjara Hills, Hyderabad offers advanced IVF, IUI, ICSI, egg freezing and personalized fertility care with compassion and excellence.',
  keywords: [
    'IVF Centre Hyderabad',
    'Fertility Clinic Banjara Hills',
    'IUI Treatment',
    'ICSI',
    'Egg Freezing',
    'LifeSpring Fertility',
  ],
  openGraph: {
    title: 'LifeSpring Fertility & IVF Centre',
    description:
      'Your Journey to Parenthood Starts Here. Advanced fertility care in Banjara Hills, Hyderabad.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
