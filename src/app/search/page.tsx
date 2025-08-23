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

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-headline font-bold tracking-tight">Browse Supplements</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find exactly what you need.</p>
      </div>

      <Card className="mb-8 p-4 md:p-6 sticky top-20 z-40 bg-card/80 backdrop-blur-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div className="relative md:col-span-3 lg:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, brand, or barcode..."
              className="pl-10 h-12 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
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
      </Card>

      <div>
        {filteredSupplements.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
  );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchPageContent />
        </Suspense>
    )
}
