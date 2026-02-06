import { ShieldCheck, Leaf, Truck, Package } from 'lucide-react';
import { topBannerItems } from '@/data/content';

export function TopBanner() {
  return (
    <div className="bg-herbal/20 border-b border-herbal/20 overflow-hidden">
      <div className="py-2">
        {/* Scrolling marquee with all banner items */}
        <div className="flex animate-marquee whitespace-nowrap">
          {[...topBannerItems, ...topBannerItems, ...topBannerItems].map((item, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1.5 text-herbal-light text-xs md:text-sm mx-6"
            >
              <Leaf className="w-3.5 h-3.5 flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <span className="trust-badge">
        <ShieldCheck className="w-4 h-4 text-herbal-light" />
        AYUSH Certified
      </span>
      <span className="trust-badge">
        <Leaf className="w-4 h-4 text-herbal-light" />
        No Side Effects
      </span>
      <span className="trust-badge">
        <Truck className="w-4 h-4 text-herbal-light" />
        Discreet Delivery
      </span>
    </div>
  );
}