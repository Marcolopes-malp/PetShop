import { Coupon, CustomerProfile } from '@/types/store';

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: 'CLAIR10',
    title: '10% OFF em toda a loja',
    description: 'Válido para rações, acessórios, camas, brinquedos e higiene.',
    discountType: 'percent',
    value: 10,
    expiresLabel: 'Válido este mês',
  },
  {
    code: 'ACESSORIOS15',
    title: '15% OFF especial Acessórios',
    description: 'Desconto exclusivo para pedidos a partir de R$ 80,00.',
    discountType: 'percent',
    value: 15,
    minSubtotal: 80,
    expiresLabel: 'Uso ilimitado no site',
  },
  {
    code: 'PETAMIGO20',
    title: 'R$ 20,00 de desconto',
    description: 'Ganhe R$ 20,00 OFF em compras acima de R$ 150,00.',
    discountType: 'fixed',
    value: 20,
    minSubtotal: 150,
    expiresLabel: 'Oferta Clair PetShop',
  },
];

export const DEFAULT_CUSTOMER_PROFILE: CustomerProfile = {
  name: 'Cliente Clair',
  email: 'cliente@clairpetshop.com.br',
  phone: '(11) 99999-0000',
  address: 'Jd. Americano — Itaquaquecetuba, SP',
  petName: 'Thor',
  petSpecies: 'Cachorro',
  defaultPayment: 'pix',
  savedCards: [
    {
      id: 'card-demo-1',
      brand: 'Mastercard',
      last4: '4821',
      holderName: 'CLIENTE CLAIR',
      expiry: '08/29',
    },
  ],
};
