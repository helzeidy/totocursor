import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Home, PawPrint, CreditCard, Truck, User, Settings } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
  { path: '/dashboard', label: 'Home', icon: Home },
  { path: '/pets', label: 'Pets', icon: PawPrint },
  { path: '/subscriptions', label: 'Subs', icon: CreditCard },
  { path: '/delivery', label: 'Delivery', icon: Truck },
  { path: '/account', label: 'Account', icon: User },
];

const adminNavItems = [
  { path: '/admin', label: 'Admin', icon: Settings },
];

export function MobileNav() {
  const location = useLocation();
  const { isAdmin } = useAuth();

  const items = isAdmin ? [...navItems, ...adminNavItems] : navItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:hidden">
      <div className="flex justify-around items-center h-16">
        {items.map(item => {
          const isActive = location.pathname === item.path || 
            (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
