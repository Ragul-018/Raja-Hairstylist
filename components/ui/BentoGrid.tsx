import React, { ReactNode } from "react";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps {
  name: string;
  description?: string;
  cta?: string;
  href?: string;
  className?: string;
  background?: React.ReactNode;
  Icon?: React.ComponentType<any>;
  price?: string;
  duration?: string;
  onClick?: () => void;
  delay?: number;
}

export const BentoGrid = ({ children, className }: BentoGridProps) => {
  return (
    <div
      className={`grid w-full auto-rows-[20rem] md:auto-rows-[22rem] grid-cols-1 md:grid-cols-3 gap-4 ${className}`}
    >
      {children}
    </div>
  );
};

export function BentoCard({
  name,
  description,
  cta,
  href,
  className = "",
  background,
  Icon,
  price,
  duration,
  onClick,
  delay,
}: BentoCardProps) {
  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border border-white/10 bg-neutral-900/60 hover:border-gold-500/30 transition-colors shadow-lg ${className} grid place-items-center text-center p-6 sm:p-8 min-h-[280px]`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      role={onClick ? "button" : undefined}
    >
      {/* background */}
      <div className="absolute inset-0 pointer-events-none">{background}</div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/20" />

      {/* content */}
      <div className="relative z-10 grid place-items-center gap-3 sm:gap-4 max-w-[46ch]">
        {Icon && (
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        )}
        <h3 className="font-serif font-bold text-white text-xl sm:text-2xl md:text-3xl">
          {name}
        </h3>
        {description && (
          <p className="text-neutral-300 text-sm sm:text-base leading-7">
            {description}
          </p>
        )}

        {(price || duration) && (
          <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
            {duration && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-neutral-200">
                {duration}
              </span>
            )}
            {price && (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-500/15 border border-gold-500/30 text-gold-300">
                {price}
              </span>
            )}
          </div>
        )}

        {cta && (
          <a
            href={href || "#"}
            className="mt-1 inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 text-sm font-medium"
          >
            {cta}
          </a>
        )}
      </div>
    </div>
  );
}
