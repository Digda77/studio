'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, Search, X } from 'lucide-react';
import { supplements } from '@/lib/mock-data';
import type { Supplement, SupplementCategory } from '@/types';
import ProductCard from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import SimpleHeader from '@/components/simple-header';

const categories: SupplementCategory[] = ['Vitamins', 'Minerals', 'Protein', 'Herbs', 'Other'];

function SearchPageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [minRating, setMinRating] = useState<string>('all');

  const filteredSupplements = useMemo(() => {
    return supplements.filter(supplement => {
      const matchesQuery = supplement.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           supplement.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           supplement.barcode.includes(searchQuery);
      const matchesCategory = selectedCategory === 'all' || supplement.category === selectedCategory;
      const matchesRating = minRating === 'all' || supplement.rating >= Number(minRating);
      return matchesQuery && matchesCategory && matchesRating;
    });
  }, [searchQuery, selectedCategory, minRating]);

  const FilterSheet = () => (
     <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon">
            <Filter />
          </Button>
        </SheetTrigger>
        <SheetContent>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-4">Filters</h3>
              <div className="space-y-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={minRating} onValueChange={setMinRating}>
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="Any Rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Rating</SelectItem>
                    <SelectItem value="4">4 Stars & Up</SelectItem>
                    <SelectItem value="3">3 Stars & Up</SelectItem>
                    <SelectItem value="2">2 Stars & Up</SelectItem>
                    <SelectItem value="1">1 Star & Up</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
        </SheetContent>
      </Sheet>
  );

  return (
    <>
      <SimpleHeader title="Browse" />
      <div className="px-4 py-8 md:py-12">
        <div className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search..."
              className="pl-10 h-12 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <FilterSheet />
        </div>

        <div>
          {filteredSupplements.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredSupplements.map(supplement => (
                <ProductCard key={supplement.id} supplement={supplement} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold mb-2">No Results Found</h2>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchPageContent />
        </Suspense>
    )
}
