'use client';

import React, { useEffect, useState } from 'react';
import {
  Check,
  CreditCard,
  LogIn,
  LogOut,
  PawPrint,
  Plus,
  ShieldCheck,
  Tag,
  TicketPercent,
  Trash2,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { AVAILABLE_COUPONS } from '@/data/customer';
import { BTN } from '@/lib/button-styles';
import { AccountTab, CustomerProfile, PaymentMethod } from '@/types/store';

export function CustomerAccountModal() {
  const {
    isAccountOpen,
    activeAccountTab,
    isAuthenticated,
    customer,
    appliedCoupon,
    closeAccount,
    setActiveAccountTab,
    updateCustomerProfile,
    addSavedCard,
    removeSavedCard,
    applyCoupon,
    removeCoupon,
    loginCustomer,
    logoutCustomer,
  } = useStore();

  // Minha Conta form state
  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [address, setAddress] = useState(customer.address);
  const [petName, setPetName] = useState(customer.petName);
  const [petSpecies, setPetSpecies] = useState<CustomerProfile['petSpecies']>(customer.petSpecies);

  // Login form state (when logged out)
  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPhone, setLoginPhone] = useState('');

  // Pagamento: new card form state
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [cardBrand, setCardBrand] = useState('Visa');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');

  // Cupom manual input state
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );

  useEffect(() => {
    setName(customer.name);
    setEmail(customer.email);
    setPhone(customer.phone);
    setAddress(customer.address);
    setPetName(customer.petName);
    setPetSpecies(customer.petSpecies);
  }, [customer, isAccountOpen]);

  useEffect(() => {
    if (!isAccountOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeAccount();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAccountOpen, closeAccount]);

  if (!isAccountOpen) {
    return null;
  }

  const handleSaveProfile = (event: React.FormEvent) => {
    event.preventDefault();
    updateCustomerProfile({
      name: name.trim() || customer.name,
      email: email.trim() || customer.email,
      phone: phone.trim(),
      address: address.trim(),
      petName: petName.trim(),
      petSpecies,
    });
  };

  const handleAddCard = (event: React.FormEvent) => {
    event.preventDefault();
    const digits = cardNumber.replace(/\D/g, '');
    const last4 = digits.slice(-4) || '0000';
    addSavedCard({
      brand: cardBrand,
      last4,
      holderName: cardHolder.trim().toUpperCase() || customer.name.toUpperCase(),
      expiry: cardExpiry.trim() || '12/29',
    });
    setCardNumber('');
    setCardHolder('');
    setCardExpiry('');
    setIsAddingCard(false);
  };

  const handleApplyCouponSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = applyCoupon(couponInput);
    setCouponFeedback(result);
    if (result.ok) {
      setCouponInput('');
    }
  };

  const handleLoginSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    loginCustomer(loginName || customer.name, loginEmail || customer.email, loginPhone);
    setLoginName('');
    setLoginEmail('');
    setLoginPhone('');
  };

  const handleSelectDefaultPayment = (method: PaymentMethod) => {
    updateCustomerProfile({ defaultPayment: method });
  };

  const menuTabs: {
    id: AccountTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'minha-conta', label: 'Minha conta', icon: User },
    { id: 'pagamento', label: 'Pagamento', icon: CreditCard },
    { id: 'cupom', label: 'Cupom', icon: TicketPercent },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Área do Cliente Clair PetShop"
      onClick={closeAccount}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-[#4A1E05] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-[#FFD100] text-sm font-extrabold text-[#4A1E05]">
              {isAuthenticated ? customer.name.trim().charAt(0).toUpperCase() || 'C' : '🐾'}
            </div>
            <div>
              <h2 className="text-base font-extrabold">Área do Cliente • Clair PetShop</h2>
              <p className="text-xs text-amber-200">
                {isAuthenticated
                  ? `Conectado como ${customer.name}`
                  : 'Entre para gerenciar sua conta, pagamentos e cupons'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAccount}
            aria-label="Fechar área do cliente"
            className="p-1.5 text-amber-100 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {!isAuthenticated ? (
          /* Signed-Out View: Clean Sign-In Form */
          <div className="overflow-y-auto p-6 sm:p-10">
            <div className="mx-auto max-w-md border border-stone-200 bg-[#FAF8F5] p-6 sm:p-8">
              <div className="mb-5 flex flex-col items-center text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center bg-orange-100 text-[#F26522]">
                  <LogIn className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-extrabold text-[#4A1E05]">Entrar na sua conta</h3>
                <p className="mt-1 text-xs text-stone-500">
                  Acesse seus dados, formas de pagamento salvas e cupons exclusivos da Clair
                  PetShop.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-stone-600">Seu nome</label>
                  <input
                    type="text"
                    required
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="Ex.: Maria Silva"
                    className="w-full border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#F26522] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-stone-600">E-mail</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="seuemail@exemplo.com"
                    className="w-full border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#F26522] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-stone-600">
                    Telefone / WhatsApp (opcional)
                  </label>
                  <input
                    type="tel"
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#F26522] focus:outline-none"
                  />
                </div>
                <button type="submit" className={`${BTN.primary} mt-2 w-full px-5 py-3 text-sm`}>
                  <LogIn className="h-4 w-4" />
                  Entrar na Área do Cliente
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Signed-In View: Sidebar + Tab Content */
          <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
            {/* Sidebar Navigation */}
            <aside className="border-b border-stone-200 bg-[#FAF6EF] p-4 md:col-span-4 md:border-r md:border-b-0">
              <nav
                aria-label="Menu do perfil"
                className="flex flex-row gap-1.5 overflow-x-auto md:flex-col"
              >
                {menuTabs.map(({ id, label, icon: Icon }) => {
                  const isActive = activeAccountTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveAccountTab(id)}
                      className={`flex shrink-0 items-center justify-between gap-2.5 px-3.5 py-2.5 text-sm ${
                        isActive ? BTN.chipActive : BTN.chipInactive
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-[#F26522]'}`} />
                        {label}
                      </span>
                      {id === 'cupom' && appliedCoupon && (
                        <span
                          className={`px-2 py-0.5 text-[10px] font-extrabold ${
                            isActive ? 'bg-white text-[#F26522]' : 'bg-[#F26522] text-white'
                          }`}
                        >
                          Ativo
                        </span>
                      )}
                    </button>
                  );
                })}

                <div className="hidden border-t border-stone-200/80 pt-2 md:mt-4 md:block">
                  <button
                    type="button"
                    onClick={logoutCustomer}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-sm font-bold text-[#D92027] transition-colors hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Sair
                  </button>
                </div>
              </nav>

              {/* Mobile Sign Out */}
              <div className="mt-2 flex justify-end md:hidden">
                <button
                  type="button"
                  onClick={logoutCustomer}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold text-[#D92027] hover:bg-red-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sair da conta
                </button>
              </div>
            </aside>

            {/* Main Tab Content */}
            <div className="p-6 md:col-span-8">
              {activeAccountTab === 'minha-conta' && (
                <div>
                  <h3 className="text-lg font-extrabold text-[#4A1E05]">Minha conta</h3>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Mantenha seus dados e os do seu pet atualizados para agilizar seus pedidos.
                  </p>

                  <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-600">
                          Nome completo
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#F26522] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-600">
                          E-mail
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#F26522] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-600">
                          Telefone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#F26522] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-600">
                          Endereço / Bairro para entrega
                        </label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-800 focus:border-[#F26522] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="border border-amber-200/70 bg-amber-50/50 p-4">
                      <p className="mb-3 flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#4A1E05] uppercase">
                        <PawPrint className="h-4 w-4 text-[#F26522]" />
                        Perfil do seu Pet
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold text-stone-600">
                            Nome do pet
                          </label>
                          <input
                            type="text"
                            value={petName}
                            onChange={(e) => setPetName(e.target.value)}
                            placeholder="Ex.: Thor, Mel, Luna..."
                            className="w-full border border-stone-200 bg-white px-3.5 py-2 text-sm text-stone-800 focus:border-[#F26522] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold text-stone-600">
                            Espécie
                          </label>
                          <select
                            value={petSpecies}
                            onChange={(e) =>
                              setPetSpecies(e.target.value as CustomerProfile['petSpecies'])
                            }
                            className="w-full border border-stone-200 bg-white px-3.5 py-2 text-sm text-stone-800 focus:border-[#F26522] focus:outline-none"
                          >
                            <option value="Cachorro">Cachorro</option>
                            <option value="Gato">Gato</option>
                            <option value="Outro">Outro pet</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button type="submit" className={`${BTN.primary} px-6 py-2.5 text-sm`}>
                        <Check className="h-4 w-4" />
                        Salvar alterações
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeAccountTab === 'pagamento' && (
                <div>
                  <h3 className="text-lg font-extrabold text-[#4A1E05]">Formas de Pagamento</h3>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Escolha sua forma preferida para agilizar a finalização dos pedidos na sacola.
                  </p>

                  {/* Preferred payment method */}
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        {
                          id: 'pix',
                          title: 'Pix',
                          desc: 'Aprovação na hora',
                        },
                        {
                          id: 'cartao',
                          title: 'Cartão',
                          desc: 'Até 4x sem juros',
                        },
                        {
                          id: 'dinheiro',
                          title: 'Dinheiro',
                          desc: 'Na loja ou entrega',
                        },
                      ] as const
                    ).map((option) => {
                      const active = customer.defaultPayment === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectDefaultPayment(option.id)}
                          className={`border-2 p-3.5 text-left transition-all ${
                            active
                              ? 'border-[#F26522] bg-orange-50/70'
                              : 'border-stone-200 bg-white hover:border-stone-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <Wallet
                              className={`h-4 w-4 ${active ? 'text-[#F26522]' : 'text-stone-400'}`}
                            />
                            {active && (
                              <span className="bg-[#F26522] px-2 py-0.5 text-[10px] font-extrabold text-white">
                                Padrão
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-sm font-extrabold text-[#4A1E05]">
                            {option.title}
                          </p>
                          <p className="text-[11px] text-stone-500">{option.desc}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Saved Cards */}
                  <div className="mt-6">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-xs font-extrabold tracking-wide text-stone-500 uppercase">
                        Cartões salvos
                      </h4>
                      <button
                        type="button"
                        onClick={() => setIsAddingCard((prev) => !prev)}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#F26522] hover:text-[#D94E0F]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {isAddingCard ? 'Cancelar' : 'Adicionar cartão'}
                      </button>
                    </div>

                    {isAddingCard && (
                      <form
                        onSubmit={handleAddCard}
                        className="mb-4 space-y-3 border border-orange-200 bg-orange-50/40 p-4"
                      >
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="mb-1 block text-xs font-bold text-stone-600">
                              Bandeira
                            </label>
                            <select
                              value={cardBrand}
                              onChange={(e) => setCardBrand(e.target.value)}
                              className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                            >
                              <option value="Visa">Visa</option>
                              <option value="Mastercard">Mastercard</option>
                              <option value="Elo">Elo</option>
                            </select>
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-bold text-stone-600">
                              Últimos 4 dígitos
                            </label>
                            <input
                              type="text"
                              required
                              maxLength={4}
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              placeholder="Ex.: 1234"
                              className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-bold text-stone-600">
                              Nome impresso
                            </label>
                            <input
                              type="text"
                              required
                              value={cardHolder}
                              onChange={(e) => setCardHolder(e.target.value)}
                              placeholder="NOME NO CARTÃO"
                              className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-bold text-stone-600">
                              Validade (MM/AA)
                            </label>
                            <input
                              type="text"
                              required
                              maxLength={5}
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="08/29"
                              className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:border-[#F26522] focus:outline-none"
                            />
                          </div>
                        </div>
                        <button type="submit" className={`${BTN.primary} px-5 py-2 text-xs`}>
                          Salvar cartão
                        </button>
                      </form>
                    )}

                    {customer.savedCards.length > 0 ? (
                      <div className="space-y-2.5">
                        {customer.savedCards.map((card) => (
                          <div
                            key={card.id}
                            className="flex items-center justify-between border border-stone-200 bg-[#FAF8F5] px-4 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-12 items-center justify-center bg-[#4A1E05] text-[11px] font-extrabold text-[#FFD100]">
                                {card.brand.slice(0, 4).toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm font-extrabold text-[#4A1E05]">
                                  {card.brand} •••• {card.last4}
                                </p>
                                <p className="text-[11px] text-stone-500">
                                  {card.holderName} • Val. {card.expiry}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeSavedCard(card.id)}
                              aria-label="Remover cartão"
                              className="p-1.5 text-stone-400 transition-colors hover:bg-red-50 hover:text-[#D92027]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="border border-dashed border-stone-300 p-4 text-center text-xs text-stone-500">
                        Nenhum cartão salvo ainda.
                      </p>
                    )}

                    <p className="mt-4 flex items-center gap-1.5 text-[11px] text-stone-500">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      Seus dados ficam salvos apenas no seu navegador para facilitar o pedido.
                    </p>
                  </div>
                </div>
              )}

              {activeAccountTab === 'cupom' && (
                <div>
                  <h3 className="text-lg font-extrabold text-[#4A1E05]">Meus Cupons</h3>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Aplique um cupom abaixo e o desconto será calculado automaticamente na sua
                    sacola!
                  </p>

                  {/* Manual Coupon Code Form */}
                  <form onSubmit={handleApplyCouponSubmit} className="mt-4 flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value);
                        setCouponFeedback(null);
                      }}
                      placeholder="Digite o código (ex.: CLAIR10)"
                      className="flex-1 border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm font-bold tracking-wide text-stone-800 uppercase placeholder-stone-400 focus:border-[#F26522] focus:bg-white focus:outline-none"
                    />
                    <button type="submit" className={`${BTN.primary} px-5 py-2.5 text-xs`}>
                      Aplicar
                    </button>
                  </form>

                  {couponFeedback && (
                    <p
                      className={`mt-2 text-xs font-bold ${
                        couponFeedback.ok ? 'text-emerald-700' : 'text-[#D92027]'
                      }`}
                    >
                      {couponFeedback.message}
                    </p>
                  )}

                  {/* Available Coupons List */}
                  <div className="mt-5 space-y-3">
                    {AVAILABLE_COUPONS.map((coupon) => {
                      const isApplied = appliedCoupon?.code === coupon.code;
                      return (
                        <div
                          key={coupon.code}
                          className={`flex flex-col justify-between gap-3 border-2 p-4 sm:flex-row sm:items-center ${
                            isApplied
                              ? 'border-emerald-500 bg-emerald-50/60'
                              : 'border-dashed border-amber-300 bg-[#FAF6EF]'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#FFD100] text-[#4A1E05]">
                              <Tag className="h-5 w-5" />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="bg-[#4A1E05] px-2 py-0.5 text-xs font-extrabold tracking-wider text-[#FFD100]">
                                  {coupon.code}
                                </span>
                                <span className="text-xs font-semibold text-stone-500">
                                  {coupon.expiresLabel}
                                </span>
                              </div>
                              <p className="mt-1 text-sm font-extrabold text-[#4A1E05]">
                                {coupon.title}
                              </p>
                              <p className="text-xs text-stone-600">{coupon.description}</p>
                            </div>
                          </div>

                          <div className="shrink-0">
                            {isApplied ? (
                              <button
                                type="button"
                                onClick={removeCoupon}
                                className={`${BTN.secondary} px-4 py-2 text-xs`}
                              >
                                <Check className="h-3.5 w-3.5" />
                                Aplicado (Remover)
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  const result = applyCoupon(coupon.code);
                                  setCouponFeedback(result);
                                }}
                                className={`${BTN.primary} px-4 py-2 text-xs`}
                              >
                                Usar cupom
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
