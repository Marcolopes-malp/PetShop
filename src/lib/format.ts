import { CartItem, Coupon, DeliveryMethod, PaymentMethod } from '@/types/store';
import { CLUB_DISCOUNT_RATE, STORE_INFO } from '@/data/store-info';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function getClubPrice(price: number): number {
  return Number((price * (1 - CLUB_DISCOUNT_RATE)).toFixed(2));
}

export function getDiscountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) {
    return 0;
  }
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function getInstallmentText(price: number): string {
  const maxInstallments = price >= 180 ? 4 : price >= 90 ? 3 : 2;
  const installmentValue = price / maxInstallments;
  return `em até ${maxInstallments}x de ${formatBRL(installmentValue)} sem juros`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getCouponDiscount(subtotal: number, coupon: Coupon | null): number {
  if (!coupon || subtotal <= 0) {
    return 0;
  }
  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    return 0;
  }
  if (coupon.discountType === 'percent') {
    return Number(((subtotal * coupon.value) / 100).toFixed(2));
  }
  return Math.min(subtotal, coupon.value);
}

export function buildCartWhatsAppMessage(params: {
  items: CartItem[];
  subtotal: number;
  coupon?: Coupon | null;
  couponDiscount?: number;
  total?: number;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  customerName: string;
  customerNeighborhood: string;
}): string {
  const {
    items,
    subtotal,
    coupon,
    couponDiscount = 0,
    total = subtotal,
    deliveryMethod,
    paymentMethod,
    customerName,
    customerNeighborhood,
  } = params;

  const paymentLabels: Record<PaymentMethod, string> = {
    pix: 'Pix',
    cartao: 'Cartão (Crédito/Débito)',
    dinheiro: 'Dinheiro',
  };

  const lines = [
    `Olá, *${STORE_INFO.name}*! 🐾`,
    'Gostaria de finalizar o seguinte pedido pelo site:',
    '',
    ...items.map((item, idx) => {
      const effectiveUnit = item.isClubSubscription ? getClubPrice(item.unitPrice) : item.unitPrice;
      const lineTotal = effectiveUnit * item.quantity;
      const variantPart = item.variantLabel ? ` (${item.variantLabel})` : '';
      const clubPart = item.isClubSubscription ? ' [Clube Clair -10%]' : '';
      const giftPart = item.giftLabel ? ` + ${item.giftLabel}` : '';
      return `${idx + 1}. *${item.quantity}x ${item.name}*${variantPart}${clubPart}${giftPart} — ${formatBRL(lineTotal)}`;
    }),
    '',
    `*Subtotal:* ${formatBRL(subtotal)}`,
    ...(coupon && couponDiscount > 0
      ? [`*Cupom (${coupon.code}):* -${formatBRL(couponDiscount)}`]
      : []),
    `*Total estimado:* ${formatBRL(total)}`,
    `*Modalidade:* ${
      deliveryMethod === 'retirada'
        ? `Retirada na loja (${STORE_INFO.addressLine1} - ${STORE_INFO.addressLine2})`
        : `Entrega${customerNeighborhood ? ` — ${customerNeighborhood}` : ' (a combinar)'}`
    }`,
    `*Pagamento:* ${paymentLabels[paymentMethod]}`,
  ];

  if (customerName.trim()) {
    lines.push(`*Cliente:* ${customerName.trim()}`);
  }

  lines.push('', 'Aguardo a confirmação! 😊');
  return lines.join('\n');
}
