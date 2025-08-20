import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Surah } from '@/_lib/types';

interface SurahCardProps {
  surah: Surah;
  onClick?: () => void;
}

export function SurahCard({ surah, onClick }: SurahCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm touch-manipulation"
      onClick={onClick}
    >
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-xl flex items-center justify-center font-bold text-base sm:text-lg shadow-lg flex-shrink-0">
              {surah.nomor}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-lg sm:text-xl text-foreground mb-1 truncate">{surah.namaLatin}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium line-clamp-1">{surah.arti}</p>
            </div>
          </div>
          <div className="text-right flex-shrink-0 ml-3">
            <p className="text-xl sm:text-2xl font-arabic mb-1 sm:mb-2 text-primary">{surah.nama}</p>
            <div className="flex gap-1 sm:gap-2 justify-end">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 text-xs">
                {surah.jumlahAyat} ayat
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 text-xs">
            {surah.tempatTurun}
          </Badge>
          <div className="text-xs text-muted-foreground hidden sm:block">
            Klik untuk membaca →
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
