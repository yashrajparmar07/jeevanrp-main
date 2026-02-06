import { Header } from '@/components/Header';
import { BottomNavigation } from '@/components/BottomNavigation';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function Wishlist() {
  return (
    <div className="min-h-screen bg-background pb-safe">
      <Header />
      <main className="container px-4 py-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">Wishlist</h1>
        
        <div className="text-center py-12">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Your Wishlist is Empty</h2>
          <p className="text-muted-foreground mb-6">
            Save your favorite products here for later.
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
