import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { STORE_INFO } from '@/data/store-info';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${STORE_INFO.name} | ${STORE_INFO.slogan}`,
  description: `Loja online da ${STORE_INFO.name} em Itaquaquecetuba. Rações, coleção completa de acessórios, camas, brinquedos, higiene e farmácia pet. ${STORE_INFO.fullAddress}. WhatsApp ${STORE_INFO.whatsappDisplay}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-[#FAF8F5] text-[#1F1B18] antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
