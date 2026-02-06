/**
 * React Query Hooks for Shopify Products
 * 
 * Provides hooks that fetch product data from Shopify's Storefront API
 * with React Query for caching, loading states, and error handling.
 * Only displays products from the Shopify store.
 */

import { useQuery } from '@tanstack/react-query';
import { shopifyFetch, isShopifyConfigured } from '@/lib/shopify/client';
import { mapShopifyProducts, mapShopifyProduct } from '@/lib/shopify/helpers';
import {
  PRODUCTS_QUERY,
  PRODUCT_BY_HANDLE_QUERY,
  COLLECTION_BY_HANDLE_QUERY,
  COLLECTIONS_QUERY,
  SEARCH_QUERY,
  PRODUCT_RECOMMENDATIONS_QUERY,
} from '@/lib/shopify/queries';
import type {
  ProductsResponse,
  ProductByHandleResponse,
  CollectionByHandleResponse,
  CollectionsResponse,
  SearchResponse,
  ShopifyProduct,
} from '@/lib/shopify/types';
import type { Product } from '@/data/products';

/**
 * Fetch all products from Shopify.
 */
export function useProducts(options?: {
  first?: number;
  sortKey?: string;
  reverse?: boolean;
}) {
  const { first = 20, sortKey = 'BEST_SELLING', reverse = false } = options || {};

  return useQuery<Product[]>({
    queryKey: ['shopify-products', first, sortKey, reverse],
    queryFn: async () => {
      if (!isShopifyConfigured()) {
        console.warn('[Shopify] Not configured');
        return [];
      }

      const data = await shopifyFetch<ProductsResponse>({
        query: PRODUCTS_QUERY,
        variables: { first, sortKey, reverse },
      });

      const products = data.products.edges.map((edge) => edge.node);
      return mapShopifyProducts(products);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

/**
 * Fetch a single product by its handle from Shopify.
 */
export function useProduct(handle: string) {
  return useQuery<Product | null>({
    queryKey: ['shopify-product', handle],
    queryFn: async () => {
      if (!isShopifyConfigured()) {
        console.warn('[Shopify] Not configured');
        return null;
      }

      const data = await shopifyFetch<ProductByHandleResponse>({
        query: PRODUCT_BY_HANDLE_QUERY,
        variables: { handle },
      });

      if (!data.product) {
        return null;
      }

      return mapShopifyProduct(data.product);
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
    enabled: Boolean(handle),
  });
}

/**
 * Fetch product recommendations from Shopify.
 */
export function useProductRecommendations(productId: string | undefined) {
  return useQuery<Product[]>({
    queryKey: ['shopify-recommendations', productId],
    queryFn: async () => {
      if (!isShopifyConfigured() || !productId) {
        return [];
      }

      try {
        const data = await shopifyFetch<{ productRecommendations: ShopifyProduct[] }>({
          query: PRODUCT_RECOMMENDATIONS_QUERY,
          variables: { productId },
        });

        return mapShopifyProducts(data.productRecommendations ?? []).slice(0, 4);
      } catch (error) {
        console.error('[Shopify] Failed to fetch recommendations:', error);
        return [];
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
    enabled: Boolean(productId),
  });
}

/**
 * Fetch a collection and its products by handle.
 */
export function useCollection(handle: string, options?: {
  first?: number;
  sortKey?: string;
  reverse?: boolean;
}) {
  const { first = 20, sortKey = 'BEST_SELLING', reverse = false } = options || {};

  return useQuery({
    queryKey: ['shopify-collection', handle, first, sortKey, reverse],
    queryFn: async () => {
      if (!isShopifyConfigured()) {
        return {
          title: 'All Products',
          description: '',
          products: [],
        };
      }

      const data = await shopifyFetch<CollectionByHandleResponse>({
        query: COLLECTION_BY_HANDLE_QUERY,
        variables: { handle, first, sortKey, reverse },
      });

      if (!data.collection) {
        return {
          title: 'Collection',
          description: '',
          products: [],
        };
      }

      return {
        title: data.collection.title,
        description: data.collection.description,
        products: mapShopifyProducts(
          data.collection.products.edges.map((e) => e.node)
        ),
      };
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
    enabled: Boolean(handle),
  });
}

/**
 * Fetch all collections.
 */
export function useCollections() {
  return useQuery({
    queryKey: ['shopify-collections'],
    queryFn: async () => {
      if (!isShopifyConfigured()) {
        return [];
      }

      const data = await shopifyFetch<CollectionsResponse>({
        query: COLLECTIONS_QUERY,
        variables: { first: 20 },
      });

      return data.collections.edges.map((edge) => ({
        id: edge.node.id,
        handle: edge.node.handle,
        title: edge.node.title,
        description: edge.node.description,
        image: edge.node.image,
      }));
    },
    staleTime: 10 * 60 * 1000,
    retry: 1,
  });
}

/**
 * Search products.
 */
export function useSearch(query: string, first: number = 20) {
  return useQuery<{ products: Product[]; totalCount: number }>({
    queryKey: ['shopify-search', query, first],
    queryFn: async () => {
      if (!isShopifyConfigured() || !query.trim()) {
        return { products: [], totalCount: 0 };
      }

      try {
        const data = await shopifyFetch<SearchResponse>({
          query: SEARCH_QUERY,
          variables: { query, first },
        });

        const products = mapShopifyProducts(
          data.search.edges.map((e) => e.node)
        );

        return { products, totalCount: data.search.totalCount };
      } catch (error) {
        console.error('[Shopify] Search failed:', error);
        return { products: [], totalCount: 0 };
      }
    },
    staleTime: 2 * 60 * 1000,
    retry: 1,
    enabled: Boolean(query.trim()),
  });
}
