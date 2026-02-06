/**
 * Search Page
 * 
 * Provides product search functionality using Shopify's Storefront API.
 */

import { useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { Header } from '@/components/Header';
import { BottomNavigation } from '@/components/BottomNavigation';
import { FloatingContact } from '@/components/FloatingContact';
import { ProductCard } from '@/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ProductSkeleton';
import { useSearch } from '@/hooks/useShopifyProducts';

export default function Search() {
  const [query, setQuery] = useState('');
  const { data, isLoading, isFetching } = useSearch(query);

  return (
    <div className="min-h-screen bg-background pb-safe">
      <Header />
      <main className="container px-4 py-6">
        <h1 className="text-2xl font-bold text-foreground mb-4">Search Products</h1>

        {/* Search Input */}
        <div className="relative mb-6">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-3 text-base bg-card border border-primary/20 rounded-md focus:border-primary/50 focus:outline-none text-foreground placeholder:text-muted-foreground"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results */}
        {!query.trim() ? (
          <div className="text-center py-12">
            <SearchIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Type to search for products
            </p>
          </div>
        ) : isLoading || isFetching ? (
          <ProductGridSkeleton count={4} columns="grid-cols-2 md:grid-cols-3 lg:grid-cols-4" />
        ) : data && data.products.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              {data.totalCount} result{data.totalCount !== 1 ? 's' : ''} for "{query}"
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No products found for "{query}"
            </p>
          </div>
        )}
      </main>
      <FloatingContact />
      <BottomNavigation />
    </div>
  );
}
