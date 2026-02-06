export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: number;
  compareAtPrice: number;
  selectedOptions: { name: string; value: string }[];
  image: string | null;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  description: string;
  descriptionHtml?: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: string;
  image: string;
  images: string[];
  isBestseller?: boolean;
  benefits: string[];
  ingredients: string[];
  usage: string;
  quantity: string;
  // Shopify-specific fields (optional for backward compat with static data)
  handle?: string;
  shopifyId?: string;
  availableForSale?: boolean;
  variants?: ProductVariant[];
  options?: ProductOption[];
  tags?: string[];
  vendor?: string;
  productType?: string;
}

export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};
