import { stats, certifications, certificationBadges } from '@/data/content';
import { Leaf, Users, Star, Clock, Award } from 'lucide-react';
import { LeafBorder } from './LeafDecoration';

export function StatsSection() {
  const statItems = [
    { icon: Leaf, value: stats.herbs, label: 'Ayurvedic Herbs' },
    { icon: Users, value: stats.customers, label: 'Happy Customers' },
    { icon: Star, value: stats.rating, label: 'Average Rating' },
    { icon: Clock, value: stats.experience, label: 'Years Experience' },
  ];

  return (
    <section className="py-10 relative">
      <div className="container px-4">
        <div className="text-center mb-6">
          <span className="section-label flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4" />
            Why Trust Us
          </span>
          <h2 className="section-title">Our Journey In Numbers</h2>
          <LeafBorder className="mt-4 max-w-xs mx-auto" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statItems.map((stat, index) => (
            <div key={index} className="gold-card p-5 text-center group hover:border-primary/40 transition-all">
              <div className="w-12 h-12 rounded-full bg-herbal/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-herbal/30 transition-colors">
                <stat.icon className="w-6 h-6 text-herbal-light" />
              </div>
              <div className="text-2xl font-accent font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1 font-sans">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section className="py-8 bg-herbal/5 border-y border-herbal/10">
      <div className="container px-4">
        {/* Text-based certifications */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-2">
          {certifications.map((cert, index) => (
            <div key={index} className="flex flex-col items-center gap-2 text-center group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div className="text-xs font-medium text-foreground font-accent">{cert.name}</div>
              <div className="text-[10px] text-muted-foreground font-sans">{cert.description}</div>
            </div>
          ))}
        </div>

        {/* Image-based quality badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-4 mt-4 border-t border-herbal/10">
          {certificationBadges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center gap-2 text-center group">
              <img
                src={badge.image}
                alt={badge.name}
                className="w-12 h-12 object-contain group-hover:scale-110 transition-transform"
                loading="lazy"
              />
              <div className="text-xs font-medium text-foreground font-accent">{badge.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}