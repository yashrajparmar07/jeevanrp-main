import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Shield, Truck, Check, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Header } from '@/components/Header';
import { BottomNavigation } from '@/components/BottomNavigation';
import { FloatingContact } from '@/components/FloatingContact';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailSkeleton } from '@/components/ProductSkeleton';
import { useProduct, useProductRecommendations } from '@/hooks/useShopifyProducts';
import { useShopifyCart } from '@/store/shopifyCart';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { handle } = useParams<{ handle: string }>();
  const { data: product, isLoading } = useProduct(handle || '');
  const { data: recommendations } = useProductRecommendations(product?.shopifyId);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const addItem = useShopifyCart((state) => state.addItem);
  const cartLoading = useShopifyCart((state) => state.loading);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-safe">
        <Header />
        <main className="container px-4 py-6">
          <ProductDetailSkeleton />
        </main>
        <BottomNavigation />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Product not found</h1>
          <Link to="/products" className="text-primary">
            Browse all products
          </Link>
        </div>
      </div>
    );
  }

  const selectedVariant = product.variants?.[selectedVariantIndex];
  const hasMultipleVariants = (product.variants?.length || 0) > 1;
  const currentPrice = selectedVariant?.price || product.price;
  const currentCompareAtPrice = selectedVariant?.compareAtPrice || product.originalPrice;
  const isAvailable = selectedVariant?.availableForSale !== false && product.availableForSale !== false;

  const handleAddToCart = async () => {
    const variantId = selectedVariant?.id;
    if (!variantId) {
      toast.error('Product is not available');
      return;
    }

    try {
      await addItem(variantId, quantity);
      toast.success(`${quantity} x ${product.shortName} added to cart!`);
    } catch {
      toast.error('Failed to add to cart. Please try again.');
    }
  };

  // Filter out current product from recommendations
  const otherProducts = (recommendations || []).filter(p => p.id !== product.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-background pb-safe">
      <Header />
      
      <main>
        {/* Back Button */}
        <div className="container px-4 py-4">
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Products
          </Link>
        </div>

        {/* Product Image Gallery */}
        <div className="container px-4">
          <div className="relative rounded-2xl overflow-hidden bg-card mb-4">
            <img 
              src={product.images[selectedImageIndex] || product.image} 
              alt={product.name}
              className="w-full aspect-square object-cover"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isBestseller && (
                <span className="badge-bestseller">Bestseller</span>
              )}
              {product.discount > 0 && (
                <span className="badge-discount">{product.discount}% OFF</span>
              )}
              {!isAvailable && (
                <span className="text-xs font-bold px-2 py-1 rounded-lg bg-destructive text-destructive-foreground">
                  Sold Out
                </span>
              )}
            </div>
          </div>

          {/* Image Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImageIndex(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                    selectedImageIndex === i
                      ? 'border-primary shadow-glow-gold'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="container px-4">
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {Array(5).fill(0).map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'}`}
                />
              ))}
            </div>
            <span className="text-sm font-medium font-accent">{product.rating}</span>
            <span className="text-sm text-muted-foreground font-sans">({product.reviewCount} reviews)</span>
          </div>

          {/* Name & Description */}
          <h1 className="text-2xl font-bold text-foreground mb-2 font-hero">{product.name}</h1>
          
          {/* Vendor / Product Type */}
          {(product.vendor || product.productType) && (
            <p className="text-sm text-primary/70 mb-2 font-accent">
              {[product.vendor, product.productType].filter(Boolean).join(' · ')}
            </p>
          )}

          <p className="text-muted-foreground mb-4 font-display">{product.description}</p>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-primary font-accent">{formatPrice(currentPrice)}</span>
            {currentCompareAtPrice > currentPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through font-accent">
                  {formatPrice(currentCompareAtPrice)}
                </span>
                <span className="bg-primary/20 text-primary text-sm font-medium px-2 py-1 rounded font-accent">
                  Save {formatPrice(currentCompareAtPrice - currentPrice)}
                </span>
              </>
            )}
          </div>

          {/* Variant Selector */}
          {hasMultipleVariants && product.options && (
            <div className="mb-6 space-y-4">
              {product.options.map((option) => (
                <div key={option.id}>
                  <label className="text-sm font-medium text-foreground mb-2 block font-accent">
                    {option.name}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {option.values.map((value) => {
                      const variantIndex = product.variants?.findIndex(
                        (v) => v.selectedOptions.some(
                          (so) => so.name === option.name && so.value === value
                        )
                      ) ?? -1;
                      const variant = product.variants?.[variantIndex];
                      const isSelected = selectedVariantIndex === variantIndex;
                      const isVarAvailable = variant?.availableForSale !== false;

                      return (
                        <button
                          key={value}
                          onClick={() => {
                            if (variantIndex >= 0) setSelectedVariantIndex(variantIndex);
                          }}
                          disabled={!isVarAvailable}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                            isSelected
                              ? 'border-primary bg-primary/20 text-primary'
                              : isVarAvailable
                              ? 'border-border bg-card text-foreground hover:border-primary/40'
                              : 'border-border bg-muted text-muted-foreground line-through opacity-50 cursor-not-allowed'
                          }`}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm text-muted-foreground font-accent">Quantity:</span>
            <div className="flex items-center gap-3 bg-secondary rounded-xl p-1">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg bg-background flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg bg-background flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            {product.quantity && (
              <span className="text-sm text-muted-foreground">{product.quantity}</span>
            )}
          </div>

          {/* Add to Cart */}
          <Button 
            onClick={handleAddToCart}
            disabled={!isAvailable || cartLoading || !selectedVariant?.id}
            className="w-full btn-primary-glow text-base py-6 mb-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {!isAvailable 
              ? 'Sold Out' 
              : cartLoading 
              ? 'Adding...' 
              : `Add to Cart - ${formatPrice(currentPrice * quantity)}`
            }
          </Button>

          {/* Trust Features */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="glass-card p-3 text-center">
              <Shield className="w-5 h-5 text-primary mx-auto mb-1" />
              <span className="text-xs text-muted-foreground font-accent">AYUSH Certified</span>
            </div>
            <div className="glass-card p-3 text-center">
              <Truck className="w-5 h-5 text-primary mx-auto mb-1" />
              <span className="text-xs text-muted-foreground font-accent">Free Shipping</span>
            </div>
            <div className="glass-card p-3 text-center">
              <Check className="w-5 h-5 text-primary mx-auto mb-1" />
              <span className="text-xs text-muted-foreground font-accent">No Side Effects</span>
            </div>
          </div>

          {/* Benefits */}
          {product.benefits.length > 0 && (
            <div className="glass-card p-5 mb-6">
              <h3 className="font-semibold text-foreground mb-3 font-serif">Key Benefits</h3>
              <ul className="space-y-2">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Ingredients */}
          {product.ingredients.length > 0 && (
            <div className="glass-card p-5 mb-6">
              <h3 className="font-semibold text-foreground mb-3 font-serif">Key Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient, i) => (
                  <span key={i} className="bg-secondary px-3 py-1 rounded-full text-sm text-muted-foreground">
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Usage */}
          {product.usage && (
            <div className="glass-card p-5 mb-8">
              <h3 className="font-semibold text-foreground mb-3 font-serif">How to Use</h3>
              <p className="text-sm text-muted-foreground">{product.usage}</p>
            </div>
          )}

          {/* Product Description HTML (from Shopify rich text) */}
          {product.descriptionHtml && product.descriptionHtml !== product.description && (
            <div className="glass-card p-5 mb-8">
              <h3 className="font-semibold text-foreground mb-3 font-serif">Details</h3>
              <div 
                className="text-sm text-muted-foreground prose prose-invert prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} 
              />
            </div>
          )}

          {/* Related Products */}
          {otherProducts.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-4 font-serif">You May Also Like</h3>
              <div className="grid grid-cols-2 gap-4">
                {otherProducts.map((p) => (
                  <ProductCard key={p.id} product={p} compact />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <FloatingContact />
      <BottomNavigation />
    </div>
  );
}
