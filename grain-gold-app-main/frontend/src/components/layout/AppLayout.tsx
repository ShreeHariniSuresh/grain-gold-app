import React from 'react';
import { BottomNavigation } from './BottomNavigation';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  className?: string;
}

export function AppLayout({ children, showNav = true, className }: AppLayoutProps) {
  return (
    <div className={cn("min-h-screen bg-background", className)}>
      <main className={cn(
        "pb-20 min-h-screen",
        showNav && "pb-24"
      )}>
        {children}
      </main>
      {showNav && <BottomNavigation />}
    </div>
  );
}
