import { cn } from '@/shared/lib/utils';

export interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className }: SkeletonProps) => {
  return (
    <div className={cn(
      'relative overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800',
      'after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:animate-shimmer after:bg-[length:200%_100%]',
      className
    )} />
  );
};

export const MovieCardSkeleton = () => {
  return (
    <div className="rounded-xl overflow-hidden">
      <Skeleton className="aspect-[2/3] w-full rounded-xl" />
      <div className="p-3 space-y-2 mt-2">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-2/5" />
      </div>
    </div>
  );
};
