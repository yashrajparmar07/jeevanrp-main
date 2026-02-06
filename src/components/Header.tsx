import { ShoppingCart, Leaf, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShopifyCart } from '@/store/shopifyCart';

export function Header() {
  const totalItems = useShopifyCart((state) => state.getTotalItems());

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl border-b border-primary/10">
      <div className="container flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center shadow-glow-gold group-hover:shadow-glow transition-shadow">
            <Leaf className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <span className="font-hero font-bold text-lg text-foreground">JeevanRP</span>
            <span className="block text-xs text-primary -mt-1 font-accent tracking-wider">Herbal Veda</span>
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <Link 
            to="/search"
            className="w-10 h-10 rounded-xl bg-card border border-primary/20 flex items-center justify-center transition-all hover:border-primary/40 hover:shadow-glow-gold"
          >
            <Search className="w-5 h-5 text-foreground" />
          </Link>

          {/* Cart */}
          <Link 
            to="/cart" 
            className="relative w-10 h-10 rounded-xl bg-card border border-primary/20 flex items-center justify-center transition-all hover:border-primary/40 hover:shadow-glow-gold"
          >
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-gold text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-glow">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
