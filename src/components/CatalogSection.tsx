'use client';

import React, { useMemo } from 'react';
import { Filter, Gift, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '@/data/products';
import { PetSpecies, ProductCategory, SortOption } from '@/types/store';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { getDiscountPercent } from '@/lib/format';
import { BTN } from '@/lib/button-styles';

interface CatalogSectionProps {
  searchQuery: string;
  activeSpecies: PetSpecies;
  activeCategory: ProductCategory;
  onlyGifts: boolean;
  onlyFavorites: boolean;
  sortBy: SortOption;
  onSpeciesChange: (species: PetSpecies) => void;
  onCategoryChange: (category: ProductCategory) => void;
  onToggleGifts: () => void;
  onToggleFavorites: () => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
}

const SPECIES_TABS: { id: PetSpecies; label: string }[] = [
  { id: 'todos', label: 'Todos os Pets' },
  { id: 'cachorros', label: 'Cachorros' },
  { id: 'gatos', label: 'Gatos' },
  { id: 'outros', label: 'Outros Pets' },
];

export function CatalogSection({
  searchQuery,
  activeSpecies,
  activeCategory,
  onlyGifts,
  onlyFavorites,
  sortBy,
  onSpeciesChange,
  onCategoryChange,
  onToggleGifts,
  onToggleFavorites,
  onSortChange,
  onResetFilters,
}: CatalogSectionProps) {
  const { favorites } = useStore();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeSpecies !== 'todos' && !product.species.includes(activeSpecies)) {
        return false;
      }
      if (activeCategory !== 'todos' && product.category !== activeCategory) {
        return false;
      }
      if (onlyGifts && !product.giftLabel) {
        return false;
      }
      if (onlyFavorites && !favorites.includes(product.id)) {
        return false;
      }
      if (query) {
        const haystack =
          `${product.name} ${product.brand} ${product.shortDescription} ${product.category}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'menor-preco':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'maior-preco':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'maior-desconto':
        sorted.sort(
          (a, b) =>
            getDiscountPercent(b.price, b.oldPrice) - getDiscountPercent(a.price, a.oldPrice),
        );
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
        break;
    }

    return sorted;
  }, [searchQuery, activeSpecies, activeCategory, onlyGifts, onlyFavorites, sortBy, favorites]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    activeSpecies !== 'todos' ||
    activeCategory !== 'todos' ||
    onlyGifts ||
    onlyFavorites;

  return (
    <section id="catalogo" className="scroll-mt-36 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Sort Bar (Petz Collection Page Style) */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-stone-200 pb-5 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#F26522] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Vitrine Completa Clair PetShop
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#4A1E05] sm:text-3xl">
              {onlyFavorites
                ? 'Seus Produtos Favoritos'
                : activeCategory === 'acessorios'
                  ? 'Coleção Acessórios & Passeio'
                  : 'Ofertas e Produtos para o seu Pet'}
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Mostrando <strong>{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'produto' : 'produtos'} disponíveis para retirada
              imediata ou entrega.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-600">
              <SlidersHorizontal className="h-4 w-4 text-[#F26522]" />
              <span>Ordenar:</span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="bg-transparent font-bold text-[#4A1E05] focus:outline-none"
              >
                <option value="relevancia">Mais relevantes</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
                <option value="maior-desconto">Maior desconto</option>
              </select>
            </label>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className={`${BTN.secondary} px-3.5 py-2 text-xs`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-7 border border-stone-200/80 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Species Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 flex items-center gap-1 text-xs font-bold text-stone-500 uppercase">
                <Filter className="h-3.5 w-3.5 text-[#F26522]" />
                Pet:
              </span>
              {SPECIES_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSpeciesChange(tab.id)}
                  className={`px-3.5 py-1.5 text-xs ${
                    activeSpecies === tab.id ? BTN.chipActive : BTN.chipInactive
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Category + Quick Flags */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onCategoryChange('todos')}
                className={`px-3 py-1.5 text-xs ${
                  activeCategory === 'todos' ? BTN.chipActive : BTN.chipInactive
                }`}
              >
                Todas Categorias
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  className={`px-3 py-1.5 text-xs ${
                    activeCategory === category.id ? BTN.chipActive : BTN.chipInactive
                  }`}
                >
                  {category.shortLabel}
                </button>
              ))}

              <button
                type="button"
                onClick={onToggleGifts}
                className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs ${
                  onlyGifts ? BTN.chipActive : BTN.chipInactive
                }`}
              >
                <Gift className="h-3.5 w-3.5" />
                Com Brinde
              </button>

              {onlyFavorites && (
                <button
                  type="button"
                  onClick={onToggleFavorites}
                  className={`${BTN.chipActive} px-3 py-1.5 text-xs`}
                >
                  Favoritos ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
            <p className="text-lg font-extrabold text-[#4A1E05]">
              Nenhum produto encontrado com esses filtros
            </p>
            <p className="mt-1 text-sm text-stone-500">
              Tente limpar os filtros ou perguntar diretamente no nosso WhatsApp — temos muito mais
              variedade na loja física!
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className={`${BTN.primary} mt-5 px-6 py-2.5 text-sm`}
            >
              <RotateCcw className="h-4 w-4" />
              Mostrar todos os produtos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
