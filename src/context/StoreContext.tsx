'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AccountTab,
  CartItem,
  Coupon,
  CustomerProfile,
  Product,
  ProductVariant,
  SavedCard,
} from '@/types/store';
import { getClubPrice, getCouponDiscount } from '@/lib/format';
import { AVAILABLE_COUPONS, DEFAULT_CUSTOMER_PROFILE } from '@/data/customer';

interface AddToCartOptions {
  product: Product;
  variant?: ProductVariant;
  quantity?: number;
  isClubSubscription?: boolean;
}

interface StoreContextValue {
  cart: CartItem[];
  favorites: string[];
  isCartOpen: boolean;
  selectedProduct: Product | null;
  toastMessage: string | null;
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: Coupon | null;
  couponDiscount: number;
  cartTotal: number;
  isAuthenticated: boolean;
  customer: CustomerProfile;
  isAccountOpen: boolean;
  activeAccountTab: AccountTab;
  openCart: () => void;
  closeCart: () => void;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;
  openAccount: (tab?: AccountTab) => void;
  closeAccount: () => void;
  setActiveAccountTab: (tab: AccountTab) => void;
  updateCustomerProfile: (updates: Partial<CustomerProfile>) => void;
  addSavedCard: (card: Omit<SavedCard, 'id'>) => void;
  removeSavedCard: (cardId: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  loginCustomer: (name: string, email: string, phone?: string) => void;
  logoutCustomer: () => void;
  addToCart: (options: AddToCartOptions) => void;
  updateQuantity: (key: string, quantity: number) => void;
  toggleItemClub: (key: string) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'clair-petshop-cart-v1';
const FAVORITES_STORAGE_KEY = 'clair-petshop-favorites-v1';
const CUSTOMER_STORAGE_KEY = 'clair-petshop-customer-v1';
const AUTH_STORAGE_KEY = 'clair-petshop-auth-v1';
const COUPON_STORAGE_KEY = 'clair-petshop-coupon-v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [customer, setCustomer] = useState<CustomerProfile>(DEFAULT_CUSTOMER_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [activeAccountTab, setActiveAccountTab] = useState<AccountTab>('minha-conta');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setCart(JSON.parse(savedCart) as CartItem[]);
      }
      const savedFavorites = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites) as string[]);
      }
      const savedCustomer = window.localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (savedCustomer) {
        setCustomer({
          ...DEFAULT_CUSTOMER_PROFILE,
          ...(JSON.parse(savedCustomer) as Partial<CustomerProfile>),
        });
      }
      const savedAuth = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedAuth !== null) {
        setIsAuthenticated(savedAuth === 'true');
      }
      const savedCoupon = window.localStorage.getItem(COUPON_STORAGE_KEY);
      if (savedCoupon) {
        setAppliedCouponCode(savedCoupon);
      }
    } catch {
      // Ignore storage parsing errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore quota errors
    }
  }, [favorites, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
      window.localStorage.setItem(AUTH_STORAGE_KEY, String(isAuthenticated));
      if (appliedCouponCode) {
        window.localStorage.setItem(COUPON_STORAGE_KEY, appliedCouponCode);
      } else {
        window.localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }, [customer, isAuthenticated, appliedCouponCode, isHydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const openAccount = useCallback((tab: AccountTab = 'minha-conta') => {
    setActiveAccountTab(tab);
    setIsAccountOpen(true);
  }, []);

  const closeAccount = useCallback(() => {
    setIsAccountOpen(false);
  }, []);

  const updateCustomerProfile = useCallback(
    (updates: Partial<CustomerProfile>) => {
      setCustomer((prev) => ({ ...prev, ...updates }));
      showToast('Dados da sua conta foram atualizados!');
    },
    [showToast],
  );

  const addSavedCard = useCallback(
    (card: Omit<SavedCard, 'id'>) => {
      const newCard: SavedCard = {
        ...card,
        id: `card-${Date.now()}`,
      };
      setCustomer((prev) => ({
        ...prev,
        defaultPayment: 'cartao',
        savedCards: [newCard, ...prev.savedCards],
      }));
      showToast('Cartão salvo com sucesso!');
    },
    [showToast],
  );

  const removeSavedCard = useCallback(
    (cardId: string) => {
      setCustomer((prev) => ({
        ...prev,
        savedCards: prev.savedCards.filter((card) => card.id !== cardId),
      }));
      showToast('Cartão removido.');
    },
    [showToast],
  );

  const applyCoupon = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const normalized = rawCode.trim().toUpperCase();
      const found = AVAILABLE_COUPONS.find((coupon) => coupon.code === normalized);
      if (!found) {
        return { ok: false, message: 'Cupom inválido ou expirado. Tente CLAIR10.' };
      }
      setAppliedCouponCode(found.code);
      showToast(`Cupom ${found.code} aplicado na sua sacola!`);
      return { ok: true, message: `Cupom ${found.code} ativado com sucesso!` };
    },
    [showToast],
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode(null);
    showToast('Cupom removido.');
  }, [showToast]);

  const loginCustomer = useCallback(
    (name: string, email: string, phone?: string) => {
      setCustomer((prev) => ({
        ...prev,
        name: name.trim() || prev.name,
        email: email.trim() || prev.email,
        phone: phone?.trim() || prev.phone,
      }));
      setIsAuthenticated(true);
      showToast(`Bem-vindo(a), ${name.trim() || 'Cliente'}!`);
    },
    [showToast],
  );

  const logoutCustomer = useCallback(() => {
    setIsAuthenticated(false);
    setIsAccountOpen(false);
    showToast('Você saiu da sua conta.');
  }, [showToast]);

  const addToCart = useCallback(
    ({ product, variant, quantity = 1, isClubSubscription = false }: AddToCartOptions) => {
      const chosenVariant = variant ?? product.variants?.[0];
      const variantLabel = chosenVariant?.label;
      const unitPrice = chosenVariant ? chosenVariant.price : product.price;
      const key = `${product.id}::${chosenVariant?.id ?? 'default'}::${isClubSubscription ? 'club' : 'single'}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            brand: product.brand,
            image: product.image,
            variantLabel,
            unitPrice,
            quantity,
            isClubSubscription,
            giftLabel: product.giftLabel,
          },
        ];
      });

      showToast(`${product.name} adicionado à sacola!`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  }, []);

  const toggleItemClub = useCallback((key: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, isClubSubscription: !item.isClubSubscription } : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleFavorite = useCallback(
    (productId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Produto removido dos favoritos.');
          return prev.filter((id) => id !== productId);
        }
        showToast('Produto salvo nos favoritos!');
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const isFavorite = useCallback((productId: string) => favorites.includes(productId), [favorites]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((acc, item) => {
        const effectivePrice = item.isClubSubscription
          ? getClubPrice(item.unitPrice)
          : item.unitPrice;
        return acc + effectivePrice * item.quantity;
      }, 0),
    [cart],
  );

  const appliedCoupon = useMemo(
    () => AVAILABLE_COUPONS.find((coupon) => coupon.code === appliedCouponCode) ?? null,
    [appliedCouponCode],
  );

  const couponDiscount = useMemo(
    () => getCouponDiscount(cartSubtotal, appliedCoupon),
    [cartSubtotal, appliedCoupon],
  );

  const cartTotal = useMemo(
    () => Math.max(0, Number((cartSubtotal - couponDiscount).toFixed(2))),
    [cartSubtotal, couponDiscount],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      favorites,
      isCartOpen,
      selectedProduct,
      toastMessage,
      cartCount,
      cartSubtotal,
      appliedCoupon,
      couponDiscount,
      cartTotal,
      isAuthenticated,
      customer,
      isAccountOpen,
      activeAccountTab,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openProductModal: (product) => setSelectedProduct(product),
      closeProductModal: () => setSelectedProduct(null),
      openAccount,
      closeAccount,
      setActiveAccountTab,
      updateCustomerProfile,
      addSavedCard,
      removeSavedCard,
      applyCoupon,
      removeCoupon,
      loginCustomer,
      logoutCustomer,
      addToCart,
      updateQuantity,
      toggleItemClub,
      removeFromCart,
      clearCart,
      toggleFavorite,
      isFavorite,
    }),
    [
      cart,
      favorites,
      isCartOpen,
      selectedProduct,
      toastMessage,
      cartCount,
      cartSubtotal,
      appliedCoupon,
      couponDiscount,
      cartTotal,
      isAuthenticated,
      customer,
      isAccountOpen,
      activeAccountTab,
      openAccount,
      closeAccount,
      updateCustomerProfile,
      addSavedCard,
      removeSavedCard,
      applyCoupon,
      removeCoupon,
      loginCustomer,
      logoutCustomer,
      addToCart,
      updateQuantity,
      toggleItemClub,
      removeFromCart,
      clearCart,
      toggleFavorite,
      isFavorite,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore deve ser utilizado dentro de um StoreProvider');
  }
  return ctx;
}
