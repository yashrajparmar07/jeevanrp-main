import { Star, ShoppingCart, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product, formatPrice } from '@/data/products';
import { useShopifyCart } from '@/store/shopifyCart';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const addItem = useShopifyCart((state) => state.addItem);
  const loading = useShopifyCart((state) => state.loading);

  /**
   * Add product to Shopify cart.
   * Uses the first variant's ID for Shopify, falls back to local add for static data.
   */
  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const variantId = product.variants?.[0]?.id;
    if (!variantId) {
      toast.error('Product is not available');
      return;
    }

    try {
      await addItem(variantId);
      toast.success(`${product.shortName} added to cart!`);
    } catch {
      toast.error('Failed to add to cart. Please try again.');
    }
  };

  // Use handle for URL (Shopify) or fall back to id
  const productUrl = `/product/${product.handle || product.id}`;

  return (
    <Link to={productUrl} className="product-card block">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-cover"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isBestseller && (
            <span className="badge-bestseller">Bestseller</span>
          )}
          {product.discount > 0 && (
            <span className="badge-discount">{product.discount}% OFF</span>
          )}
          {product.availableForSale === false && (
            <span className="text-xs font-bold px-2 py-1 rounded-lg bg-destructive text-destructive-foreground">
              Sold Out
            </span>
          )}
        </div>

        {/* Quick Add */}
        {product.availableForSale !== false && product.variants?.[0]?.id && (
          <button
            onClick={handleAddToCart}
            disabled={loading}
            className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-gradient-gold text-primary-foreground flex items-center justify-center shadow-glow transition-transform hover:scale-110 disabled:opacity-50"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        )}
        
        {/* Herbal indicator */}
        <div className="absolute top-3 right-3">
          <Leaf className="w-5 h-5 text-herbal-light opacity-60" />
        </div>
      </div>

      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span className="text-sm font-medium text-primary font-accent">{product.rating}</span>
          <span className="text-muted-foreground text-sm font-sans">({product.reviewCount})</span>
        </div>

        {/* Name */}
        <h3 className={`font-semibold text-foreground font-serif ${compact ? 'text-sm' : 'text-base'} line-clamp-2 mb-1`}>
          {product.name}
        </h3>

        {!compact && (
          <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
            {product.description.substring(0, 60)}...
          </p>
        )}

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary font-accent">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through font-accent">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {!compact && product.availableForSale !== false && product.variants?.[0]?.id && (
          <Button 
            onClick={handleAddToCart}
            disabled={loading}
            className="w-full mt-3 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            Add to Cart
          </Button>
        )}
      </div>
    </Link>
  );
}
