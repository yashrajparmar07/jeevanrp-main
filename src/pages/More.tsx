import { Header } from '@/components/Header';
import { BottomNavigation } from '@/components/BottomNavigation';
import { FAQSection } from '@/components/FAQSection';
import { CertificationsSection } from '@/components/StatsSection';
import { ChevronRight, FileText, Shield, Truck, RefreshCw, MessageCircle, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const menuItems = [
  { icon: Info, label: 'About Us', description: 'Our story & mission', path: '/about' },
  { icon: FileText, label: 'Terms of Service', description: 'Terms & conditions', path: '/terms' },
  { icon: Shield, label: 'Privacy Policy', description: 'Your data protection', path: '/privacy' },
  { icon: Truck, label: 'Shipping Policy', description: 'Delivery information', path: '/shipping' },
  { icon: RefreshCw, label: 'Return Policy', description: '30-day guarantee', path: '/returns' },
  { icon: MessageCircle, label: 'Contact Us', description: 'Get in touch', path: '/contact' },
];

export default function More() {
  return (
    <div className="min-h-screen bg-background pb-safe">
      <Header />
      <main className="container px-4 py-6">
        <h1 className="text-2xl font-bold text-foreground mb-6">More</h1>
        
        {/* Menu Items */}
        <div className="space-y-3 mb-8">
          {menuItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              className="glass-card p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          ))}
        </div>

        <CertificationsSection />
        <FAQSection />

        {/* Footer Info */}
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground mb-2">
            JeevanRP Herbal Veda Pvt Ltd
          </p>
          <p className="text-xs text-muted-foreground">
            AYUSH Certified · Made in India 🇮🇳
          </p>
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
}
