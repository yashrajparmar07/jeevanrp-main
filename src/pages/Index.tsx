import { ArrowRight, Sparkles, Leaf, MessageCircle, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { TrustBadges } from '@/components/TrustBadges';
import { BottomNavigation } from '@/components/BottomNavigation';
import { ProductCard } from '@/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ProductSkeleton';
import { ScrollingMarquee } from '@/components/ScrollingMarquee';
import { ReviewsSection, TestimonialsSection } from '@/components/ReviewsSection';
import { StatsSection, CertificationsSection } from '@/components/StatsSection';
import { FAQSection } from '@/components/FAQSection';
import { FloatingContact } from '@/components/FloatingContact';
import { GoldDivider, LeafBorder, FloatingLeaves } from '@/components/LeafDecoration';
import { useProducts } from '@/hooks/useShopifyProducts';
import { herbs, promoInfo } from '@/data/content';
import { Button } from '@/components/ui/button';

function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Floating Leaves */}
      <FloatingLeaves />
      
      {/* Content */}
      <div className="relative z-10 container px-4 text-center">
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 bg-herbal/30 text-herbal-light border border-herbal/30 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm font-accent">
            <Leaf className="w-4 h-4" />
            100% Natural & AYUSH Certified
          </span>
          
          <h1 className="font-hero text-4xl md:text-6xl font-bold text-foreground mb-2">
            <span className="text-gradient">Ancient Wisdom</span>
          </h1>
          <h2 className="font-display text-2xl md:text-4xl text-foreground/80 mb-4 italic">
            Modern Wellness
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 font-sans">
            Premium Ayurvedic formulas crafted from 22+ rare herbs 
            for natural vitality and strength.
          </p>

          {/* CTA */}
          <Link to="/products">
            <Button className="btn-primary-glow flex items-center gap-2 text-base px-8 py-6 mx-auto">
              <Sparkles className="w-5 h-5" />
              Explore Products
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-12">
          <TrustBadges />
        </div>
      </div>
    </section>
  );
}

function ProductsSection() {
  const { data: products, isLoading } = useProducts({ first: 8, sortKey: 'BEST_SELLING' });

  return (
    <section className="pt-4 pb-12 relative" id="products">
      <div className="container px-4">
        <div className="text-center mb-8">
          <span className="section-label flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4" />
            Exclusive Products
          </span>
          <h2 className="section-title mb-2">Our Featured Products</h2>
          <LeafBorder className="mt-4 max-w-xs mx-auto" />
        </div>
        
        {isLoading ? (
          <ProductGridSkeleton count={4} compact />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link to="/products">
            <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground">
              View All Products
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function HerbsSection() {
  return (
    <section className="py-12 relative">
      <div className="container px-4">
        <div className="text-center mb-8">
          <span className="section-label flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4" />
            Pure Herbs. Powerful Results
          </span>
          <h2 className="section-title mb-2">The Power Of Pure Herbs</h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto font-display italic">
            Every formula we create is rooted in authentic Ayurveda and powered by carefully selected herbs.
            These ingredients work in harmony with your body to support strength, balance, and long-term wellness.
          </p>
          <LeafBorder className="mt-4 max-w-xs mx-auto" />
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
          {herbs.map((herb, index) => (
            <div
              key={index}
              className="gold-card p-4 min-w-[200px] md:min-w-[220px] text-center flex-shrink-0 group"
            >
              <img
                src={herb.image}
                alt={herb.name}
                className="w-24 h-24 rounded-full object-cover mx-auto mb-3 border-2 border-primary/30 group-hover:border-primary/60 transition-colors"
                loading="lazy"
              />
              <h3 className="font-serif font-semibold text-foreground mb-1">{herb.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-sans">{herb.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <Link to="/products">
            <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground">
              Shop Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function PromoBanner() {
  return (
    <section className="py-6">
      <div className="container px-4">
        <div className="gold-card p-5 md:p-6 text-center relative overflow-hidden">
          <Tag className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-foreground font-display font-semibold text-xl mb-1 italic">
            {promoInfo.text}
          </p>
          <p className="text-sm text-muted-foreground mb-3 font-sans">Use Code:</p>
          <span className="inline-block bg-primary/20 border border-primary/40 text-primary font-bold text-xl px-6 py-2 rounded-lg tracking-widest font-accent">
            {promoInfo.code}
          </span>
        </div>
      </div>
    </section>
  );
}

function ConsultationCTA() {
  return (
    <section className="py-10">
      <div className="container px-4">
        <GoldDivider className="mb-8" />
        <div className="gold-card p-6 md:p-8 text-center relative overflow-hidden">
          {/* Decorative leaves */}
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-10 rotate-[-20deg]">
            <svg width="100" height="150" viewBox="0 0 100 140">
              <path d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" fill="hsl(140 35% 35%)" />
            </svg>
          </div>
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-10 rotate-[20deg] scale-x-[-1]">
            <svg width="100" height="150" viewBox="0 0 100 140">
              <path d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" fill="hsl(140 35% 35%)" />
            </svg>
          </div>
          
          <span className="section-label flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4" />
            Free Health Assessment
          </span>
          <h2 className="section-title mb-4">Not Sure Which Product is Right for You?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto font-display text-lg">
            Take our quick 2-minute health consultation to get personalized 
            Ayurvedic product recommendations based on your specific health concerns.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <span className="trust-badge">
              <Leaf className="w-4 h-4 text-herbal-light" />
              2-Minute Quiz
            </span>
            <span className="trust-badge">100% Confidential</span>
            <span className="trust-badge">Expert Recommendations</span>
          </div>

          <a href="https://wa.me/917042653174?text=Hi! I'd like a free Ayurvedic consultation." target="_blank" rel="noopener noreferrer">
            <Button className="btn-primary-glow text-base px-8 py-6">
              Start Free Consultation
            </Button>
          </a>

          <p className="text-xs text-muted-foreground mt-4">
            Join 8,400+ customers who found their perfect health solution
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-primary/10 relative">
      <GoldDivider className="absolute -top-4 left-0 right-0" />
      <div className="container px-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Leaf className="w-5 h-5 text-herbal-light" />
            <h3 className="font-hero font-bold text-xl text-foreground">JeevanRP Herbal Veda</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto font-display italic">
            Bringing ancient Ayurvedic wisdom to modern wellness. 
            All products are made with 100% natural ingredients.
          </p>
          <LeafBorder className="max-w-xs mx-auto mb-4" />
          <p className="text-xs text-muted-foreground font-accent">
            © 2025 JeevanRP Herbal Veda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen bg-background pb-safe">
      <ScrollingMarquee />
      <Header />
      <main>
        <HeroSection />
        <ProductsSection />
        <CertificationsSection />
        <HerbsSection />
        <ReviewsSection />
        <TestimonialsSection />
        <PromoBanner />
        <StatsSection />
        <ConsultationCTA />
        <FAQSection />
        <Footer />
      </main>
      <FloatingContact />
      <BottomNavigation />
    </div>
  );
}
