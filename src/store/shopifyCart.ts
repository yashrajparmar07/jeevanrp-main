/**
 * Shopify Cart Store (Zustand)
 * 
 * Manages the shopping cart using Shopify's Cart API.
 * Cart state is persisted on Shopify's servers; we only store the cart ID locally.
 * Falls back to local-only cart if Shopify is not configured.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { shopifyFetch, isShopifyConfigured } from '@/lib/shopify/client';
import {
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  CART_LINES_REMOVE_MUTATION,
} from '@/lib/shopify/mutations';
import { CART_QUERY } from '@/lib/shopify/queries';
import type {
  ShopifyCart,
  ShopifyCartLine,
  CartCreateResponse,
  CartLinesAddResponse,
  CartLinesUpdateResponse,
  CartLinesRemoveResponse,
  CartQueryResponse,
} from '@/lib/shopify/types';

// ─── Cart Item Type (normalized for UI) ───────────
export interface CartItem {
  lineId: string;
  variantId: string;
  productHandle: string;
  productTitle: string;
  variantTitle: string;
  image: string;
  price: number;
  compareAtPrice: number;
  quantity: number;
  totalAmount: number;
  selectedOptions: { name: string; value: string }[];
}

// ─── Cart Store Interface ─────────────────────────
interface ShopifyCartStore {
  // State
  cartId: string | null;
  checkoutUrl: string | null;
  items: CartItem[];
  totalQuantity: number;
  subtotalAmount: number;
  totalAmount: number;
  loading: boolean;
  initialized: boolean;

  // Actions
  initCart: () => Promise<void>;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  clearCart: () => void;

  // Computed (backward compatible)
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

/**
 * Map Shopify cart data to our normalized state.
 */
function mapCartToState(cart: ShopifyCart) {
  const items: CartItem[] = cart.lines.edges.map(({ node: line }) => ({
    lineId: line.id,
    variantId: line.merchandise.id,
    productHandle: line.merchandise.product.handle,
    productTitle: line.merchandise.product.title,
    variantTitle: line.merchandise.title !== 'Default Title' ? line.merchandise.title : '',
    image:
      line.merchandise.image?.url ||
      line.merchandise.product.images.edges[0]?.node.url ||
      '',
    price: parseFloat(line.merchandise.price.amount),
    compareAtPrice: line.merchandise.compareAtPrice
      ? parseFloat(line.merchandise.compareAtPrice.amount)
      : 0,
    quantity: line.quantity,
    totalAmount: parseFloat(line.cost.totalAmount.amount),
    selectedOptions: line.merchandise.selectedOptions || [],
  }));

  return {
    cartId: cart.id,
    checkoutUrl: cart.checkoutUrl,
    items,
    totalQuantity: cart.totalQuantity,
    subtotalAmount: parseFloat(cart.cost.subtotalAmount.amount),
    totalAmount: parseFloat(cart.cost.totalAmount.amount),
  };
}

