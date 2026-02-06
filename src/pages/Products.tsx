import { useState } from 'react';
import { Header } from '@/components/Header';
import { BottomNavigation } from '@/components/BottomNavigation';
import { ProductCard } from '@/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ProductSkeleton';
import { ScrollingMarquee } from '@/components/ScrollingMarquee';
import { FloatingContact } from '@/components/FloatingContact';
import { useProducts } from '@/hooks/useShopifyProducts';

const SORT_OPTIONS = [
  { label: 'Best Selling', sortKey: 'BEST_SELLING', reverse: false },
  { label: 'Newest', sortKey: 'CREATED_AT', reverse: true },
  { label: 'Price: Low to High', sortKey: 'PRICE', reverse: false },
  { label: 'Price: High to Low', sortKey: 'PRICE', reverse: true },
  { label: 'A-Z', sortKey: 'TITLE', reverse: false },
];

export default function Products() {
  const [sortIndex, setSortIndex] = useState(0);
  const sortOption = SORT_OPTIONS[sortIndex];

  const { data: products, isLoading, error } = useProducts({
    first: 50,
    sortKey: sortOption.sortKey,
    reverse: sortOption.reverse,
  });

  return (
    <div className="min-h-screen bg-background pb-safe">
      <ScrollingMarquee />
      <Header />
      <main className="container px-4 py-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-foreground font-hero">Our Products</h1>
          {/* Sort Dropdown */}
          <select
            value={sortIndex}
            onChange={(e) => setSortIndex(Number(e.target.value))}
            className="text-sm bg-card border border-primary/20 rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-primary/50 font-accent"
          >
            {SORT_OPTIONS.map((opt, i) => (
              <option key={i} value={i}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-muted-foreground mb-6 font-display italic">
          Premium Ayurvedic formulas for men's wellness
        </p>
        
        {error && (
          <div className="text-center py-8 text-destructive">
            <p>Failed to load products. Please try again later.</p>
          </div>
        )}

        {isLoading ? (
          <ProductGridSkeleton count={8} columns="grid-cols-2 md:grid-cols-3 lg:grid-cols-4" />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {!isLoading && products?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found.</p>
          </div>
        )}
      </main>
      <FloatingContact />
      <BottomNavigation />
    </div>
  );
}
