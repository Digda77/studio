import { Suspense } from 'react';
import ProductDetails from '@/components/product-details';
import { Skeleton } from '@/components/ui/skeleton';
import SimpleHeader from '@/components/simple-header';

function ProductPageSkeleton() {
  return (
    <>
      <SimpleHeader title="Product Details" />
      <div className="px-4 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="flex flex-col items-center gap-4">
            <Skeleton className="w-full max-w-sm aspect-video rounded-lg" />
            <Skeleton className="h-10 w-full max-w-sm" />
          </div>
          <div className="px-2">
            <Skeleton className="h-6 w-24 mb-2 rounded-full" />
            <Skeleton className="h-10 w-3/4 mb-2" />
            <Skeleton className="h-6 w-1/2 mb-4" />
            <Skeleton className="h-20 w-full" />
            
            <div className="mt-6">
              <Skeleton className="h-48 w-full" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<ProductPageSkeleton />}>
      <ProductDetails productId={params.id} />
    </Suspense>
  );
}
