/**
 * Shopify Data Transformation Helpers
 * 
 * Maps Shopify Storefront API data to the app's internal Product format.
 * This allows existing UI components to work with both static and Shopify data.
 */

import type { ShopifyProduct, ShopifyMoneyV2, ShopifyMetafield } from './types';
import type { Product } from '@/data/products';

/**
 * Format Shopify MoneyV2 to a display string.
 */
export function formatShopifyMoney(money: ShopifyMoneyV2): string {
  const amount = parseFloat(money.amount);
  if (money.currencyCode === 'INR') {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: money.currencyCode,
  }).format(amount);
}

/**
 * Parse a Shopify MoneyV2 amount to a number.
 */
export function parseShopifyAmount(money: ShopifyMoneyV2 | null | undefined): number {
  if (!money) return 0;
  return parseFloat(money.amount) || 0;
}

/**
 * Extract a metafield value by key from an array of metafields.
 */
function getMetafieldValue(
  metafields: Array<ShopifyMetafield | null> | undefined,
  key: string
): string | null {
  if (!metafields) return null;
  const field = metafields.find((mf) => mf?.key === key);
  return field?.value ?? null;
}

/**
 * Parse a JSON metafield value to a string array.
 */
function parseJsonArray(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // If not valid JSON, try splitting by comma
    return value.split(',').map((s) => s.trim()).filter(Boolean);
  }
}

/**
 * Map a Shopify product to the app's internal Product format.
 * Maintains backward compatibility with the existing UI components.
 */
export function mapShopifyProduct(shopifyProduct: ShopifyProduct): Product {
  const price = parseShopifyAmount(shopifyProduct.priceRange.minVariantPrice);
  const compareAtPrice = parseShopifyAmount(
    shopifyProduct.compareAtPriceRange?.maxVariantPrice
  );
  const originalPrice = compareAtPrice > 0 ? compareAtPrice : price;
  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  // Extract metafield values (if configured in Shopify admin)
  const shortName =
    getMetafieldValue(shopifyProduct.metafields, 'short_name') ||
    shopifyProduct.title.split(' ').slice(0, 2).join(' ');
  const benefits = parseJsonArray(
    getMetafieldValue(shopifyProduct.metafields, 'benefits')
  );
  const ingredients = parseJsonArray(
    getMetafieldValue(shopifyProduct.metafields, 'ingredients')
  );
  const usage =
    getMetafieldValue(shopifyProduct.metafields, 'usage_instructions') || '';
  const ratingStr = getMetafieldValue(shopifyProduct.metafields, 'rating');
  const reviewCountStr = getMetafieldValue(shopifyProduct.metafields, 'review_count');

  const images = shopifyProduct.images.edges.map((e) => e.node.url);
  const firstVariant = shopifyProduct.variants.edges[0]?.node;

  return {
    id: shopifyProduct.handle,
    name: shopifyProduct.title,
    shortName,
    description: shopifyProduct.description,
    descriptionHtml: shopifyProduct.descriptionHtml,
    price,
    originalPrice,
    discount,
    rating: ratingStr ? parseFloat(ratingStr) : 4.5,
    reviewCount: reviewCountStr || '0',
    image: images[0] || '',
    images,
    isBestseller: shopifyProduct.tags.includes('bestseller'),
    benefits: benefits.length > 0 ? benefits : [],
    ingredients: ingredients.length > 0 ? ingredients : [],
    usage,
    quantity: firstVariant?.title !== 'Default Title' ? firstVariant?.title || '' : '',
    // Shopify-specific fields
    handle: shopifyProduct.handle,
    shopifyId: shopifyProduct.id,
    availableForSale: shopifyProduct.availableForSale,
    variants: shopifyProduct.variants.edges.map((e) => ({
      id: e.node.id,
      title: e.node.title,
      availableForSale: e.node.availableForSale,
      price: parseShopifyAmount(e.node.price),
      compareAtPrice: parseShopifyAmount(e.node.compareAtPrice),
      selectedOptions: e.node.selectedOptions,
      image: e.node.image?.url || null,
    })),
    options: shopifyProduct.options.map((o) => ({
      id: o.id,
      name: o.name,
      values: o.values,
    })),
    tags: shopifyProduct.tags,
    vendor: shopifyProduct.vendor,
    productType: shopifyProduct.productType,
  };
}

/**
 * Map an array of Shopify products.
 */
export function mapShopifyProducts(products: ShopifyProduct[]): Product[] {
  return products.map(mapShopifyProduct);
}
