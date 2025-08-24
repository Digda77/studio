import type { Supplement, Review, ReviewRatings } from '@/types';

const reviews: Record<string, Review[]> = {
  '1': [
    { id: 'r1-1', author: 'Jane Doe', avatarUrl: 'https://i.pravatar.cc/48?u=1', rating: { price: 5, taste: 4, quality: 5 }, title: 'Excellent Product!', text: 'This whey protein tastes great and mixes very well. I have seen great results in my muscle recovery.', date: '2023-10-15', isFlagged: false },
    { id: 'r1-2', author: 'John Smith', avatarUrl: 'https://i.pravatar.cc/48?u=2', rating: { price: 4, taste: 3, quality: 4 }, title: 'Good, but a bit sweet', text: 'Overall a solid protein powder. The chocolate flavor is a little too sweet for my liking, but it gets the job done.', date: '2023-10-12' },
  ],
  '2': [
    { id: 'r2-1', author: 'Emily White', avatarUrl: 'https://i.pravatar.cc/48?u=3', rating: { price: 5, taste: 5, quality: 5 }, title: 'My daily essential', text: 'I take this every day and feel a noticeable difference in my energy levels. Highly recommend.', date: '2023-09-20' },
  ],
  '3': [
    { id: 'r3-1', author: 'Mike Brown', avatarUrl: 'https://i.pravatar.cc/48?u=4', rating: { price: 5, taste: 5, quality: 5 }, title: 'Pure and effective', text: 'High-quality creatine, no fillers. It dissolves perfectly in water. Helped me push through my plateaus.', date: '2023-11-01' },
    { id: 'r3-2', author: 'Sarah Green', avatarUrl: 'https://i.pravatar.cc/48?u=5', rating: { price: 4, taste: 5, quality: 4 }, title: 'Works as advertised', text: "Good creatine, but I've had others that felt a bit more potent. Still, a great value for the price.", date: '2023-10-25' },
    { id: 'r3-3', author: 'Chris Blue', avatarUrl: 'https://i.pravatar.cc/48?u=6', rating: { price: 5, taste: 5, quality: 5 }, title: 'Top tier stuff!', text: 'This is the best creatine I have ever used. Noticeable strength gains within the first two weeks.', date: '2023-10-18' },
  ],
  '4': [
    { id: 'r4-1', author: 'David Black', avatarUrl: 'https://i.pravatar.cc/48?u=7', rating: { price: 4, taste: 1, quality: 3 }, title: 'Tastes terrible', text: 'The benefits might be there, but the taste is so bad I can barely stomach it. I have to mix it with a lot of juice.', date: '2023-10-05', isFlagged: true, flaggingReason: 'Contains mild profanity.' },
  ],
  '5': [
    { id: 'r5-1', author: 'Laura Pink', avatarUrl: 'https://i.pravatar.cc/48?u=8', rating: { price: 4, taste: 5, quality: 5 }, title: 'Great for joints', text: 'I started taking this for my knee pain and it has helped tremendously. My mobility is much better now.', date: '2023-11-05' },
    { id: 'r5-2', author: 'Tom Gray', avatarUrl: 'https://i.pravatar.cc/48?u=9', rating: { price: 5, taste: 5, quality: 5 }, title: 'Pure and potent', text: 'High quality fish oil without the fishy aftertaste. The softgels are easy to swallow.', date: '2023-10-30' },
  ],
  '6': [
    { id: 'r6-1', author: 'Zoe Young', avatarUrl: 'https://i.pravatar.cc/48?u=10', rating: { price: 5, taste: 5, quality: 4 }, title: 'Relaxing effect', text: 'Helps me unwind before bed. I feel more relaxed and sleep better on the nights I take it.', date: '2023-09-15' },
  ],
    '7': [
    { id: 'r7-1', author: 'Peter Pan', avatarUrl: 'https://i.pravatar.cc/48?u=11', rating: { price: 4, taste: 5, quality: 4 }, title: 'Energy boost!', text: 'Great for a pre-workout boost without the jitters. Tastes amazing too!', date: '2023-11-10' },
  ],
  '8': [
    { id: 'r8-1', author: 'Wendy Darling', avatarUrl: 'https://i.pravatar.cc/48?u=12', rating: { price: 5, taste: 4, quality: 4 }, title: 'Helps with recovery', text: 'I use this after long runs and it really helps with muscle soreness.', date: '2023-11-08' },
  ],
};

