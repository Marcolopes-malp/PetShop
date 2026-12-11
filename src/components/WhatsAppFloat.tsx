'use client';

import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '@/data/store-info';
import { buildWhatsAppUrl } from '@/lib/format';
import { BTN } from '@/lib/button-styles';
import { useStore } from '@/context/StoreContext';

export function WhatsAppFloat() {
  const { toastMessage } = useStore();
  const whatsappUrl = buildWhatsAppUrl(
    `Olá, ${STORE_INFO.name}! Vim pelo site e preciso de ajuda para escolher produtos para meu pet.`,
  );

  return (
    <>
      {/* Live Feedback Toast */}
      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 bg-[#4A1E05] px-5 py-3 text-xs font-bold text-white shadow-xl sm:text-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFD100]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating WhatsApp CTA */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com ${STORE_INFO.name} no WhatsApp`}
        className={`${BTN.primary} fixed right-5 bottom-5 z-40 px-4 py-3 text-sm shadow-xl`}
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp {STORE_INFO.phoneShort}</span>
      </a>
    </>
  );
}
