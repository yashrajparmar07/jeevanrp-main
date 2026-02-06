import { Header } from '@/components/Header';
import { BottomNavigation } from '@/components/BottomNavigation';
import { User, ChevronRight, Phone, Mail, MapPin, LogIn, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAccountUrl } from '@/lib/shopify/client';

export default function Account() {
  /**
   * Redirect to the Shopify-hosted customer account login page.
   */
  const handleLogin = () => {
    window.location.href = getAccountUrl();
  };

  return (
    <div className="min-h-screen bg-background pb-safe">
      <Header />
      <main className="container px-4 py-6">
        <h1 className="text-2xl font-bold text-foreground mb-6">Account</h1>
        
        {/* Login Prompt */}
        <div className="glass-card p-6 text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Welcome to JeevanRP</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Login to track your orders and get personalized recommendations.
          </p>
          <Button className="btn-primary-glow" onClick={handleLogin}>
            <LogIn className="w-4 h-4 mr-2" />
            Login / Sign Up
            <ExternalLink className="w-3 h-3 ml-2" />
          </Button>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <div className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">Customer Support</p>
                <p className="text-sm text-muted-foreground">+91 98765 43210</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
          
          <div className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">Email Us</p>
                <p className="text-sm text-muted-foreground">support@jeevanrp.com</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
          
          <a 
            href={`${getAccountUrl()}/orders`}
            className="glass-card p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">Track Order</p>
                <p className="text-sm text-muted-foreground">Check delivery status</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </a>
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
}
