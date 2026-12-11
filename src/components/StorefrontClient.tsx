'use client';

import React, { useState } from 'react';
import { PetSpecies, ProductCategory, SortOption } from '@/types/store';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { BenefitsBar } from '@/components/BenefitsBar';
import { CategoryStrip } from '@/components/CategoryStrip';
import { AccessoriesHighlight } from '@/components/AccessoriesHighlight';
import { CatalogSection } from '@/components/CatalogSection';
import { ClubeClairBanner } from '@/components/ClubeClairBanner';
import { StoreLocationSection } from '@/components/StoreLocationSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CustomerAccountModal } from '@/components/CustomerAccountModal';
import { ProductModal } from '@/components/ProductModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export function StorefrontClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpecies, setActiveSpecies] = useState<PetSpecies>('todos');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('todos');
  const [onlyGifts, setOnlyGifts] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('relevancia');

  const scrollToCatalog = () => {
    const element = document.getElementById('catalogo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDepartment = (opts: {
    species?: PetSpecies;
    category?: ProductCategory;
    onlyFavorites?: boolean;
    scrollToCatalog?: boolean;
  }) => {
    if (opts.species !== undefined) setActiveSpecies(opts.species);
    if (opts.category !== undefined) setActiveCategory(opts.category);
    if (opts.onlyFavorites !== undefined) setOnlyFavorites(opts.onlyFavorites);
    setOnlyGifts(false);
    if (opts.scrollToCatalog) {
      scrollToCatalog();
    }
  };

  const handleCategoryFromStrip = (category: ProductCategory) => {
    setActiveCategory(category);
    setOnlyFavorites(false);
    scrollToCatalog();
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveSpecies('todos');
    setActiveCategory('todos');
    setOnlyGifts(false);
    setOnlyFavorites(false);
    setSortBy('relevancia');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeSpecies={activeSpecies}
        activeCategory={activeCategory}
        onlyFavorites={onlyFavorites}
        onSelectDepartment={handleSelectDepartment}
      />

      <main className="flex-1">
        <HeroSection
          onExploreAccessories={() =>
            handleSelectDepartment({
              species: 'todos',
              category: 'acessorios',
              onlyFavorites: false,
              scrollToCatalog: true,
            })
          }
          onExploreAll={() =>
            handleSelectDepartment({
              species: 'todos',
              category: 'todos',
              onlyFavorites: false,
              scrollToCatalog: true,
            })
          }
        />

        <BenefitsBar />

        <CategoryStrip activeCategory={activeCategory} onSelectCategory={handleCategoryFromStrip} />

        <AccessoriesHighlight
          onViewAllAccessories={() =>
            handleSelectDepartment({
              species: 'todos',
              category: 'acessorios',
              onlyFavorites: false,
              scrollToCatalog: true,
            })
          }
        />

        <CatalogSection
          searchQuery={searchQuery}
          activeSpecies={activeSpecies}
          activeCategory={activeCategory}
          onlyGifts={onlyGifts}
          onlyFavorites={onlyFavorites}
          sortBy={sortBy}
          onSpeciesChange={setActiveSpecies}
          onCategoryChange={setActiveCategory}
          onToggleGifts={() => setOnlyGifts((prev) => !prev)}
          onToggleFavorites={() => setOnlyFavorites((prev) => !prev)}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
        />

        <ClubeClairBanner />

        <StoreLocationSection />
      </main>

      <Footer
        onSelectCategory={(category) =>
          handleSelectDepartment({
            species: 'todos',
            category,
            onlyFavorites: false,
            scrollToCatalog: true,
          })
        }
      />

      <CartDrawer />
      <CustomerAccountModal />
      <ProductModal />
      <WhatsAppFloat />
    </div>
  );
}
