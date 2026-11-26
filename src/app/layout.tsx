import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Noto_Sans_Arabic, Noto_Sans_SC } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
});

const notoSC = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sc',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cuestionario de Investigación Educativa | Multilingual Survey',
  description:
    'Cuestionario académico multilingüe y accesible (DUA/WCAG) para alumnado y familias.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${notoArabic.variable} ${notoSC.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-900 flex flex-col selection:bg-teal-100 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}
