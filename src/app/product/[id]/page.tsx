'use client';

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getSupplementById } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import StarRating from '@/components/star-rating';
import RatingsHistogram from '@/components/ratings-histogram';
import ReviewItem from '@/components/review-item';
import { ReviewForm } from '@/components/review-form';
import SimpleHeader from '@/components/simple-header';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/hooks/use-wishlist';
import { useEffect, useState, use } from 'react';

export default function ProductPage({ params }: { params: { id: string } }) {
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  // Note: In newer Next.js versions, you might use React.use(params) here if params were a promise.
  // For this component structure, direct access is currently acceptable.
  const resolvedParams = use(Promise.resolve(params));
  const supplement = getSupplementById(resolvedParams.id);

  if (!supplement) {
    notFound();
  }
  
  const isWishlisted = wishlist.includes(supplement.id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(supplement.id);
    } else {
      addToWishlist(supplement.id);
    }
  };

  const { id, name, brand, category, imageUrl, description, rating, reviewsCount, reviews, imageHint } = supplement;

  return (
    <>
    <SimpleHeader title="Product Details" />
    <div className="px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="flex flex-col items-center gap-4">
            <Card className="overflow-hidden w-full max-w-sm">
                <Image
                    src={imageUrl}
                    alt={name}
                    width={1600}
                    height={900}
                    className="object-cover w-full aspect-[16/9]"
                    data-ai-hint={imageHint || 'supplement product'}
                    priority
                />
            </Card>
            {isClient && (
              <Button 
                variant={isWishlisted ? 'default' : 'outline'} 
                onClick={handleWishlistToggle}
                className="w-full max-w-sm"
              >
                <Heart className={`mr-2 h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </Button>
            )}
        </div>
        <div className="px-2">
          <Badge variant="secondary" className="mb-2">{category}</Badge>
          <h1 className="text-2xl md:text-4xl font-headline font-bold">{name}</h1>
          <p className="text-lg text-muted-foreground mt-1">{brand}</p>
          <p className="mt-4 text-base text-foreground/80">{description}</p>
          
          <Card className="mt-6">
            <CardHeader>
                <CardTitle>Overall Rating</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    <div className="flex flex-col items-center sm:items-start">
                        <span className="text-4xl font-bold">{rating.toFixed(1)}</span>
                        <StarRating rating={rating} />
                        <p className="text-muted-foreground mt-1 text-sm">{reviewsCount} reviews</p>
                    </div>
                    <div className="flex-1 w-full">
                        <RatingsHistogram reviews={reviews} />
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-12 md:mt-16 grid md:grid-cols-2 gap-8 md:gap-12">
        <section>
          <h2 className="text-xl md:text-3xl font-headline font-bold mb-6">Community Reviews</h2>
          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map(review => (
                <ReviewItem key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">Be the first to review this product!</p>
          )}
        </section>

        <section className="md:sticky top-24 h-fit">
            <ReviewForm productId={id} />
        </section>
      </div>
    </div>
    </>
  );
}
