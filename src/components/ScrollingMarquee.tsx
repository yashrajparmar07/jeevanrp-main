import { marqueeItems } from '@/data/content';

export function ScrollingMarquee() {
  return (
    <section className="py-2 bg-herbal/10 border-y border-herbal/20 overflow-hidden mb-0">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-4 text-sm md:text-base font-accent font-semibold text-primary tracking-wide">
            ⭐ {item}
          </span>
        ))}
      </div>
    </section>
  );
}
