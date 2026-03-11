import type {Metadata} from 'next';
import { Jost, Marcellus } from 'next/font/google';
import './globals.css';

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  weight: ['300', '400', '500', '600', '700'],
});

const marcellus = Marcellus({
  subsets: ['latin'],
  variable: '--font-marcellus',
  weight: ['400'],
});

export const metadata: Metadata = {
  title: 'Laura Levy - Property Showcase',
  description: 'An elevated approach to Colorado real estate.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${jost.variable} ${marcellus.variable}`}>
      <body suppressHydrationWarning className="font-jost text-[#2c2c2c] bg-white antialiased">{children}</body>
    </html>
  );
}
