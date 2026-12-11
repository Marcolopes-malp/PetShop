'use client';

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { BTN } from '@/lib/button-styles';

interface AccessoriesHighlightProps {
  onViewAllAccessories: () => void;
}

export function AccessoriesHighlight({ onViewAllAccessories }: AccessoriesHighlightProps) {
  const accessoriesProducts = PRODUCTS.filter((product) => product.isAccessoryCollection).slice(
    0,
    4,
  );

  return (
    <section className="bg-gradient-to-b from-[#FAF6EF] to-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-orange-100 px-3 py-1 text-xs font-extrabold tracking-wide text-[#D94E0F] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Coleção Especial de Acessórios
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#4A1E05] sm:text-3xl">
              Acessórios, Passeio & Conforto em Destaque
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Peitorais, camas nuvem, comedouros ergonômicos e caixas de transporte selecionados
              para o dia a dia do seu pet.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllAccessories}
            className={`${BTN.secondary} w-fit px-5 py-2.5 text-xs`}
          >
            Ver todos os acessórios
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {accessoriesProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
