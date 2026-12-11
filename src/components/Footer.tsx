import React from 'react';
import Image from 'next/image';
import { CreditCard, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { STORE_INFO } from '@/data/store-info';
import { buildWhatsAppUrl } from '@/lib/format';
import { BTN } from '@/lib/button-styles';
import { ProductCategory } from '@/types/store';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Olá, ${STORE_INFO.name}! Gostaria de atendimento pelo WhatsApp.`,
  );

  return (
    <footer className="border-t border-stone-200 bg-[#2E1203] text-amber-100/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="inline-flex bg-white px-4 py-2.5 shadow-sm">
              <Image
                src={STORE_INFO.logoPath}
                alt={STORE_INFO.name}
                width={130}
                height={48}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-amber-100/80">
              {STORE_INFO.slogan} Rações selecionadas, coleção completa de acessórios, camas,
              brinquedos e cuidados especiais para cães, gatos e outros pets.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#FFD100]">
              <ShieldCheck className="h-4 w-4" />
              Loja física em Itaquaquecetuba - SP
            </div>
          </div>

          {/* Departments */}
          <div>
            <h3 className="text-sm font-extrabold tracking-wide text-white uppercase">
              Departamentos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  { id: 'acessorios', label: 'Coleção Acessórios & Passeio' },
                  { id: 'racoes', label: 'Rações & Nutrição' },
                  { id: 'conforto', label: 'Camas & Arranhadores' },
                  { id: 'brinquedos', label: 'Brinquedos Interativos' },
                  { id: 'higiene', label: 'Higiene & Tapetes' },
                  { id: 'saude', label: 'Farmácia & Antipulgas' },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.id)}
                    className="transition-colors hover:text-[#FFD100]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="text-sm font-extrabold tracking-wide text-white uppercase">
              Atendimento & Endereço
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD100]" />
                <span>
                  <strong className="block text-white">{STORE_INFO.addressLine1}</strong>
                  {STORE_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#FFD100]"
                >
                  {STORE_INFO.whatsappDisplay}
                </a>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN.primary} mt-5 px-4 py-2 text-xs`}
            >
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </div>

          {/* Payment & Hours */}
          <div>
            <h3 className="text-sm font-extrabold tracking-wide text-white uppercase">
              Formas de Pagamento
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Pix', 'Visa', 'Mastercard', 'Elo', 'Débito', 'Dinheiro'].map((method) => (
                <span
                  key={method}
                  className="inline-flex items-center gap-1 border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-bold text-white"
                >
                  <CreditCard className="h-3 w-3 text-[#FFD100]" />
                  {method}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-amber-200/80">
              Preços e brindes válidos enquanto durarem os estoques na unidade Jd. Americano –
              Itaquaquecetuba.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-amber-200/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos reservados.
          </p>
          <p>
            {STORE_INFO.fullAddress} • {STORE_INFO.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
