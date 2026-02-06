/**
 * Shopify Storefront API TypeScript Types
 * 
 * These types match the Storefront API GraphQL schema.
 */

// ─── Money ────────────────────────────────────────
export interface ShopifyMoneyV2 {
  amount: string;
  currencyCode: string;
}

// ─── Image ────────────────────────────────────────
export interface ShopifyImage {
  url: string;
  altText: string | null;
  width?: number;
  height?: number;
}

// ─── Metafield ────────────────────────────────────
export interface ShopifyMetafield {
  key: string;
  value: string;
  type: string;
  namespace: string;
}

// ─── Selected Option ──────────────────────────────
export interface ShopifySelectedOption {
  name: string;
  value: string;
}

// ─── Product Option ───────────────────────────────
export interface ShopifyProductOption {
  id: string;
  name: string;
  values: string[];
}

// ─── Variant ──────────────────────────────────────
export interface ShopifyVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number;
  price: ShopifyMoneyV2;
  compareAtPrice: ShopifyMoneyV2 | null;
  selectedOptions: ShopifySelectedOption[];
  image: ShopifyImage | null;
  sku?: string;
}

// ─── Product ──────────────────────────────────────
export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  totalInventory?: number;
  createdAt: string;
  updatedAt: string;
  images: {
    edges: Array<{ node: ShopifyImage }>;
  };
  priceRange: {
    minVariantPrice: ShopifyMoneyV2;
    maxVariantPrice: ShopifyMoneyV2;
  };
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoneyV2;
    maxVariantPrice: ShopifyMoneyV2;
  };
  options: ShopifyProductOption[];
  variants: {
    edges: Array<{ node: ShopifyVariant }>;
  };
  metafields: Array<ShopifyMetafield | null>;
}

// ─── Collection ───────────────────────────────────
export interface ShopifyCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  image: ShopifyImage | null;
  products: {
    edges: Array<{ node: ShopifyProduct }>;
    pageInfo: ShopifyPageInfo;
  };
}

// ─── Cart ─────────────────────────────────────────
export interface ShopifyCartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: {
      id: string;
      handle: string;
      title: string;
      images: {
        edges: Array<{ node: ShopifyImage }>;
      };
    };
    price: ShopifyMoneyV2;
    compareAtPrice: ShopifyMoneyV2 | null;
    image: ShopifyImage | null;
    selectedOptions: ShopifySelectedOption[];
  };
  cost: {
    totalAmount: ShopifyMoneyV2;
    subtotalAmount: ShopifyMoneyV2;
    amountPerQuantity: ShopifyMoneyV2;
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: {
    edges: Array<{ node: ShopifyCartLine }>;
  };
  cost: {
    totalAmount: ShopifyMoneyV2;
    subtotalAmount: ShopifyMoneyV2;
    totalTaxAmount: ShopifyMoneyV2 | null;
  };
  buyerIdentity: {
    countryCode: string | null;
    email: string | null;
  };
}

export interface ShopifyUserError {
  field: string[] | null;
  message: string;
}

// ─── Pagination ───────────────────────────────────
export interface ShopifyPageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

// ─── Connection Types ─────────────────────────────
export interface ShopifyConnection<T> {
  edges: Array<{ node: T; cursor: string }>;
  pageInfo: ShopifyPageInfo;
}

// ─── Search Types ─────────────────────────────────
export interface ShopifySearchResult {
  products: {
    edges: Array<{ node: ShopifyProduct }>;
    pageInfo: ShopifyPageInfo;
    totalCount: number;
  };
}

// ─── API Response Types ───────────────────────────
export interface ProductsResponse {
  products: {
    edges: Array<{ node: ShopifyProduct }>;
    pageInfo: ShopifyPageInfo;
  };
}

export interface ProductByHandleResponse {
  product: ShopifyProduct | null;
}

export interface CollectionByHandleResponse {
  collection: ShopifyCollection | null;
}

export interface CollectionsResponse {
  collections: {
    edges: Array<{ node: ShopifyCollection }>;
    pageInfo: ShopifyPageInfo;
  };
}

export interface CartCreateResponse {
  cartCreate: {
    cart: ShopifyCart;
    userErrors: ShopifyUserError[];
  };
}

export interface CartLinesAddResponse {
  cartLinesAdd: {
    cart: ShopifyCart;
    userErrors: ShopifyUserError[];
  };
}

export interface CartLinesUpdateResponse {
  cartLinesUpdate: {
    cart: ShopifyCart;
    userErrors: ShopifyUserError[];
  };
}

export interface CartLinesRemoveResponse {
  cartLinesRemove: {
    cart: ShopifyCart;
    userErrors: ShopifyUserError[];
  };
}

export interface CartQueryResponse {
  cart: ShopifyCart | null;
}

export interface SearchResponse {
  search: {
    edges: Array<{
      node: ShopifyProduct;
    }>;
    totalCount: number;
    pageInfo: ShopifyPageInfo;
  };
}
