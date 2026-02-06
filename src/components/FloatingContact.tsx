import { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '7042653174';
  const whatsappLink = `https://wa.me/91${phoneNumber}?text=Hi! I'm interested in your Ayurvedic products.`;
  const callLink = `tel:+91${phoneNumber}`;

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-3">
      {/* Expanded Options */}
      {isOpen && (
        <div className="flex flex-col gap-3 animate-fade-in-up">
          {/* Call Button */}
          <a
            href={callLink}
            className="flex items-center gap-3 bg-secondary/90 backdrop-blur-xl border border-border/30 rounded-full pl-4 pr-5 py-3 shadow-lg hover:bg-secondary transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-medium text-foreground">Call Now</span>
              <span className="block text-xs text-muted-foreground">+91 {phoneNumber}</span>
            </div>
          </a>

          {/* WhatsApp Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366]/90 backdrop-blur-xl border border-[#25D366]/30 rounded-full pl-4 pr-5 py-3 shadow-lg hover:bg-[#25D366] transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-medium text-white">WhatsApp</span>
              <span className="block text-xs text-white/80">Chat with us</span>
            </div>
          </a>
        </div>
      )}

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
          isOpen 
            ? 'bg-secondary border border-border/30 rotate-0' 
            : 'bg-[#25D366] hover:bg-[#25D366]/90 shadow-[0_0_20px_rgba(37,211,102,0.4)]'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>
    </div>
  );
}
