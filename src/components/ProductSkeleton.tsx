/**
 * Product Loading Skeleton
 * 
 * Displays animated placeholder content while products are loading.
 */

import { Skeleton } from '@/components/ui/skeleton';

export function ProductCardSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className="glass-card overflow-hidden">
      <Skeleton className="w-full aspect-square" />
      <div className="p-4">
        <Skeleton className="h-4 w-16 mb-2" />
        <Skeleton className={`h-5 w-full mb-1 ${compact ? '' : 'mb-2'}`} />
        {!compact && (
          <>
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-3/4 mb-3" />
          </>
        )}
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>
        {!compact && <Skeleton className="h-10 w-full mt-3" />}
      </div>
    </div>
  );
}

export function ProductGridSkeleton({
  count = 4,
  compact = false,
  columns = 'grid-cols-2 md:grid-cols-4',
}: {
  count?: number;
  compact?: boolean;
  columns?: string;
}) {
  return (
    <div className={`grid ${columns} gap-4`}>
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} compact={compact} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="animate-pulse">
      <Skeleton className="w-full aspect-square rounded-2xl mb-6" />
      <Skeleton className="h-4 w-32 mb-3" />
      <Skeleton className="h-8 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-5/6 mb-4" />
      <div className="flex items-center gap-3 mb-6">
        <Skeleton className="h-10 w-24" />
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-6 w-20" />
      </div>
      <Skeleton className="h-14 w-full rounded-xl mb-6" />
      <div className="grid grid-cols-3 gap-3 mb-8">
        <Skeleton className="h-20 rounded-xl" />
        <Skeleton className="h-20 rounded-xl" />
        <Skeleton className="h-20 rounded-xl" />
      </div>
    </div>
  );
}