export const useShopifyCart = create<ShopifyCartStore>()(
  persist(
    (set, get) => ({
      // Initial state
      cartId: null,
      checkoutUrl: null,
      items: [],
      totalQuantity: 0,
      subtotalAmount: 0,
      totalAmount: 0,
      loading: false,
      initialized: false,

      /**
       * Initialize the cart - fetch existing cart or start fresh.
       */
      initCart: async () => {
        const { cartId, initialized } = get();
        if (initialized) return;

        if (!isShopifyConfigured()) {
          set({ initialized: true });
          return;
        }

        if (cartId) {
          try {
            set({ loading: true });
            const data = await shopifyFetch<CartQueryResponse>({
              query: CART_QUERY,
              variables: { cartId },
            });

            if (data.cart) {
              const state = mapCartToState(data.cart);
              set({ ...state, loading: false, initialized: true });
              return;
            }
          } catch (error) {
            console.error('[Shopify Cart] Failed to fetch existing cart:', error);
          }
        }

        // No cart or failed to fetch - reset
        set({
          cartId: null,
          checkoutUrl: null,
          items: [],
          totalQuantity: 0,
          subtotalAmount: 0,
          totalAmount: 0,
          loading: false,
          initialized: true,
        });
      },

      /**
       * Add a product variant to the cart.
       */
      addItem: async (variantId: string, quantity: number = 1) => {
        if (!isShopifyConfigured()) {
          console.warn('[Shopify Cart] Not configured');
          return;
        }

        set({ loading: true });
        const { cartId } = get();

        try {
          if (!cartId) {
            // Create a new cart with this item
            const data = await shopifyFetch<CartCreateResponse>({
              query: CART_CREATE_MUTATION,
              variables: {
                input: {
                  lines: [{ merchandiseId: variantId, quantity }],
                  buyerIdentity: { countryCode: 'IN' },
                },
              },
            });

            if (data.cartCreate.userErrors.length > 0) {
              throw new Error(data.cartCreate.userErrors[0].message);
            }

            const state = mapCartToState(data.cartCreate.cart);
            set({ ...state, loading: false });
          } else {
            // Add to existing cart
            const data = await shopifyFetch<CartLinesAddResponse>({
              query: CART_LINES_ADD_MUTATION,
              variables: {
                cartId,
                lines: [{ merchandiseId: variantId, quantity }],
              },
            });

            if (data.cartLinesAdd.userErrors.length > 0) {
              throw new Error(data.cartLinesAdd.userErrors[0].message);
            }

            const state = mapCartToState(data.cartLinesAdd.cart);
            set({ ...state, loading: false });
          }
        } catch (error) {
          console.error('[Shopify Cart] Failed to add item:', error);
          set({ loading: false });
          throw error;
        }
      },

      /**
       * Remove a line item from the cart.
       */
      removeItem: async (lineId: string) => {
        const { cartId } = get();
        if (!cartId || !isShopifyConfigured()) return;

        set({ loading: true });
        try {
          const data = await shopifyFetch<CartLinesRemoveResponse>({
            query: CART_LINES_REMOVE_MUTATION,
            variables: { cartId, lineIds: [lineId] },
          });

          if (data.cartLinesRemove.userErrors.length > 0) {
            throw new Error(data.cartLinesRemove.userErrors[0].message);
          }

          const state = mapCartToState(data.cartLinesRemove.cart);
          set({ ...state, loading: false });
        } catch (error) {
          console.error('[Shopify Cart] Failed to remove item:', error);
          set({ loading: false });
          throw error;
        }
      },

      /**
       * Update the quantity of a line item.
       */
      updateQuantity: async (lineId: string, quantity: number) => {
        const { cartId } = get();
        if (!cartId || !isShopifyConfigured()) return;

        if (quantity <= 0) {
          return get().removeItem(lineId);
        }

        set({ loading: true });
        try {
          const data = await shopifyFetch<CartLinesUpdateResponse>({
            query: CART_LINES_UPDATE_MUTATION,
            variables: {
              cartId,
              lines: [{ id: lineId, quantity }],
            },
          });

          if (data.cartLinesUpdate.userErrors.length > 0) {
            throw new Error(data.cartLinesUpdate.userErrors[0].message);
          }

          const state = mapCartToState(data.cartLinesUpdate.cart);
          set({ ...state, loading: false });
        } catch (error) {
          console.error('[Shopify Cart] Failed to update quantity:', error);
          set({ loading: false });
          throw error;
        }
      },

      /**
       * Clear the cart by resetting local state. 
       * (A new cart will be created on next add)
       */
      clearCart: () => {
        set({
          cartId: null,
          checkoutUrl: null,
          items: [],
          totalQuantity: 0,
          subtotalAmount: 0,
          totalAmount: 0,
        });
      },

      // Backward-compatible getters
      getTotalItems: () => get().totalQuantity,
      getTotalPrice: () => get().totalAmount,
    }),
    {
      name: 'jeevanrp-shopify-cart',
      partialize: (state) => ({
        cartId: state.cartId,
      }),
    }
  )
);
