
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ScanLine, User, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';


const NavLink = ({ href, label, icon: Icon }: { href: string, label: string, icon: React.ElementType }) => {
  const pathname = usePathname();
  const isActive = (pathname === '/' && href === '/') || (href !== '/' && pathname.startsWith(href));

  return (
    <Link href={href} className="flex-1">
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
};


const BottomNavbar = () => {
  const { isAuthenticated } = useAuth();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true)
  }, [])
  
  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/search', label: 'Search', icon: Search },
    { href: '/wishlist', label: 'Wishlist', icon: Heart },
    { href: isClient && isAuthenticated ? '/profile' : '/login', label: 'Profile', icon: User },
  ];

  const leftLinks = navLinks.slice(0, 2);
  const rightLinks = navLinks.slice(2);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t z-50">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {leftLinks.map(link => (
          <NavLink key={link.href} {...link} />
        ))}
        
        <div className="flex-1 flex justify-center items-center">
            <Button size="icon" className="w-16 h-16 rounded-full -translate-y-6 shadow-lg" asChild>
                <Link href="/scan">
                    <ScanLine className="h-8 w-8" />
                    <span className="sr-only">Scan</span>
                </Link>
            </Button>
        </div>

        {rightLinks.map(link => (
          <NavLink key={link.href} {...link} />
        ))}
      </div>
    </div>
  );
};

export default BottomNavbar;
