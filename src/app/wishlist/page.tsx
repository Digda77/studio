'use client';

import { Suspense, useState, useEffect } from 'react';
import SimpleHeader from '@/components/simple-header';
import { useWishlist } from '@/hooks/use-wishlist';
import { supplements } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import { Heart } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function WishlistPageContent() {
  const { wishlist } = useWishlist();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <>
        <SimpleHeader title="Your Wishlist" />
        <div className="px-4 py-8 md:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                    <Skeleton className="h-[125px] w-full rounded-xl" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  const wishlistItems = supplements.filter(s => wishlist.includes(s.id));

  return (
    <>
      <SimpleHeader title="Your Wishlist" />
      <div className="px-4 py-8 md:py-12">
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {wishlistItems.map(supplement => (
              <ProductCard key={supplement.id} supplement={supplement} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
             <div className="inline-block p-4 bg-muted rounded-full mb-4">
                <Heart className="h-12 w-12 text-muted-foreground" />
             </div>
            <h2 className="text-2xl font-semibold mb-2">Your Wishlist is Empty</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Tap the heart icon on any product to add it to your list. Your saved items will appear here.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default function WishlistPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <WishlistPageContent />
        </Suspense>
    )
}
