import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

export function SurahCardSkeleton() {
  return (
    <Card className="bg-gradient-to-br from-card to-card/50 backdrop-blur-sm animate-pulse">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Skeleton className="w-12 h-12 rounded-xl bg-primary/20" />
            <div>
              <Skeleton className="h-6 w-36 mb-2 bg-primary/10" />
              <Skeleton className="h-4 w-28 bg-muted/50" />
            </div>
          </div>
          <div className="text-right">
            <Skeleton className="h-7 w-24 mb-2 bg-primary/20" />
            <Skeleton className="h-5 w-20 bg-primary/10" />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-16 bg-primary/10" />
          <Skeleton className="h-3 w-24 bg-muted/50" />
        </div>
      </CardContent>
    </Card>
  );
}

export function AyatCardSkeleton() {
  return (
    <Card className="mb-4">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-6 w-12" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-8 rounded" />
            <Skeleton className="h-8 w-8 rounded" />
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="text-right">
            <Skeleton className="h-8 w-full mb-2" />
            <Skeleton className="h-8 w-3/4 ml-auto" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </CardContent>
    </Card>
  );
}
