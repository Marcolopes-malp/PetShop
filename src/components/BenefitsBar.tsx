import React from 'react';
import { MessageCircle, Percent, Store, Truck } from 'lucide-react';
import { STORE_INFO } from '@/data/store-info';

const BENEFITS = [
  {
    icon: Store,
    title: 'Retire Grátis na Loja',
    subtitle: `${STORE_INFO.addressLine1} — Jd. Americano`,
  },
  {
    icon: Truck,
    title: 'Entrega em Itaquá',
    subtitle: 'Receba no mesmo dia em Itaquaquecetuba',
  },
  {
    icon: Percent,
    title: 'Clube Clair 10% OFF',
    subtitle: 'Economize na compra recorrente de rações',
  },
  {
    icon: MessageCircle,
    title: 'Atendimento WhatsApp',
    subtitle: `Fale direto: ${STORE_INFO.phoneShort}`,
  },
];

export function BenefitsBar() {
  return (
    <section className="border-y border-stone-200/80 bg-white py-5">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {BENEFITS.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="flex items-center gap-3.5 border border-stone-100 bg-[#FAF8F5] px-4 py-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-orange-100 text-[#F26522]">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-[#4A1E05]">{title}</p>
              <p className="truncate text-xs text-stone-600">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
