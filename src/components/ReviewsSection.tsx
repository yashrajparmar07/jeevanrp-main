import { Star, Leaf, Quote } from 'lucide-react';
import { reviews, testimonials } from '@/data/content';

export function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="gold-card p-5 min-w-[300px] md:min-w-[350px]">
      <div className="flex items-center gap-3 mb-4">
        <img 
          src={review.image} 
          alt={review.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-primary/40"
          loading="lazy"
        />
        <div>
          <h4 className="font-serif font-semibold text-foreground">{review.name}, {review.age}</h4>
          <p className="text-sm text-muted-foreground font-accent">{review.location}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-3">
        {Array(5).fill(0).map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < review.rating ? 'fill-primary text-primary' : 'text-muted'}`}
          />
        ))}
        <span className="text-sm text-muted-foreground ml-2">{review.duration}</span>
      </div>

      <p className="text-foreground mb-4 italic font-display text-lg">"{review.review}"</p>

      <div className="bg-herbal/10 border border-herbal/20 rounded-xl p-3 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1">
            <Leaf className="w-3 h-3 text-herbal-light" />
            Energy
          </span>
          <span className="text-primary font-medium font-accent">+{review.improvements.energy}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-1.5">
          <div 
            className="bg-gradient-gold h-1.5 rounded-full" 
            style={{ width: `${review.improvements.energy}%` }}
          />
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1">
            <Leaf className="w-3 h-3 text-herbal-light" />
            Stamina
          </span>
          <span className="text-primary font-medium font-accent">+{review.improvements.stamina}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-1.5">
          <div 
            className="bg-gradient-gold h-1.5 rounded-full" 
            style={{ width: `${review.improvements.stamina}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-herbal-light flex items-center gap-1 mt-3">
        <Leaf className="w-3 h-3" />
        {review.product}
      </p>
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section className="py-10 relative">
      {/* Decorative leaf */}
      <div className="absolute right-0 top-0 w-24 h-24 opacity-10 pointer-events-none rotate-[20deg]">
        <svg viewBox="0 0 100 140" className="w-full h-full">
          <path d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" fill="hsl(140 35% 35%)" />
        </svg>
      </div>
      
      <div className="container px-4">
        <div className="text-center mb-6">
          <span className="section-label flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4" />
            Real Results
          </span>
          <h2 className="section-title">Customer Transformations</h2>
          <p className="text-muted-foreground text-sm mt-1">Real customer experiences from across India</p>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-10 relative">
      <div className="container px-4">
        <div className="text-center mb-6">
          <span className="section-label flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4" />
            Rave Reviews
          </span>
          <h2 className="section-title">Hear What Our Customers Say!</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="gold-card p-5 relative">
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              <h4 className="font-serif font-semibold text-primary mb-2">{t.title}</h4>
              <p className="text-foreground text-sm italic mb-4 font-display text-base">"{t.quote}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                  <span className="text-primary-foreground text-xs font-bold">{t.name.charAt(0)}</span>
                </div>
                <div>
                <p className="text-sm font-medium text-foreground font-accent">{t.name}</p>
                <p className="text-xs text-muted-foreground font-sans">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}