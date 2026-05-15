'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  BarChart3,
  FileText,
} from 'lucide-react';

const routes = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    label: 'Accounts',
    icon: Wallet,
    href: '/accounts',
  },
  {
    label: 'Money Management',
    icon: TrendingUp,
    href: '/money-management',
  },
  {
    label: 'Analytics',
    icon: BarChart3,
    href: '/analytics',
  },
  {
    label: 'Reports',
    icon: FileText,
    href: '/reports',
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col gap-2 bg-muted/40 p-4">
      <div className="mb-4 px-3 py-2">
        <h2 className="text-lg font-semibold">Family Finance</h2>
      </div>
      <nav className="flex flex-col gap-1">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200 hover:bg-accent hover:scale-[1.02]',
              pathname === route.href
                ? 'bg-accent text-accent-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <route.icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            {route.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
