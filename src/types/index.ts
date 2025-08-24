export interface ReviewRatings {
  price: number;
  taste: number;
  quality: number;
}

export interface Review {
  id: string;
  author: string;
  avatarUrl: string;
  rating: number | ReviewRatings; // Can be a single number or detailed ratings
  title: string;
  text: string;
  date: string;
  isFlagged?: boolean;
  flaggingReason?: string;
}

export type SupplementCategory = 'Vitamins' | 'Minerals' | 'Protein' | 'Herbs' | 'Other';

export interface Supplement {
  id: string;
  name: string;
  brand: string;
  category: SupplementCategory;
  imageUrl: string;
  rating: number; // This will be the overall average rating
  reviewsCount: number;
  description: string;
  reviews: Review[];
  isNew?: boolean;
  barcode: string;
  imageHint?: string;
}
