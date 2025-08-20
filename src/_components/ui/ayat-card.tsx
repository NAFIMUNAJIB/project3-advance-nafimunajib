import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bookmark, BookmarkCheck, Play } from 'lucide-react';
import { Ayat } from '@/_lib/types';
import { useBookmarkStore } from '@/_features/stores/bookmark-store';
import { formatAyatNumber } from '@/lib/utils';

interface AyatCardProps {
  ayat: Ayat;
  surahId: number;
  surahName: string;
}

export function AyatCard({ ayat, surahId, surahName }: AyatCardProps) {
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarkStore();
  const bookmarked = isBookmarked(surahId, ayat.nomorAyat);

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(surahId, ayat.nomorAyat);
    } else {
      addBookmark({
        surahId,
        ayatId: ayat.nomorAyat,
        surahName,
        ayatText: ayat.teksArab
      });
    }
  };

  return (
    <Card className="mb-4 sm:mb-6 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card to-card/50 border-l-4 border-l-primary touch-manipulation">
      <CardContent className="p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <Badge variant="outline" className="bg-primary/10 border-primary/30 text-primary font-bold px-2 sm:px-3 py-1 text-xs sm:text-sm">
            Ayat {formatAyatNumber(ayat.nomorAyat)}
          </Badge>
          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBookmark}
              className={`h-8 w-8 sm:h-9 sm:w-9 p-0 rounded-full transition-all duration-200 touch-manipulation ${
                bookmarked 
                  ? 'bg-primary/20 text-primary hover:bg-primary/30' 
                  : 'hover:bg-primary/10 text-muted-foreground hover:text-primary'
              }`}
            >
              {bookmarked ? (
                <BookmarkCheck className="h-3 w-3 sm:h-4 sm:w-4" />
              ) : (
                <Bookmark className="h-3 w-3 sm:h-4 sm:w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 sm:h-9 sm:w-9 p-0 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-primary touch-manipulation"
            >
              <Play className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>
        </div>
        
        <div className="space-y-4 sm:space-y-6">
          <div className="text-right p-4 sm:p-6 bg-gradient-to-br from-primary/5 to-transparent rounded-xl border border-primary/10">
            <p className="text-xl sm:text-2xl lg:text-3xl leading-loose font-arabic text-primary">
              {ayat.teksArab}
            </p>
          </div>
          
          <div className="text-xs sm:text-sm text-muted-foreground italic leading-relaxed px-2 py-2 sm:py-3 bg-muted/30 rounded-lg">
            {ayat.teksLatin}
          </div>
          
          <div className="text-sm sm:text-base leading-relaxed text-foreground font-medium px-1 sm:px-2">
            {ayat.teksIndonesia}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
