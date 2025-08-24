import Image from 'next/image';
import Link from 'next/link';
import { Supplement } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import StarRating from './star-rating';

interface ProductCardProps {
  supplement: Supplement;
}

const ProductCard = ({ supplement }: ProductCardProps) => {
  return (
    <Link href={`/product/${supplement.id}`} className="group block">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="relative p-0">
          <Image
            src={supplement.imageUrl}
            alt={supplement.name}
            width={1600}
            height={900}
            className="rounded-t-lg aspect-[16/9] object-cover"
            data-ai-hint={supplement.imageHint || 'supplement product'}
          />
          {supplement.isNew && (
            <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">New</Badge>
          )}
        </CardHeader>
        <CardContent className="pt-6 flex-grow">
          <Badge variant="secondary" className="mb-2">{supplement.category}</Badge>
          <CardTitle className="text-lg font-headline font-bold leading-tight group-hover:text-primary transition-colors">
            {supplement.name}
          </CardTitle>
          <p className="text-muted-foreground mt-1">{supplement.brand}</p>
        </CardContent>
        <CardFooter>
          <div className="flex items-center justify-between w-full">
            <StarRating rating={supplement.rating} />
            <span className="text-sm font-medium text-muted-foreground">
              {supplement.reviewsCount} review{supplement.reviewsCount !== 1 ? 's' : ''}
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default ProductCard;
