'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Eye, Gift, Heart, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { Product } from '@/types/store';
import { useStore } from '@/context/StoreContext';
import { formatBRL, getClubPrice, getDiscountPercent, getInstallmentText } from '@/lib/format';
import { BTN } from '@/lib/button-styles';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleFavorite, isFavorite, openProductModal } = useStore();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);

  const selectedVariant = product.variants?.[selectedVariantIndex];
  const displayPrice = selectedVariant ? selectedVariant.price : product.price;
  const displayOldPrice = selectedVariant ? selectedVariant.oldPrice : product.oldPrice;
  const discountPercent = getDiscountPercent(displayPrice, displayOldPrice);
  const clubPrice = getClubPrice(displayPrice);
  const favorited = isFavorite(product.id);

  return (
    <article className="group relative flex flex-col overflow-hidden border border-stone-200/90 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg">
      {/* Top Badges & Favorite */}
      <div className="absolute top-3 right-3 left-3 z-10 flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          {discountPercent > 0 && (
            <span className="inline-flex w-fit items-center bg-[#D92027] px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-sm">
              -{discountPercent}% OFF
            </span>
          )}
          {product.badge && (
            <span className="inline-flex w-fit items-center bg-[#4A1E05] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#FFD100] uppercase">
              {product.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={favorited ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          className={`h-8 w-8 ${favorited ? BTN.primary : BTN.utility}`}
        >
          <Heart className={`h-4 w-4 ${favorited ? 'fill-white text-white' : ''}`} />
        </button>
      </div>

      {/* Product Image */}
      <button
        type="button"
        onClick={() => openProductModal(product)}
        className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-white p-4"
      >
        <Image
          src={product.image}
          alt={product.name}
          width={360}
          height={360}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#4A1E05] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          <Eye className="h-3.5 w-3.5 text-[#F26522]" />
          Espiar
        </span>
      </button>

      {/* Gift Highlight Strip */}
      {product.giftLabel && (
        <div className="flex items-center justify-center gap-1.5 bg-[#FFD100] px-3 py-1.5 text-xs font-extrabold text-[#4A1E05]">
          <Gift className="h-3.5 w-3.5 shrink-0" />
          <span>{product.giftLabel}</span>
        </div>
      )}

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-wide text-stone-400 uppercase">
            {product.brand}
          </span>
          <div className="flex items-center gap-1 text-xs font-semibold text-stone-600">
            <Star className="h-3.5 w-3.5 fill-[#FFD100] text-[#E5A900]" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-stone-400">({product.reviewCount})</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => openProductModal(product)}
          className="line-clamp-2 text-left text-sm leading-snug font-bold text-stone-800 transition-colors hover:text-[#F26522]"
        >
          {product.name}
        </button>

        {/* Variant Selector (Petz Style Pills) */}
        {product.variants && product.variants.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {product.variants.map((variant, index) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedVariantIndex(index)}
                className={`px-2 py-0.5 text-[11px] ${
                  selectedVariantIndex === index ? BTN.chipActive : BTN.chipInactive
                }`}
              >
                {variant.label}
              </button>
            ))}
          </div>
        )}

        {/* Pricing Block (Petz Style: Old Price + Main Price + Club Price) */}
        <div className="mt-auto pt-3.5">
          {displayOldPrice && displayOldPrice > displayPrice ? (
            <p className="text-xs text-stone-400 line-through">{formatBRL(displayOldPrice)}</p>
          ) : (
            <div className="h-4" />
          )}

          <p className="text-xl font-extrabold text-[#4A1E05]">{formatBRL(displayPrice)}</p>
          <p className="text-[11px] text-stone-500">{getInstallmentText(displayPrice)}</p>

          <div className="mt-2 flex items-center justify-between border border-orange-200/80 bg-orange-50/80 px-2.5 py-1.5">
            <span className="flex items-center gap-1 text-[11px] font-bold text-[#D94E0F]">
              <Sparkles className="h-3 w-3" />
              Clube Clair
            </span>
            <span className="text-xs font-extrabold text-[#4A1E05]">{formatBRL(clubPrice)}</span>
          </div>

          <button
            type="button"
            onClick={() =>
              addToCart({
                product,
                variant: selectedVariant,
              })
            }
            className={`${BTN.primary} mt-3 w-full px-4 py-2.5 text-xs`}
          >
            <ShoppingBag className="h-4 w-4" />
            Adicionar à Sacola
          </button>
        </div>
      </div>
    </article>
  );
}
