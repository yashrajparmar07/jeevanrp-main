/**
 * Shopify Storefront API GraphQL Client
 * 
 * Handles all communication with the Shopify Storefront API.
 * Uses the credentials from environment variables.
 */

const SHOPIFY_STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const SHOPIFY_STOREFRONT_ACCESS_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const SHOPIFY_API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2024-10';

const endpoint = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;

interface ShopifyError {
  message: string;
  locations?: { line: number; column: number }[];
  path?: string[];
  extensions?: Record<string, unknown>;
}

interface ShopifyResponse<T> {
  data: T;
  errors?: ShopifyError[];
}

/**
 * Make a GraphQL request to the Shopify Storefront API.
 * Throws on network errors or GraphQL errors.
 */
export async function shopifyFetch<T>({
  query,
  variables,
}: {
  query: string;
  variables?: Record<string, unknown>;
}): Promise<T> {
  if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    throw new Error(
      'Shopify credentials not configured. Please set VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN in your .env file.'
    );
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error('[Shopify API] HTTP Error:', response.status, text);
    throw new Error(
      `Shopify API error: ${response.status} ${response.statusText}`
    );
  }

  const json: ShopifyResponse<T> = await response.json();

  if (json.errors) {
    console.error('[Shopify API] GraphQL Errors:', json.errors);
    throw new Error(
      json.errors.map((e) => e.message).join(', ')
    );
  }

  return json.data;
}

/**
 * Get the Shopify store domain for constructing URLs.
 */
export function getStoreDomain(): string {
  return SHOPIFY_STORE_DOMAIN;
}

/**
 * Get the Shopify account login URL.
 */
export function getAccountUrl(): string {
  return `https://${SHOPIFY_STORE_DOMAIN}/account`;
}

/**
 * Check if Shopify credentials are configured.
 */
export function isShopifyConfigured(): boolean {
  return Boolean(SHOPIFY_STORE_DOMAIN && SHOPIFY_STOREFRONT_ACCESS_TOKEN);
}
