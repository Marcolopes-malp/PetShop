export type PetSpecies = 'todos' | 'cachorros' | 'gatos' | 'outros';

export type ProductCategory =
  'todos' | 'acessorios' | 'racoes' | 'conforto' | 'brinquedos' | 'higiene' | 'saude';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  oldPrice?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  species: Exclude<PetSpecies, 'todos'>[];
  category: Exclude<ProductCategory, 'todos'>;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  giftLabel?: string;
  isFeatured?: boolean;
  isAccessoryCollection?: boolean;
  shortDescription: string;
  description: string;
  highlights: string[];
  variants?: ProductVariant[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  brand: string;
  image: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  isClubSubscription: boolean;
  giftLabel?: string;
}

export type DeliveryMethod = 'retirada' | 'entrega';
export type PaymentMethod = 'pix' | 'cartao' | 'dinheiro';
export type SortOption = 'relevancia' | 'menor-preco' | 'maior-preco' | 'maior-desconto';

export type AccountTab = 'minha-conta' | 'pagamento' | 'cupom';

export interface SavedCard {
  id: string;
  brand: string;
  last4: string;
  holderName: string;
  expiry: string;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  petName: string;
  petSpecies: 'Cachorro' | 'Gato' | 'Outro';
  defaultPayment: PaymentMethod;
  savedCards: SavedCard[];
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  discountType: 'percent' | 'fixed';
  value: number;
  minSubtotal?: number;
  expiresLabel: string;
}
