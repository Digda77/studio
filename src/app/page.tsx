import Link from 'next/link';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { supplements } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function Home() {
  const popularSupplements = supplements.filter(s => s.rating >= 4.2).slice(0, 8);
  const newArrivals = supplements.filter(s => s.isNew).slice(0, 8);
  const forYou = [...supplements].sort(() => 0.5 - Math.random()).slice(0, 8); // Random for demo

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <section className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">
          Find Your Perfect Supplement
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Scan, search, and get trusted reviews. Making your health journey simpler and more transparent.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="font-bold">
            <Link href="/search">Browse Products</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-bold">
            <Link href="/search">Scan a Barcode</Link>
          </Button>
        </div>
      </section>
      
      <section className="mb-12 md:mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-headline font-bold flex items-center gap-2">
            <Flame className="text-primary" /> Popular Supplements
          </h2>
          <Button variant="link" asChild>
            <Link href="/search?sort=popular">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {popularSupplements.map((supplement) => (
              <CarouselItem key={supplement.id} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="p-1">
                  <ProductCard supplement={supplement} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </section>

      <section className="mb-12 md:mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-headline font-bold flex items-center gap-2">
            <Sparkles className="text-primary" /> New Arrivals
          </h2>
          <Button variant="link" asChild>
            <Link href="/search?sort=new">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.slice(0,4).map(supplement => (
            <ProductCard key={supplement.id} supplement={supplement} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-headline font-bold">For You</h2>
          <Button variant="link" asChild>
            <Link href="/search">View All <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {forYou.slice(0,4).map(supplement => (
            <ProductCard key={supplement.id} supplement={supplement} />
          ))}
        </div>
      </section>
    </div>
  );
}
