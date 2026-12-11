import React from 'react';
import { CalendarClock, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { STORE_INFO } from '@/data/store-info';
import { buildWhatsAppUrl } from '@/lib/format';
import { BTN } from '@/lib/button-styles';

export function ClubeClairBanner() {
  const clubWhatsAppUrl = buildWhatsAppUrl(
    `Olá, ${STORE_INFO.name}! Quero saber como funciona o Clube Clair com 10% OFF para compra recorrente de ração e tapetes higiênicos.`,
  );

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-[#4A1E05] p-6 text-white shadow-xl sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 bg-[#FFD100] px-3 py-1 text-xs font-extrabold tracking-wide text-[#4A1E05] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Clube Clair • Assinatura sem Mensalidade
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Programe a ração do seu pet pelo WhatsApp e ganhe{' '}
                <span className="text-[#FFD100]">10% OFF sempre!</span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-orange-50/95 sm:text-base">
                Nunca mais fique sem ração ou tapete higiênico em casa. Você escolhe a frequência,
                nós lembramos você pelo WhatsApp e entregamos com desconto exclusivo.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  '10% OFF em todos os pedidos recorrentes',
                  'Sem taxa de adesão e cancele quando quiser',
                  'Retire na Rua Bolívia, 115 ou receba em casa',
                ].map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-2 bg-black/15 px-3 py-2 text-xs font-semibold text-amber-50"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD100]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-100">
                <CalendarClock className="h-4 w-4 text-[#FFD100]" />
                Ativação em menos de 1 minuto
              </div>
              <a
                href={clubWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN.primary} w-full px-6 py-3.5 text-sm lg:w-auto`}
              >
                <MessageCircle className="h-4 w-4" />
                Quero 10% OFF no Clube Clair
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
