export interface Review {
  id: string;
  author: string;
  avatarUrl: string;
  rating: number;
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
  rating: number;
  reviewsCount: number;
  description: string;
  reviews: Review[];
  isNew?: boolean;
  barcode: string;
}
