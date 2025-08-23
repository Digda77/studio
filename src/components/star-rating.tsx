import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
  starClassName?: string;
  showText?: boolean;
}

const StarRating = ({
  rating,
  totalStars = 5,
  className,
  starClassName,
  showText = false,
}: StarRatingProps) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} className={cn('w-5 h-5 text-yellow-400 fill-yellow-400', starClassName)} />
        ))}
        {halfStar && (
            <Star key="half" className={cn('w-5 h-5 text-yellow-400', starClassName)} style={{clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)'}} />
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className={cn('w-5 h-5 text-gray-300', starClassName)} />
        ))}
      </div>
      {showText && <span className="text-sm text-muted-foreground font-medium">{rating.toFixed(1)} out of {totalStars}</span>}
    </div>
  );
};

export default StarRating;
