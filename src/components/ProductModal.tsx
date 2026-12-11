'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Check, Gift, Heart, MessageCircle, ShoppingBag, Sparkles, Star, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import {
  buildWhatsAppUrl,
  formatBRL,
  getClubPrice,
  getDiscountPercent,
  getInstallmentText,
} from '@/lib/format';
import { STORE_INFO } from '@/data/store-info';
import { BTN } from '@/lib/button-styles';

export function ProductModal() {
  const { selectedProduct, closeProductModal, addToCart, openCart, toggleFavorite, isFavorite } =
    useStore();

  const [variantIdx, setVariantIdx] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState<'single' | 'club'>('single');

  useEffect(() => {
    setVariantIdx(0);
    setPurchaseMode('single');
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeProductModal();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct, closeProductModal]);

  if (!selectedProduct) {
    return null;
  }

  const chosenVariant = selectedProduct.variants?.[variantIdx];
  const basePrice = chosenVariant ? chosenVariant.price : selectedProduct.price;
  const oldPrice = chosenVariant ? chosenVariant.oldPrice : selectedProduct.oldPrice;
  const clubPrice = getClubPrice(basePrice);
  const finalPrice = purchaseMode === 'club' ? clubPrice : basePrice;
  const discountPercent = getDiscountPercent(basePrice, oldPrice);
  const favorited = isFavorite(selectedProduct.id);

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Olá, ${STORE_INFO.name}! Quero comprar: *${selectedProduct.name}*${
      chosenVariant ? ` (${chosenVariant.label})` : ''
    }${purchaseMode === 'club' ? ' no Clube Clair (-10%)' : ''} por ${formatBRL(finalPrice)}.`,
  );

  const handleAdd = () => {
    addToCart({
      product: selectedProduct,
      variant: chosenVariant,
      isClubSubscription: purchaseMode === 'club',
    });
    closeProductModal();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={selectedProduct.name}
      onClick={closeProductModal}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeProductModal}
          aria-label="Fechar detalhes"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center bg-stone-100 text-stone-600 transition-colors hover:bg-stone-200 hover:text-stone-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image Side */}
          <div className="flex flex-col items-center justify-center bg-[#FAF8F5] p-6 md:col-span-5">
            <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center overflow-hidden bg-white p-4 shadow-sm">
              {discountPercent > 0 && (
                <span className="absolute top-3 left-3 bg-[#D92027] px-2.5 py-0.5 text-xs font-extrabold text-white">
                  -{discountPercent}% OFF
                </span>
              )}
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                width={340}
                height={340}
                className="h-full w-full object-contain"
              />
            </div>

            {selectedProduct.giftLabel && (
              <div className="mt-4 flex w-full max-w-[340px] items-center justify-center gap-2 bg-[#FFD100] px-4 py-2 text-xs font-extrabold text-[#4A1E05]">
                <Gift className="h-4 w-4 shrink-0" />
                <span>{selectedProduct.giftLabel}</span>
              </div>
            )}
          </div>

          {/* Details Side */}
          <div className="flex flex-col p-6 sm:p-8 md:col-span-7">
            <div className="flex items-center justify-between gap-2 pr-8">
              <span className="text-xs font-extrabold tracking-wide text-[#F26522] uppercase">
                {selectedProduct.brand}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-stone-600">
                <Star className="h-4 w-4 fill-[#FFD100] text-[#E5A900]" />
                <span>{selectedProduct.rating.toFixed(1)}</span>
                <span className="text-stone-400">({selectedProduct.reviewCount} avaliações)</span>
              </div>
            </div>

            <h3 className="mt-2 text-xl leading-snug font-extrabold text-[#4A1E05] sm:text-2xl">
              {selectedProduct.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {selectedProduct.description}
            </p>

            {/* Highlights */}
            <ul className="mt-4 space-y-1.5">
              {selectedProduct.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-xs text-stone-700">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Variants */}
            {selectedProduct.variants && selectedProduct.variants.length > 0 && (
              <div className="mt-5">
                <span className="text-xs font-bold text-stone-500 uppercase">Escolha a opção:</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProduct.variants.map((variant, index) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setVariantIdx(index)}
                      className={`px-3.5 py-1.5 text-xs ${
                        variantIdx === index ? BTN.chipActive : BTN.chipInactive
                      }`}
                    >
                      {variant.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Purchase Mode: Single vs Clube Clair (Petz Subscription style) */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPurchaseMode('single')}
                className={`border-2 p-3 text-left transition-all ${
                  purchaseMode === 'single'
                    ? 'border-[#F26522] bg-orange-50/50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <span className="block text-xs font-bold text-stone-500">Compra única</span>
                {oldPrice && oldPrice > basePrice && (
                  <span className="text-xs text-stone-400 line-through">{formatBRL(oldPrice)}</span>
                )}
                <span className="block text-lg font-extrabold text-[#4A1E05]">
                  {formatBRL(basePrice)}
                </span>
                <span className="text-[11px] text-stone-500">{getInstallmentText(basePrice)}</span>
              </button>

              <button
                type="button"
                onClick={() => setPurchaseMode('club')}
                className={`border-2 p-3 text-left transition-all ${
                  purchaseMode === 'club'
                    ? 'border-[#4A1E05] bg-amber-50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <span className="flex items-center gap-1 text-xs font-extrabold text-[#D94E0F]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Clube Clair (-10% OFF)
                </span>
                <span className="mt-1 block text-lg font-extrabold text-[#4A1E05]">
                  {formatBRL(clubPrice)}
                </span>
                <span className="text-[11px] text-stone-600">
                  Compra recorrente sem mensalidade
                </span>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`${BTN.primary} flex-1 px-5 py-3 text-sm`}
              >
                <ShoppingBag className="h-4 w-4" />
                Adicionar à Sacola
              </button>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN.secondary} px-5 py-3 text-sm`}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <button
                type="button"
                onClick={() => toggleFavorite(selectedProduct.id)}
                aria-label="Favoritar produto"
                className={`h-11 w-11 ${favorited ? BTN.primary : BTN.utility}`}
              >
                <Heart className={`h-5 w-5 ${favorited ? 'fill-white text-white' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
