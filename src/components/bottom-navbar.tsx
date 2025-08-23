'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ScanLine, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/search', label: 'Search', icon: Search },
];

const BottomNavbar = () => {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t z-50">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const isActive = (pathname === '/' && href === '/') || (pathname.startsWith(href) && href !== '/');
          return (
            <Link key={href} href={href} className="flex-1">
              <div
                className={cn(
                  'flex flex-col items-center gap-1 p-2 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            </Link>
          );
        })}
        <div className="flex-1 flex justify-center items-center">
            <Button size="icon" className="w-16 h-16 rounded-full -translate-y-6 shadow-lg" asChild>
                <Link href="/search">
                    <ScanLine className="h-8 w-8" />
                    <span className="sr-only">Scan</span>
                </Link>
            </Button>
        </div>
        <Link href="#" className="flex-1">
            <div className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-primary">
                <User className="h-6 w-6" />
                <span className="text-xs font-medium">Profile</span>
            </div>
        </Link>
      </div>
    </div>
  );
};

export default BottomNavbar;
