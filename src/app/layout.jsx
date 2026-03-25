import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'Börekçim – Osman Usta\'nın Yeri | Adapazarı Sakarya',
    template: '%s | Börekçim Sakarya',
  },
  description:
    'Adapazarı\'nın sevilen börekçisi Osman Usta\'nın yerinde her sabah 07:30\'da taze poğaça, zeytinli poğaça, peynirli börek ve daha fazlası.',
  keywords: ['börekçim', 'sakarya', 'adapazarı', 'poğaça', 'börek', 'zeytinli poğaça'],
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Börekçim',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
