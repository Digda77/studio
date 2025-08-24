'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import StarRating from './star-rating';
import { Bot } from 'lucide-react';
import type { Review, ReviewRatings } from '@/types';

interface ReviewItemProps {
  review: Review;
}

const renderRating = (rating: number | ReviewRatings) => {
    if (typeof rating === 'number') {
        return <StarRating rating={rating} />
    }
    const overallRating = (rating.price + rating.taste + rating.quality) / 3;

    return (
        <div className="flex flex-col gap-2">
             <div className="flex items-center gap-2">
                <span className="font-semibold text-sm w-28">Gesamt:</span>
                <StarRating rating={overallRating} />
            </div>
            <div className="flex items-center gap-2">
                <span className="font-semibold text-sm w-28">Preis/Leistung:</span>
                <StarRating rating={rating.price} />
            </div>
             <div className="flex items-center gap-2">
                <span className="font-semibold text-sm w-28">Geschmack:</span>
                <StarRating rating={rating.taste} />
            </div>
             <div className="flex items-center gap-2">
                <span className="font-semibold text-sm w-28">Qualität:</span>
                <StarRating rating={rating.quality} />
            </div>
        </div>
    )
}

const ReviewItem = ({ review }: ReviewItemProps) => {
  const authorInitials = review.author.split(' ').map(n => n[0]).join('');
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    // Format date on the client-side to avoid hydration mismatch
    setFormattedDate(new Date(review.date).toLocaleDateString());
  }, [review.date]);

  return (
    <div className="flex space-x-4 py-6 border-b last:border-b-0">
      <Avatar>
        <AvatarImage src={review.avatarUrl} alt={review.author} />
        <AvatarFallback>{authorInitials}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div>
            <h4 className="font-semibold text-lg">{review.author}</h4>
            <p className="text-sm text-muted-foreground">{formattedDate}</p>
          </div>
          <div className="mt-2 sm:mt-0">
             {renderRating(review.rating)}
          </div>
        </div>
        <div className="mt-4">
            <h5 className="font-bold text-base mb-1">{review.title}</h5>
            <p className="text-foreground/80">{review.text}</p>
        </div>
        {review.isFlagged && (
          <div className="mt-4">
            <Badge variant="destructive" className="flex items-center w-fit">
              <Bot className="h-4 w-4 mr-2" />
              <span>AI Moderation: {review.flaggingReason}</span>
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewItem;
