'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronDown,
  CreditCard,
  Heart,
  LogOut,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  TicketPercent,
  User,
  UserCircle2,
  X,
} from 'lucide-react';
import { STORE_INFO } from '@/data/store-info';
import { PRODUCTS } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { formatBRL } from '@/lib/format';
import { BTN } from '@/lib/button-styles';
import { AccountTab, PetSpecies, ProductCategory } from '@/types/store';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeSpecies: PetSpecies;
  activeCategory: ProductCategory;
  onlyFavorites: boolean;
  onSelectDepartment: (opts: {
    species?: PetSpecies;
    category?: ProductCategory;
    onlyOffers?: boolean;
    onlyFavorites?: boolean;
    scrollToCatalog?: boolean;
  }) => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  activeSpecies,
  activeCategory,
  onlyFavorites,
  onSelectDepartment,
}: HeaderProps) {
  const {
    cartCount,
    cartTotal,
    favorites,
    appliedCoupon,
    isAuthenticated,
    customer,
    openCart,
    openProductModal,
    openAccount,
    logoutCustomer,
  } = useStore();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) {
        setIsSearchFocused(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const searchSuggestions = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return [];
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(trimmed) ||
        product.brand.toLowerCase().includes(trimmed) ||
        product.shortDescription.toLowerCase().includes(trimmed) ||
        product.category.toLowerCase().includes(trimmed),
    ).slice(0, 5);
  }, [searchQuery]);

  const firstName = customer.name.trim().split(' ')[0] || 'Cliente';

  const handleOpenAccountTab = (tab: AccountTab) => {
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
    openAccount(tab);
  };

  const handleLogout = () => {
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
    logoutCustomer();
  };

  const navItems: {
    label: string;
    highlight?: boolean;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      label: 'Todas as Ofertas',
      highlight: true,
      active: activeSpecies === 'todos' && activeCategory === 'todos' && !onlyFavorites,
      onClick: () =>
        onSelectDepartment({
          species: 'todos',
          category: 'todos',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
    {
      label: 'Coleção Acessórios',
      active: activeCategory === 'acessorios',
      onClick: () =>
        onSelectDepartment({
          species: 'todos',
          category: 'acessorios',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
    {
      label: 'Cachorros',
      active: activeSpecies === 'cachorros' && activeCategory === 'todos',
      onClick: () =>
        onSelectDepartment({
          species: 'cachorros',
          category: 'todos',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
    {
      label: 'Gatos',
      active: activeSpecies === 'gatos' && activeCategory === 'todos',
      onClick: () =>
        onSelectDepartment({
          species: 'gatos',
          category: 'todos',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
    {
      label: 'Rações',
      active: activeCategory === 'racoes',
      onClick: () =>
        onSelectDepartment({
          species: 'todos',
          category: 'racoes',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
    {
      label: 'Camas & Conforto',
      active: activeCategory === 'conforto',
      onClick: () =>
        onSelectDepartment({
          species: 'todos',
          category: 'conforto',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
    {
      label: 'Brinquedos',
      active: activeCategory === 'brinquedos',
      onClick: () =>
        onSelectDepartment({
          species: 'todos',
          category: 'brinquedos',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
    {
      label: 'Higiene & Saúde',
      active: activeCategory === 'higiene' || activeCategory === 'saude',
      onClick: () =>
        onSelectDepartment({
          species: 'todos',
          category: 'higiene',
          onlyFavorites: false,
          scrollToCatalog: true,
        }),
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Utility Bar (Clean, without WhatsApp clutter) */}
      <div className="bg-[#4A1E05] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <a
            href="#onde-estamos"
            className="flex items-center gap-1.5 text-amber-100 transition-colors hover:text-[#FFD100]"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFD100]" />
            <span className="font-medium">
              {STORE_INFO.addressLine1} — {STORE_INFO.addressLine2}
            </span>
          </a>

          <div className="hidden items-center gap-4 md:flex">
            <span className="flex items-center gap-1 text-amber-100/90">
              <Sparkles className="h-3.5 w-3.5 text-[#FFD100]" />
              Retirada grátis na loja • Entrega rápida em Itaquaquecetuba
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-stone-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8">
          {/* Mobile menu button + Brand Logo */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Abrir menu de departamentos"
              className="inline-flex items-center justify-center border border-stone-200 p-2 text-[#4A1E05] transition-colors hover:bg-stone-100 lg:hidden"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <a
              href="#topo"
              onClick={() =>
                onSelectDepartment({
                  species: 'todos',
                  category: 'todos',
                  onlyFavorites: false,
                })
              }
              className="flex shrink-0 items-center gap-2.5"
            >
              <Image
                src={STORE_INFO.logoPath}
                alt={STORE_INFO.name}
                width={140}
                height={56}
                priority
                className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
              />
              <div className="hidden xl:block">
                <p className="text-[11px] font-semibold tracking-wide text-[#F26522] uppercase">
                  Loja Oficial
                </p>
                <p className="text-xs font-medium text-stone-500">Itaquaquecetuba • SP</p>
              </div>
            </a>
          </div>

          {/* Search Bar (Petz Style) */}
          <div ref={searchRef} className="relative hidden max-w-2xl flex-1 md:block">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="O que seu pet precisa hoje? Ex.: ração sênior, peitoral, cama..."
                className="w-full border-2 border-stone-200 bg-stone-50 py-2.5 pr-12 pl-5 text-sm text-stone-800 placeholder-stone-400 transition-all focus:border-[#F26522] focus:bg-white focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpar busca"
                  className="absolute right-11 p-1 text-stone-400 hover:text-stone-700"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
              <button
                type="button"
                aria-label="Buscar produtos"
                onClick={() => {
                  setIsSearchFocused(false);
                  onSelectDepartment({ scrollToCatalog: true });
                }}
                className={`absolute right-1.5 flex h-8 w-8 ${BTN.primary}`}
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            {/* Instant Suggestions Dropdown */}
            {isSearchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden border border-stone-200 bg-white shadow-xl">
                {searchSuggestions.length > 0 ? (
                  <ul className="divide-y divide-stone-100">
                    {searchSuggestions.map((product) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setIsSearchFocused(false);
                            openProductModal(product);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-amber-50/70"
                        >
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={44}
                            height={44}
                            className="h-11 w-11 shrink-0 border border-stone-100 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-stone-800">
                              {product.name}
                            </p>
                            <p className="text-xs text-stone-500">{product.brand}</p>
                          </div>
                          <span className="shrink-0 text-sm font-bold text-[#F26522]">
                            {formatBRL(product.price)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-5 text-center text-sm text-stone-500">
                    Nenhum produto encontrado para &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Buttons: Favoritos + Sacola + Área do Cliente (full direita) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Favorites Button */}
            <button
              type="button"
              onClick={() =>
                onSelectDepartment({
                  onlyFavorites: !onlyFavorites,
                  scrollToCatalog: true,
                })
              }
              aria-label="Ver favoritos"
              className={`relative p-2.5 ${onlyFavorites ? BTN.primary : BTN.utility}`}
            >
              <Heart className={`h-5 w-5 ${onlyFavorites ? 'fill-white text-white' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center bg-[#4A1E05] px-1 text-[10px] font-bold text-white">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label="Abrir sacola de compras"
              className={`${BTN.primary} px-3.5 py-2 sm:px-4`}
            >
              <div className="relative">
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center bg-[#4A1E05] px-1 text-[11px] font-extrabold text-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden text-left leading-tight sm:block">
                <span className="block text-[10px] font-medium text-orange-100">Sacola</span>
                <span className="text-xs font-extrabold">{formatBRL(cartTotal)}</span>
              </div>
            </button>

            {/* Customer Profile Dropdown (Full Right) */}
            <div ref={profileRef} className="relative">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                  aria-expanded={isProfileMenuOpen}
                  aria-haspopup="menu"
                  className={`gap-2 px-3 py-1.5 text-left sm:px-3.5 ${
                    isProfileMenuOpen ? BTN.primary : BTN.utility
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center text-xs font-extrabold ${
                      isProfileMenuOpen ? 'bg-white text-[#F26522]' : 'bg-[#F26522] text-white'
                    }`}
                  >
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden leading-tight sm:block">
                    <span
                      className={`block text-[10px] font-medium ${
                        isProfileMenuOpen ? 'text-orange-100' : 'text-stone-500'
                      }`}
                    >
                      Área do Cliente
                    </span>
                    <span
                      className={`flex items-center gap-1 text-xs font-extrabold ${
                        isProfileMenuOpen ? 'text-white' : 'text-[#4A1E05]'
                      }`}
                    >
                      {firstName}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isProfileMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </div>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => openAccount('minha-conta')}
                  className={`${BTN.utility} gap-2 px-3 py-2 sm:px-4`}
                >
                  <UserCircle2 className="h-5 w-5 text-[#F26522]" />
                  <div className="hidden text-left leading-tight sm:block">
                    <span className="block text-[10px] font-medium text-stone-500">
                      Área do Cliente
                    </span>
                    <span className="text-xs font-extrabold text-[#4A1E05]">Entrar</span>
                  </div>
                </button>
              )}

              {/* Profile Menu Dropdown */}
              {isAuthenticated && isProfileMenuOpen && (
                <div
                  role="menu"
                  className="absolute top-full right-0 z-50 mt-2 w-64 overflow-hidden border border-stone-200 bg-white shadow-xl"
                >
                  <div className="border-b border-stone-100 bg-[#FAF6EF] px-4 py-3">
                    <p className="truncate text-sm font-extrabold text-[#4A1E05]">
                      {customer.name}
                    </p>
                    <p className="truncate text-xs text-stone-500">{customer.email}</p>
                  </div>

                  <div className="p-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleOpenAccountTab('minha-conta')}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm font-semibold text-stone-700 transition-colors hover:bg-amber-50 hover:text-[#4A1E05]"
                    >
                      <User className="h-4 w-4 text-[#F26522]" />
                      <span>Minha conta</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleOpenAccountTab('pagamento')}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm font-semibold text-stone-700 transition-colors hover:bg-amber-50 hover:text-[#4A1E05]"
                    >
                      <CreditCard className="h-4 w-4 text-[#F26522]" />
                      <span>Pagamento</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleOpenAccountTab('cupom')}
                      className="flex w-full items-center justify-between gap-2.5 px-3 py-2.5 text-left text-sm font-semibold text-stone-700 transition-colors hover:bg-amber-50 hover:text-[#4A1E05]"
                    >
                      <span className="flex items-center gap-2.5">
                        <TicketPercent className="h-4 w-4 text-[#F26522]" />
                        <span>Cupom</span>
                      </span>
                      {appliedCoupon ? (
                        <span className="bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                          {appliedCoupon.code}
                        </span>
                      ) : (
                        <span className="bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-[#4A1E05]">
                          3 ativos
                        </span>
                      )}
                    </button>

                    <div className="my-1 border-t border-stone-100" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm font-bold text-[#D92027] transition-colors hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sair</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="px-4 pb-3 md:hidden">
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar rações, acessórios, camas..."
              className="w-full border border-stone-200 bg-stone-50 py-2 pr-10 pl-4 text-sm text-stone-800 placeholder-stone-400 focus:border-[#F26522] focus:bg-white focus:outline-none"
            />
            <Search className="pointer-events-none absolute right-3.5 h-4 w-4 text-[#F26522]" />
          </div>
        </div>
      </div>

      {/* Desktop Department Navigation Bar (Petz Style) */}
      <nav
        aria-label="Departamentos"
        className="hidden border-b border-stone-200 bg-white lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`shrink-0 px-3.5 py-1.5 text-xs ${
                  item.active ? BTN.chipActive : BTN.chipInactive
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <a
            href="#onde-estamos"
            className="shrink-0 px-3 py-1.5 text-xs font-bold text-[#4A1E05] transition-colors hover:text-[#F26522]"
          >
            Nossa Loja Física →
          </a>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {isMobileMenuOpen && (
        <div className="border-b border-stone-200 bg-white px-4 py-3 shadow-lg lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.onClick();
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-2 text-left text-xs ${
                  item.active ? BTN.chipActive : BTN.chipInactive
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-3 border border-stone-200 bg-[#FAF6EF] p-2.5">
            <p className="mb-2 text-[11px] font-extrabold tracking-wide text-[#4A1E05] uppercase">
              Área do Cliente
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleOpenAccountTab('minha-conta')}
                className={`${BTN.utility} justify-start gap-1.5 px-2.5 py-2 text-xs`}
              >
                <User className="h-3.5 w-3.5 text-[#F26522]" />
                Minha conta
              </button>
              <button
                type="button"
                onClick={() => handleOpenAccountTab('pagamento')}
                className={`${BTN.utility} justify-start gap-1.5 px-2.5 py-2 text-xs`}
              >
                <CreditCard className="h-3.5 w-3.5 text-[#F26522]" />
                Pagamento
              </button>
              <button
                type="button"
                onClick={() => handleOpenAccountTab('cupom')}
                className={`${BTN.utility} justify-start gap-1.5 px-2.5 py-2 text-xs`}
              >
                <TicketPercent className="h-3.5 w-3.5 text-[#F26522]" />
                Cupom
              </button>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`${BTN.utility} justify-start gap-1.5 px-2.5 py-2 text-xs`}
                >
                  <LogOut className="h-3.5 w-3.5 text-[#F26522]" />
                  Sair
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleOpenAccountTab('minha-conta')}
                  className={`${BTN.primary} justify-start gap-1.5 px-2.5 py-2 text-xs`}
                >
                  <UserCircle2 className="h-3.5 w-3.5" />
                  Entrar
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
