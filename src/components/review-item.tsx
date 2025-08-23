import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import StarRating from './star-rating';
import { Bot, AlertTriangle } from 'lucide-react';
import type { Review } from '@/types';

interface ReviewItemProps {
  review: Review;
}

const ReviewItem = ({ review }: ReviewItemProps) => {
  const authorInitials = review.author.split(' ').map(n => n[0]).join('');

  return (
    <div className="flex space-x-4 py-6 border-b last:border-b-0">
      <Avatar>
        <AvatarImage src={review.avatarUrl} alt={review.author} />
        <AvatarFallback>{authorInitials}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-lg">{review.author}</h4>
            <p className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
          </div>
          <StarRating rating={review.rating} />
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
