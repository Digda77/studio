
'use client';

import Link from 'next/link';
import { ArrowRight, Flame, Sparkles, User } from 'lucide-react';
import { supplements } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Logo from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import type { Supplement } from '@/types';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [isClient, setIsClient] = useState(false);
  const [forYou, setForYou] = useState<Supplement[]>([]);

  useEffect(() => {
    setIsClient(true);
    // Shuffle supplements for the "For You" section only on the client
    setForYou([...supplements].sort(() => 0.5 - Math.random()).slice(0, 8));
  }, []);

  const popularSupplements = supplements.filter(s => s.rating >= 4.2).slice(0, 8);
  const newArrivals = supplements.filter(s => s.isNew).slice(0, 8);

  return (
    <div className="flex flex-col">
       <header className="p-4 border-b bg-card flex justify-between items-center">
         <Logo />
         <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="icon" asChild>
                <Link href={isClient && isAuthenticated ? "/profile" : "/login"}>
                    <User />
                    <span className="sr-only">Profile</span>
                </Link>
            </Button>
         </div>
      </header>
      <div className="px-4 py-8 md:py-12">
        <section className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-headline font-bold mb-4 tracking-tight">
            Find Your Perfect Supplement
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground">
            Scan, search, and get trusted reviews.
          </p>
        </section>
        
        <section className="mb-12 md:mb-16">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl font-headline font-bold flex items-center gap-2">
              <Flame className="text-primary" /> Popular
            </h2>
            <Button variant="link" asChild>
              <Link href="/search?sort=popular">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <Carousel
            opts={{
              align: 'start',
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {popularSupplements.map((supplement) => (
                <CarouselItem key={supplement.id} className="basis-2/3 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 pl-2">
                    <ProductCard supplement={supplement} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>

        <section className="mb-12 md:mb-16">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl font-headline font-bold flex items-center gap-2">
              <Sparkles className="text-primary" /> New Arrivals
            </h2>
            <Button variant="link" asChild>
              <Link href="/search?sort=new">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {newArrivals.slice(0,4).map(supplement => (
              <ProductCard key={supplement.id} supplement={supplement} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl font-headline font-bold">For You</h2>
            <Button variant="link" asChild>
              <Link href="/search">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {forYou.slice(0,4).map(supplement => (
              <ProductCard key={supplement.id} supplement={supplement} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
