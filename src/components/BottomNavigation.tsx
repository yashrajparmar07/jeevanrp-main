import { Home, ShoppingBag, User, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useShopifyCart } from '@/store/shopifyCart';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: ShoppingBag, label: 'Products', path: '/products' },
  { icon: User, label: 'Account', path: '/account' },
  { icon: Menu, label: 'More', path: '/more' },
];

export function BottomNavigation() {
  const location = useLocation();
  const totalItems = useShopifyCart((state) => state.getTotalItems());

  return (
    <nav className="bottom-nav">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path === '/products' && location.pathname.startsWith('/product'));
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            >
              <div className="relative">
                <Icon className="w-6 h-6" />
                {item.label === 'Products' && totalItems > 0 && (
                  <span className="absolute -top-1 -right-2 bg-gradient-gold text-primary-foreground text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-glow">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-xs mt-1 font-accent">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