const calculateOverallRating = (reviews: Review[]): number => {
    if (reviews.length === 0) return 0;
    let totalStars = 0;
    let totalRatings = 0;
    reviews.forEach(review => {
        if (typeof review.rating === 'number') {
            totalStars += review.rating;
            totalRatings += 1;
        } else if (typeof review.rating === 'object') {
            const { price, taste, quality } = review.rating;
            totalStars += (price + taste + quality) / 3;
            totalRatings += 1;
        }
    });
    return totalRatings > 0 ? totalStars / totalRatings : 0;
};


export const supplements: Supplement[] = [
  {
    id: '1',
    name: 'Gold Standard 100% Whey',
    brand: 'Optimum Nutrition',
    category: 'Protein',
    imageUrl: 'https://placehold.co/400x400/F0B90B/FFFFFF.png',
    description: 'The world\'s best-selling whey protein. It delivers 24g of whey protein to support muscle growth. After training, your body uses protein to help repair and rebuild muscle fibers.',
    reviews: reviews['1'],
    barcode: '748927053355',
    imageHint: 'protein powder',
  },
  {
    id: '2',
    name: 'Vitamin D3 5000 IU',
    brand: 'NOW Foods',
    category: 'Vitamins',
    imageUrl: 'https://placehold.co/400x400/3498DB/FFFFFF.png',
    description: 'High-potency Vitamin D3 softgels that help maintain strong bones and support the immune system. Derived from lanolin.',
    reviews: reviews['2'],
    isNew: true,
    barcode: '733739003724',
    imageHint: 'vitamin bottle',
  },
  {
    id: '3',
    name: 'Creatine Monohydrate',
    brand: 'Myprotein',
    category: 'Other',
    imageUrl: 'https://placehold.co/400x400/9B59B6/FFFFFF.png',
    description: 'One of the most highly researched forms of creatine in the world — our hard-hitting powder is scientifically proven to increase physical performance.',
    reviews: reviews['3'],
    barcode: '5056104506822',
    imageHint: 'creatine powder',
  },
  {
    id: '4',
    name: 'Organic Greens Superfood',
    brand: 'Amazing Grass',
    category: 'Herbs',
    imageUrl: 'https://placehold.co/400x400/2ECC71/FFFFFF.png',
    description: 'A powerful blend of nutritious greens, phytonutrient-packed fruits, and vegetables, digestive enzymes and probiotics.',
    reviews: reviews['4'],
    barcode: '829835000010',
    imageHint: 'greens powder',
  },
  {
    id: '5',
    name: 'Omega-3 Fish Oil',
    brand: 'Nordic Naturals',
    category: 'Minerals',
    imageUrl: 'https://placehold.co/400x400/E74C3C/FFFFFF.png',
    description: 'The perfect Omega-3 formula for everyday wellness. Supports heart and brain health. Fresh, pure, and effective.',
    reviews: reviews['5'],
    isNew: true,
    barcode: '768990017906',
    imageHint: 'fish oil',
  },
  {
    id: '6',
    name: 'Ashwagandha',
    brand: 'Himalaya',
    category: 'Herbs',
    imageUrl: 'https://placehold.co/400x400/27AE60/FFFFFF.png',
    description: 'Promotes stress relief and calmness. Supports your stress and energy levels. USDA certified organic, Non-GMO.',
    reviews: reviews['6'],
    barcode: '605069002015',
    imageHint: 'herbal supplement',
  },
    {
    id: '7',
    name: 'Essential Amino Energy',
    brand: 'Optimum Nutrition',
    category: 'Other',
    imageUrl: 'https://placehold.co/400x400/8E44AD/FFFFFF.png',
    description: 'Unique combination of Aminos and Caffeine. Mix up Essential Amino Energy anytime you want a fruit flavored or coffee house inspired boost of energy and alertness.',
    reviews: reviews['7'],
    barcode: '748927029992',
    imageHint: 'amino energy',
  },
  {
    id: '8',
    name: 'BCAA 2:1:1 Powder',
    brand: 'BulkSupplements',
    category: 'Protein',
    imageUrl: 'https://placehold.co/400x400/F39C12/FFFFFF.png',
    description: 'Branched-Chain Amino Acids (BCAAs) are essential amino acids that have a similar structure. They are Leucine, Isoleucine, and Valine.',
    reviews: reviews['8'],
    isNew: true,
    barcode: '849432007683',
    imageHint: 'BCAA powder',
  },
].map(s => ({...s, rating: calculateOverallRating(s.reviews), reviewsCount: s.reviews.length}));

export const getSupplementById = (id: string): Supplement | undefined => {
  return supplements.find(s => s.id === id);
}
