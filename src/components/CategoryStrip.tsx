'use client';

import React from 'react';
import Image from 'next/image';
import { CATEGORIES } from '@/data/products';
import { ProductCategory } from '@/types/store';

interface CategoryStripProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
}

export function CategoryStrip({ activeCategory, onSelectCategory }: CategoryStripProps) {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold tracking-wider text-[#F26522] uppercase">
              Navegue por Departamento
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#4A1E05]">
              Tudo para a rotina do seu pet
            </h2>
          </div>

          {activeCategory !== 'todos' && (
            <button
              type="button"
              onClick={() => onSelectCategory('todos')}
              className="text-xs font-bold text-[#F26522] underline underline-offset-4 hover:text-[#D94E0F]"
            >
              Ver todas as categorias
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(isSelected ? 'todos' : category.id)}
                className={`group flex flex-col items-center border-2 p-4 text-center transition-all hover:-translate-y-1 hover:shadow-md ${
                  isSelected
                    ? 'border-[#F26522] bg-orange-50/70 shadow-sm'
                    : 'border-stone-200/80 bg-white hover:border-orange-300'
                }`}
              >
                <div className="mb-3 flex h-20 w-20 items-center justify-center overflow-hidden border-2 border-amber-100 bg-white p-1.5 shadow-inner transition-transform group-hover:scale-105">
                  <Image
                    src={category.image}
                    alt={category.label}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="text-sm font-extrabold text-[#4A1E05]">{category.shortLabel}</span>
                <span className="mt-1 line-clamp-2 text-[11px] leading-snug text-stone-500">
                  {category.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
