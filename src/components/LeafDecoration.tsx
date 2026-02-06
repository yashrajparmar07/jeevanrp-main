import { Leaf } from 'lucide-react';

interface LeafDecorationProps {
  className?: string;
  variant?: 'left' | 'right' | 'corner' | 'inline';
}

export function LeafDecoration({ className = '', variant = 'left' }: LeafDecorationProps) {
  const variants = {
    left: 'left-0 top-1/4 -translate-x-1/2 rotate-[-30deg]',
    right: 'right-0 top-1/3 translate-x-1/2 rotate-[30deg] scale-x-[-1]',
    corner: 'right-4 top-4 rotate-[15deg]',
    inline: 'inline-block mx-2',
  };

  if (variant === 'inline') {
    return (
      <Leaf className={`w-5 h-5 text-herbal-light opacity-60 ${className}`} />
    );
  }

  return (
    <div 
      className={`absolute pointer-events-none z-0 opacity-20 ${variants[variant]} ${className}`}
      aria-hidden="true"
    >
      <svg 
        width="100" 
        height="140" 
        viewBox="0 0 100 140" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="animate-leaf-sway"
      >
        {/* Main leaf shape */}
        <path 
          d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" 
          fill="url(#leafGradient)"
          opacity="0.6"
        />
        {/* Center vein */}
        <path 
          d="M50 20 L50 120" 
          stroke="hsl(140 35% 45%)" 
          strokeWidth="1.5" 
          opacity="0.4"
        />
        {/* Side veins */}
        <path 
          d="M50 40 L30 55 M50 60 L25 80 M50 80 L30 95" 
          stroke="hsl(140 35% 45%)" 
          strokeWidth="1" 
          opacity="0.3"
        />
        <path 
          d="M50 40 L70 55 M50 60 L75 80 M50 80 L70 95" 
          stroke="hsl(140 35% 45%)" 
          strokeWidth="1" 
          opacity="0.3"
        />
        <defs>
          <linearGradient id="leafGradient" x1="50" y1="10" x2="50" y2="130" gradientUnits="userSpaceOnUse">
            <stop stopColor="hsl(140 35% 35%)" />
            <stop offset="1" stopColor="hsl(140 35% 25%)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function LeafBorder({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-herbal/30 to-transparent" />
      <Leaf className="w-4 h-4 text-herbal-light opacity-50 rotate-45" />
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-herbal/30 to-transparent" />
    </div>
  );
}

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 py-4 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="flex items-center gap-2">
        <span className="text-primary/40 text-lg">✦</span>
        <Leaf className="w-5 h-5 text-herbal-light opacity-40" />
        <span className="text-primary/40 text-lg">✦</span>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </div>
  );
}

export function FloatingLeaves() {
  return (
    <>
      <div className="absolute left-0 top-[15%] opacity-15 pointer-events-none">
        <svg width="80" height="120" viewBox="0 0 100 140" className="animate-float">
          <path d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" fill="hsl(140 35% 35%)" />
        </svg>
      </div>
      <div className="absolute right-0 top-[35%] opacity-10 pointer-events-none scale-x-[-1]">
        <svg width="60" height="90" viewBox="0 0 100 140" className="animate-float" style={{ animationDelay: '1s' }}>
          <path d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" fill="hsl(140 35% 35%)" />
        </svg>
      </div>
      <div className="absolute left-[10%] bottom-[20%] opacity-10 pointer-events-none rotate-[-20deg]">
        <svg width="50" height="75" viewBox="0 0 100 140" className="animate-float" style={{ animationDelay: '2s' }}>
          <path d="M50 10 C15 40 5 80 50 130 C95 80 85 40 50 10Z" fill="hsl(140 35% 35%)" />
        </svg>
      </div>
    </>
  );
}