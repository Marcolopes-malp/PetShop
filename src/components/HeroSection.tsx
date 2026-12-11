'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { STORE_INFO } from '@/data/store-info';
import { useStore } from '@/context/StoreContext';
import { buildWhatsAppUrl, formatBRL } from '@/lib/format';
import { BTN } from '@/lib/button-styles';

interface HeroSectionProps {
  onExploreAccessories: () => void;
  onExploreAll: () => void;
}

export function HeroSection({ onExploreAccessories, onExploreAll }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const { addToCart, openCart } = useStore();

  const heroOfferProduct = PRODUCTS[0];

  const handleAddHeroOffer = () => {
    addToCart({
      product: heroOfferProduct,
      variant: heroOfferProduct.variants?.[0],
    });
    openCart();
  };

  const offerWhatsAppUrl = buildWhatsAppUrl(
    `Olá, ${STORE_INFO.name}! Vi a promoção da ${heroOfferProduct.name} por ${formatBRL(heroOfferProduct.price)} com 1 Balde com tampa grátis e quero garantir a minha!`,
  );

  return (
    <section id="topo" className="relative overflow-hidden bg-[#FAF6EF] pt-4 pb-6 sm:pt-6 sm:pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden shadow-xl">
          {activeSlide === 0 ? (
            /* Slide 1: Official Clair PetShop Art Campaign (AllCanis Sênior 15kg) */
            <div className="grid grid-cols-1 items-center bg-gradient-to-br from-[#4A1E05] via-[#6B3010] to-[#3B1603] lg:grid-cols-12">
              <div className="relative z-10 flex flex-col justify-center p-6 text-white sm:p-10 lg:col-span-7 lg:p-12">
                <div className="mb-4 inline-flex w-fit items-center gap-2 bg-[#FFD100] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#4A1E05] uppercase shadow-sm">
                  <Gift className="h-3.5 w-3.5" />
                  Promoção Oficial Clair PetShop
                </div>

                <h1 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
                  Ração AllCanis Sênior 15kg{' '}
                  <span className="text-[#FFD100]">+ 1 Balde com Tampa Grátis!</span>
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-amber-100/90 sm:text-base">
                  {STORE_INFO.slogan} Nossa querida ração Sênior com <strong>grão macio</strong>,
                  sabor Frango, Carne e Arroz, ideal para adultos de raças pequenas.
                </p>

                <div className="mt-6 flex flex-wrap items-end gap-4">
                  <div className="border border-amber-300/30 bg-black/25 px-5 py-3 backdrop-blur-sm">
                    <span className="block text-xs font-medium text-amber-200 line-through">
                      De {formatBRL(heroOfferProduct.oldPrice ?? 229.9)}
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xs font-semibold text-amber-100">Saco 15kg por</span>
                      <span className="text-3xl font-extrabold text-[#FFD100] sm:text-4xl">
                        {formatBRL(heroOfferProduct.price)}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-amber-100/90">
                    <p className="font-bold text-white">Retire hoje na loja ou receba em casa</p>
                    <p>
                      {STORE_INFO.addressLine1} • {STORE_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleAddHeroOffer}
                    className={`${BTN.primary} px-6 py-3.5 text-sm`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Garantir Promoção na Sacola
                  </button>
                  <a
                    href={offerWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BTN.secondaryDark} px-6 py-3.5 text-sm`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Pedir pelo WhatsApp
                  </a>
                </div>
              </div>

              <div className="relative flex items-center justify-center bg-[#321202]/40 p-5 sm:p-8 lg:col-span-5 lg:p-6">
                <div className="relative overflow-hidden border-2 border-[#FFD100]/60 shadow-2xl">
                  <Image
                    src={STORE_INFO.promoArtPath}
                    alt="Promoção Clair PetShop - AllCanis Sênior 15kg R$ 189,99 ganhou 1 Balde com tampa"
                    width={540}
                    height={540}
                    priority
                    className="h-auto max-h-[380px] w-full object-contain sm:max-h-[420px]"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Slide 2: Coleção Acessórios & Passeio (Referência Petz UT-Acessórios) */
            <div className="relative min-h-[430px] overflow-hidden bg-gradient-to-r from-[#FFF6E8] via-[#FDEBD2] to-[#F9DFC0]">
              <Image
                src="/images/hero-acessorios.jpg"
                alt="Coleção Acessórios e Passeio Clair PetShop"
                fill
                priority
                className="object-cover object-right opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4A1E05]/92 via-[#4A1E05]/75 to-transparent" />

              <div className="relative z-10 flex min-h-[430px] max-w-2xl flex-col justify-center p-6 text-white sm:p-10 lg:p-14">
                <div className="mb-4 inline-flex w-fit items-center gap-2 bg-[#F26522] px-3.5 py-1 text-xs font-extrabold tracking-wide text-white uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Coleção Acessórios & Conforto
                </div>

                <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">
                  Tudo para o passeio e o{' '}
                  <span className="text-[#FFD100]">conforto do seu melhor amigo</span>
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-relaxed text-amber-100 sm:text-base">
                  Peitorais ergonômicos, coleiras refletivas, camas nuvem, comedouros elevados e
                  caixas de transporte com até <strong>25% OFF</strong> na Clair PetShop.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onExploreAccessories}
                    className={`${BTN.primary} px-6 py-3.5 text-sm`}
                  >
                    Ver Coleção Acessórios
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onExploreAll}
                    className={`${BTN.secondaryDark} px-6 py-3.5 text-sm`}
                  >
                    Explorar Toda a Loja
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Carousel Controls */}
          <button
            type="button"
            aria-label="Banner anterior"
            onClick={() => setActiveSlide((prev) => (prev === 0 ? 1 : 0))}
            className="absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 items-center justify-center bg-white/90 p-2 text-[#4A1E05] shadow-md transition-colors hover:bg-white sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Próximo banner"
            onClick={() => setActiveSlide((prev) => (prev === 0 ? 1 : 0))}
            className="absolute top-1/2 right-3 z-20 hidden -translate-y-1/2 items-center justify-center bg-white/90 p-2 text-[#4A1E05] shadow-md transition-colors hover:bg-white sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 bg-black/35 px-3 py-1.5 backdrop-blur-sm">
            {[
              { id: 0, label: 'Promoção AllCanis Sênior' },
              { id: 1, label: 'Coleção Acessórios' },
            ].map((slide) => (
              <button
                key={slide.id}
                type="button"
                aria-label={slide.label}
                onClick={() => setActiveSlide(slide.id)}
                className={`h-2 transition-all ${
                  activeSlide === slide.id ? 'w-7 bg-[#FFD100]' : 'w-2 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
