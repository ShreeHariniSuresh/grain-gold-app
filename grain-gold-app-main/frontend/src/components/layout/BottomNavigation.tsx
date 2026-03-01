import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  Home, 
  ScanLine, 
  MessageCircle, 
  Users, 
  Warehouse,
  User 
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

const farmerNavItems: NavItem[] = [
  { icon: Home, label: 'nav.home', path: '/dashboard' },
  { icon: ScanLine, label: 'nav.detect', path: '/pest-detection' },
  { icon: MessageCircle, label: 'nav.chat', path: '/chat' },
  { icon: Users, label: 'nav.community', path: '/community' },
  { icon: User, label: 'nav.profile', path: '/profile' },
];

const warehouseNavItems: NavItem[] = [
  { icon: Home, label: 'nav.home', path: '/dashboard' },
  { icon: Warehouse, label: 'nav.storage', path: '/storage' },
  { icon: MessageCircle, label: 'nav.chat', path: '/chat' },
  { icon: Users, label: 'nav.community', path: '/community' },
  { icon: User, label: 'nav.profile', path: '/profile' },
];

export function BottomNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLang();
  
  const navItems = user?.role === 'warehouse_owner' ? warehouseNavItems : farmerNavItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border/50 safe-area-pb">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center justify-center flex-1 h-full px-2 py-1 transition-all duration-200",
                "hover:bg-gold/5 rounded-lg",
                isActive && "text-gold"
              )}
            >
              <div className={cn(
                "relative p-1.5 rounded-xl transition-all duration-200",
                isActive && "bg-gold/15"
              )}>
                <item.icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-gold" : "text-muted-foreground"
                )} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full" />
                )}
              </div>
              <span className={cn(
                "text-[10px] font-medium mt-0.5 transition-colors",
                isActive ? "text-gold" : "text-muted-foreground"
              )}>
                {t(item.label)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
