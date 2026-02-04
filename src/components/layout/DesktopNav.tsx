import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Home, PawPrint, CreditCard, Truck, User, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import logoHorizontal from '@/assets/logo-horizontal.png';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Home },
  { path: '/pets', label: 'My Pets', icon: PawPrint },
  { path: '/subscriptions', label: 'Subscriptions', icon: CreditCard },
  { path: '/delivery', label: 'Delivery', icon: Truck },
  { path: '/account', label: 'Account', icon: User },
];

const adminNavItems = [
  { path: '/admin', label: 'Admin Panel', icon: Settings },
];

export function DesktopNav() {
  const location = useLocation();
  const { isAdmin, signOut } = useAuth();

  const items = isAdmin ? [...navItems, ...adminNavItems] : navItems;

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border">
      <div className="p-6 border-b border-border">
        <Link to="/dashboard">
          <img src={logoHorizontal} alt="Toto's Bureau" className="h-10" />
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {items.map(item => {
          const isActive = location.pathname === item.path || 
            (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground"
          onClick={signOut}
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
