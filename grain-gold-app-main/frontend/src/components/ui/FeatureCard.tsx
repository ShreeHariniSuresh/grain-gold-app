import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
  className?: string;
  badge?: string;
}

export function FeatureCard({ 
  icon: Icon, 
  title, 
  description, 
  onClick, 
  className,
  badge 
}: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative flex flex-col items-start p-5 rounded-2xl bg-card border border-border/50",
        "shadow-soft hover:shadow-premium transition-all duration-300",
        "hover:border-gold/30 hover:scale-[1.02] active:scale-[0.98]",
        "text-left w-full",
        className
      )}
    >
      {badge && (
        <span className="absolute -top-2 -right-2 px-2 py-0.5 text-xs font-semibold bg-gold text-forest rounded-full">
          {badge}
        </span>
      )}
      
      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-gold shadow-gold mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 text-forest" />
      </div>
      
      <h3 className="font-display text-lg font-semibold text-foreground mb-1">
        {title}
      </h3>
      
      <p className="text-sm text-muted-foreground line-clamp-2">
        {description}
      </p>
    </button>
  );
}
