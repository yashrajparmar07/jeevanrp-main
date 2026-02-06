import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag, Loader2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { BottomNavigation } from '@/components/BottomNavigation';
import { Button } from '@/components/ui/button';
import { useShopifyCart } from '@/store/shopifyCart';

function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

export default function Cart() {
  const { items, updateQuantity, removeItem, totalAmount, subtotalAmount, checkoutUrl, loading } = useShopifyCart();
  const deliveryFee = subtotalAmount >= 599 ? 0 : 49;
  const finalTotal = totalAmount + deliveryFee;

  if (items.length === 0 && !loading) {
    return (
      <div className="min-h-screen bg-background pb-safe">
        <Header />
        <main className="container px-4 py-8">
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-6">
              Looks like you haven't added any products yet.
            </p>
            <Link to="/products">
              <Button className="btn-primary-glow">
                Browse Products
              </Button>
            </Link>
          </div>
        </main>
        <BottomNavigation />
      </div>
    );
  }

  /**
   * Redirect to Shopify's hosted checkout.
   */
  const handleCheckout = () => {
    if (checkoutUrl) {
      window.location.href = checkoutUrl;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-safe">
      <Header />
      
      <main className="container px-4 py-6">
        {/* Back Button */}
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Continue Shopping
        </Link>

        <h1 className="text-2xl font-bold text-foreground mb-6">
          Shopping Cart ({items.length} item{items.length !== 1 ? 's' : ''})
        </h1>

        {/* Loading Overlay */}
        {loading && (
          <div className="flex items-center justify-center gap-2 text-primary mb-4">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Updating cart...</span>
          </div>
        )}

        {/* Cart Items */}
        <div className="space-y-4 mb-6">
          {items.map((item) => (
            <div key={item.lineId} className="glass-card p-4 flex gap-4">
              <Link to={`/product/${item.productHandle}`}>
                <img 
                  src={item.image}
                  alt={item.productTitle}
                  className="w-24 h-24 rounded-xl object-cover"
                />
              </Link>
              
              <div className="flex-1">
                <Link to={`/product/${item.productHandle}`}>
                  <h3 className="font-semibold text-foreground line-clamp-2 mb-1 hover:text-primary transition-colors">
                    {item.productTitle}
                  </h3>
                </Link>
                {item.variantTitle && (
                  <p className="text-sm text-muted-foreground mb-1">
                    {item.variantTitle}
                  </p>
                )}
                {item.selectedOptions.length > 0 && item.selectedOptions[0]?.value !== 'Default Title' && (
                  <div className="flex gap-2 mb-1">
                    {item.selectedOptions.map((opt) => (
                      <span key={opt.name} className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">
                        {opt.name}: {opt.value}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(item.price)}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                      <button 
                        onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                        disabled={loading}
                        className="w-8 h-8 rounded-md bg-background flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                        disabled={loading}
                        className="w-8 h-8 rounded-md bg-background flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item.lineId)}
                      disabled={loading}
                      className="w-8 h-8 rounded-md bg-destructive/10 flex items-center justify-center text-destructive hover:bg-destructive/20 transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="glass-card p-5">
          <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>
          
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">{formatPrice(subtotalAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              {deliveryFee === 0 ? (
                <span className="text-primary">FREE</span>
              ) : (
                <span className="text-foreground">{formatPrice(deliveryFee)}</span>
              )}
            </div>
            {deliveryFee > 0 && (
              <p className="text-xs text-muted-foreground">
                Add {formatPrice(599 - subtotalAmount)} more for free delivery
              </p>
            )}
            <div className="border-t border-border pt-3 flex justify-between">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-bold text-xl text-primary">{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <Button 
            onClick={handleCheckout}
            disabled={loading || !checkoutUrl}
            className="w-full btn-primary-glow text-base py-6 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Updating...
              </>
            ) : (
              'Proceed to Checkout'
            )}
          </Button>
          
          <p className="text-xs text-muted-foreground text-center mt-3">
            Secure checkout powered by Shopify · Discreet packaging
          </p>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
