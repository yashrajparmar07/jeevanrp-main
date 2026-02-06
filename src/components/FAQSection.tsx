import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from '@/data/content';
import { Leaf } from 'lucide-react';
import { GoldDivider } from './LeafDecoration';

export function FAQSection() {
  return (
    <section className="py-10 relative">
      {/* Decorative leaf */}
      <div className="absolute left-0 bottom-0 w-20 h-20 opacity-10 pointer-events-none rotate-[-30deg]">
        <svg viewBox="0 0 100 140" className="w-full h-full">
          <path d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" fill="hsl(140 35% 35%)" />
        </svg>
      </div>
      
      <div className="container px-4">
        <GoldDivider className="mb-8" />
        <div className="text-center mb-6">
          <span className="section-label flex items-center justify-center gap-2">
            <Leaf className="w-4 h-4" />
            FAQs
          </span>
          <h2 className="section-title">Common Questions</h2>
        </div>
        
        <Accordion type="single" collapsible className="space-y-3 max-w-2xl mx-auto">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="gold-card border-0 px-5 data-[state=open]:border-primary/30"
            >
              <AccordionTrigger className="text-left text-foreground hover:no-underline py-4 font-display text-base">
                <span className="flex items-start gap-2">
                  <Leaf className="w-4 h-4 text-herbal-light mt-1 flex-shrink-0" />
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4 pl-6 font-sans">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}