import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '@/data/store-info';
import { buildWhatsAppUrl } from '@/lib/format';
import { BTN } from '@/lib/button-styles';

export function StoreLocationSection() {
  const whatsappUrl = buildWhatsAppUrl(
    `Olá, ${STORE_INFO.name}! Gostaria de informações sobre disponibilidade de produtos na loja física.`,
  );

  return (
    <section id="onde-estamos" className="scroll-mt-28 bg-[#FAF6EF] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden border border-stone-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Info Column */}
            <div className="flex flex-col justify-between bg-[#4A1E05] p-6 text-white sm:p-10 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-[#FFD100] px-3 py-1 text-xs font-extrabold tracking-wide text-[#4A1E05] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Visite Nossa Loja Física
                </span>

                <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">{STORE_INFO.name}</h2>
                <p className="mt-1 text-sm text-amber-200">{STORE_INFO.slogan}</p>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/10 text-[#FFD100]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-amber-200 uppercase">
                        Endereço
                      </p>
                      <p className="text-base font-extrabold text-white">
                        {STORE_INFO.addressLine1}
                      </p>
                      <p className="text-sm text-amber-100/90">{STORE_INFO.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/10 text-[#25D366]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-amber-200 uppercase">
                        WhatsApp & Pedidos
                      </p>
                      <p className="text-base font-extrabold text-white">
                        {STORE_INFO.whatsappDisplay}
                      </p>
                      <p className="text-xs text-amber-100/80">
                        Tire dúvidas, reserve produtos ou peça entrega rápida
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/10 text-[#FFD100]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="w-full">
                      <p className="text-xs font-bold tracking-wide text-amber-200 uppercase">
                        Horário de Atendimento
                      </p>
                      <ul className="mt-1 space-y-1 text-sm text-amber-100/90">
                        {STORE_INFO.hours.map((entry) => (
                          <li key={entry.days} className="flex justify-between gap-4">
                            <span>{entry.days}</span>
                            <span className="font-bold text-white">{entry.time}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN.primary} flex-1 px-5 py-3 text-sm`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Chamar no WhatsApp
                </a>
                <a
                  href={STORE_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN.secondaryDark} px-5 py-3 text-sm`}
                >
                  Como chegar
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Map Column */}
            <div className="relative min-h-[340px] bg-stone-100 lg:col-span-7 lg:min-h-[440px]">
              <iframe
                title={`Localização ${STORE_INFO.name} - ${STORE_INFO.fullAddress}`}
                src={STORE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 lg:min-h-[440px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
