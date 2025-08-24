'use client';

import { useState, useEffect } from 'react';
import { useWishlist } from '@/hooks/use-wishlist';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function WishlistButton({ productId }: { productId: string }) {
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <Button variant="outline" className="w-full max-w-sm" disabled><Heart className="mr-2 h-5 w-5" /> Add to Wishlist</Button>;
  }

  const isWishlisted = wishlist.includes(productId);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  return (
    <Button 
      variant={isWishlisted ? 'default' : 'outline'} 
      onClick={handleWishlistToggle}
      className="w-full max-w-sm"
    >
      <Heart className={`mr-2 h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
      {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
    </Button>
  );
}
