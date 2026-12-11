'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  TicketPercent,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { buildCartWhatsAppMessage, buildWhatsAppUrl, formatBRL, getClubPrice } from '@/lib/format';
import { STORE_INFO } from '@/data/store-info';
import { BTN } from '@/lib/button-styles';
import { DeliveryMethod, PaymentMethod } from '@/types/store';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    cartCount,
    cartSubtotal,
    appliedCoupon,
    couponDiscount,
    cartTotal,
    isAuthenticated,
    customer,
    closeCart,
    openAccount,
    updateQuantity,
    toggleItemClub,
    removeFromCart,
    removeCoupon,
    clearCart,
  } = useStore();

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('retirada');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(customer.defaultPayment);
  const [customerName, setCustomerName] = useState(isAuthenticated ? customer.name : '');
  const [customerNeighborhood, setCustomerNeighborhood] = useState(
    isAuthenticated ? customer.address : '',
  );

  useEffect(() => {
    setPaymentMethod(customer.defaultPayment);
    if (isAuthenticated) {
      setCustomerName(customer.name);
      setCustomerNeighborhood(customer.address);
    } else {
      setCustomerName('');
      setCustomerNeighborhood('');
    }
  }, [customer, isAuthenticated]);

  if (!isCartOpen) {
    return null;
  }

  const checkoutWhatsAppUrl = buildWhatsAppUrl(
    buildCartWhatsAppMessage({
      items: cart,
      subtotal: cartSubtotal,
      coupon: appliedCoupon,
      couponDiscount,
      total: cartTotal,
      deliveryMethod,
      paymentMethod,
      customerName,
      customerNeighborhood,
    }),
  );

  const handleOpenCoupons = () => {
    closeCart();
    openAccount('cupom');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
      onClick={closeCart}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-[#4A1E05] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FFD100]" />
            <div>
              <h2 className="text-base font-extrabold">Sua Sacola Clair PetShop</h2>
              <p className="text-xs text-amber-200">
                {cartCount} {cartCount === 1 ? 'item selecionado' : 'itens selecionados'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar sacola"
            className="p-1.5 text-amber-100 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Content */}
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center bg-orange-50 text-[#F26522]">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <p className="text-base font-extrabold text-[#4A1E05]">Sua sacola está vazia</p>
            <p className="mt-1 text-sm text-stone-500">
              Adicione rações, acessórios ou brinquedos e finalize rapidinho pelo WhatsApp!
            </p>
            <button
              type="button"
              onClick={closeCart}
              className={`${BTN.primary} mt-6 px-6 py-2.5 text-sm`}
            >
              Continuar comprando
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {cart.map((item) => {
                const effectivePrice = item.isClubSubscription
                  ? getClubPrice(item.unitPrice)
                  : item.unitPrice;
                return (
                  <div key={item.key} className="border border-stone-200 bg-[#FAF8F5] p-3">
                    <div className="flex gap-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="h-16 w-16 shrink-0 border border-stone-200 bg-white object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="line-clamp-2 text-xs font-extrabold text-[#4A1E05]">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Remover item"
                            className="text-stone-400 transition-colors hover:text-[#D92027]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {item.variantLabel && (
                          <p className="mt-0.5 text-[11px] font-semibold text-stone-500">
                            Opção: {item.variantLabel}
                          </p>
                        )}

                        {item.giftLabel && (
                          <span className="mt-1 inline-flex items-center gap-1 bg-[#FFD100] px-2 py-0.5 text-[10px] font-extrabold text-[#4A1E05]">
                            <Gift className="h-3 w-3" />
                            {item.giftLabel}
                          </span>
                        )}

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="flex items-center border border-stone-200 bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Diminuir quantidade"
                              className="p-1.5 text-stone-600 hover:text-[#F26522]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-extrabold text-[#4A1E05]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Aumentar quantidade"
                              className="p-1.5 text-stone-600 hover:text-[#F26522]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-extrabold text-[#4A1E05]">
                              {formatBRL(effectivePrice * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Toggle Clube Clair -10% */}
                    <button
                      type="button"
                      onClick={() => toggleItemClub(item.key)}
                      className={`mt-2.5 flex w-full items-center justify-between px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                        item.isClubSubscription
                          ? 'bg-orange-100 text-[#D94E0F]'
                          : 'bg-white text-stone-500 hover:bg-orange-50'
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        Clube Clair (-10% recorrente)
                      </span>
                      <span>{item.isClubSubscription ? 'Ativado ✓' : 'Ativar'}</span>
                    </button>
                  </div>
                );
              })}

              {/* Coupon Strip */}
              <div className="flex items-center justify-between gap-2 border border-dashed border-amber-300 bg-[#FAF6EF] px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <TicketPercent className="h-4 w-4 shrink-0 text-[#F26522]" />
                  {appliedCoupon ? (
                    <div className="text-xs">
                      <span className="font-extrabold text-[#4A1E05]">
                        Cupom {appliedCoupon.code}
                      </span>
                      {couponDiscount > 0 ? (
                        <span className="ml-1.5 font-bold text-emerald-700">
                          (-{formatBRL(couponDiscount)})
                        </span>
                      ) : (
                        <span className="block text-[10px] text-amber-700">
                          Mínimo de {formatBRL(appliedCoupon.minSubtotal ?? 0)} para ativar
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-[#4A1E05]">Tem cupom de desconto?</span>
                  )}
                </div>

                {appliedCoupon ? (
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className={`${BTN.secondary} px-3 py-1 text-[11px]`}
                  >
                    Remover
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleOpenCoupons}
                    className={`${BTN.primary} px-3 py-1 text-[11px]`}
                  >
                    Escolher cupom
                  </button>
                )}
              </div>

              {/* Delivery & Payment Options */}
              <div className="space-y-3 border border-stone-200 bg-white p-3.5">
                <p className="text-xs font-extrabold tracking-wide text-[#4A1E05] uppercase">
                  Recebimento do Pedido
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('retirada')}
                    className={`flex flex-col items-start border-2 p-2.5 text-left transition-colors ${
                      deliveryMethod === 'retirada'
                        ? 'border-[#F26522] bg-orange-50/70'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Store className="mb-1 h-4 w-4 text-[#F26522]" />
                    <span className="text-xs font-extrabold text-[#4A1E05]">Retirar na Loja</span>
                    <span className="text-[10px] font-semibold text-emerald-700">
                      Grátis • {STORE_INFO.addressLine1}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('entrega')}
                    className={`flex flex-col items-start border-2 p-2.5 text-left transition-colors ${
                      deliveryMethod === 'entrega'
                        ? 'border-[#F26522] bg-orange-50/70'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Truck className="mb-1 h-4 w-4 text-[#F26522]" />
                    <span className="text-xs font-extrabold text-[#4A1E05]">Entrega Local</span>
                    <span className="text-[10px] text-stone-500">Itaquaquecetuba e região</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome (opcional)"
                    className="w-full border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-800 placeholder-stone-400 focus:border-[#F26522] focus:bg-white focus:outline-none"
                  />

                  {deliveryMethod === 'entrega' && (
                    <input
                      type="text"
                      value={customerNeighborhood}
                      onChange={(e) => setCustomerNeighborhood(e.target.value)}
                      placeholder="Bairro / Endereço para entrega"
                      className="w-full border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-800 placeholder-stone-400 focus:border-[#F26522] focus:bg-white focus:outline-none"
                    />
                  )}
                </div>

                <div>
                  <span className="text-[11px] font-bold text-stone-500">
                    Forma de pagamento preferida:
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'pix', label: 'Pix' },
                        { id: 'cartao', label: 'Cartão' },
                        { id: 'dinheiro', label: 'Dinheiro' },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPaymentMethod(option.id)}
                        className={`py-1.5 text-xs ${
                          paymentMethod === option.id ? BTN.chipActive : BTN.chipInactive
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Checkout */}
            <div className="border-t border-stone-200 bg-white p-4">
              {couponDiscount > 0 && (
                <div className="mb-1.5 flex items-center justify-between text-xs text-emerald-700">
                  <span className="font-semibold">Desconto cupom ({appliedCoupon?.code})</span>
                  <span className="font-extrabold">-{formatBRL(couponDiscount)}</span>
                </div>
              )}

              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-bold text-stone-600">Total estimado</span>
                <span className="text-xl font-extrabold text-[#4A1E05]">
                  {formatBRL(cartTotal)}
                </span>
              </div>

              <a
                href={checkoutWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN.primary} w-full px-5 py-3.5 text-sm`}
              >
                <MessageCircle className="h-5 w-5" />
                Finalizar Pedido no WhatsApp
              </a>

              <div className="mt-2.5 flex items-center justify-between text-xs text-stone-400">
                <span>WhatsApp: {STORE_INFO.phoneShort}</span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="font-semibold text-stone-500 underline hover:text-[#D92027]"
                >
                  Limpar sacola
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
