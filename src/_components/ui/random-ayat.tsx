import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shuffle } from 'lucide-react';
import { QuranAPI } from '@/_services/api';

interface RandomAyat {
  surah: number;
  ayat: number;
  text: string;
  translation: string;
}

export function RandomAyatDaily() {
  const [randomAyat, setRandomAyat] = useState<RandomAyat | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRandomAyat = async () => {
    setLoading(true);
    try {
      const ayat = await QuranAPI.getRandomAyat();
      setRandomAyat(ayat);
    } catch (error) {
      console.error('Failed to fetch random ayat:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check if we already have today's ayat
    const today = new Date().toDateString();
    const stored = localStorage.getItem('daily-ayat');
    const storedData = stored ? JSON.parse(stored) : null;
    
    if (storedData && storedData.date === today) {
      setRandomAyat(storedData.ayat);
      setLoading(false);
    } else {
      fetchRandomAyat();
    }
  }, []);

  useEffect(() => {
    if (randomAyat) {
      const today = new Date().toDateString();
      localStorage.setItem('daily-ayat', JSON.stringify({
        date: today,
        ayat: randomAyat
      }));
    }
  }, [randomAyat]);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shuffle className="h-5 w-5" />
            Ayat Harian
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-20 bg-muted rounded"></div>
            <div className="h-16 bg-muted rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!randomAyat) return null;

  return (
    <Card className="bg-gradient-to-br from-primary/5 via-card to-primary/10 border-primary/20 shadow-lg">
      <CardHeader className="pb-3 sm:pb-4 p-4 sm:p-6">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2 sm:gap-3 text-primary">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center">
              <Shuffle className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
            </div>
            <span className="gradient-text font-bold text-lg sm:text-xl">Ayat Harian</span>
          </span>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={fetchRandomAyat}
            className="border-primary/30 hover:bg-primary/10 h-8 w-8 sm:h-9 sm:w-9 p-0"
          >
            <Shuffle className="h-3 w-3 sm:h-4 sm:w-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 p-4 sm:p-6">
        <div className="space-y-4 sm:space-y-6">
          <div className="text-right p-4 sm:p-6 bg-gradient-to-br from-primary/5 to-transparent rounded-xl border border-primary/10">
            <p className="text-lg sm:text-xl lg:text-2xl leading-loose font-arabic text-primary">
              {randomAyat.text}
            </p>
          </div>
          <div className="text-sm sm:text-base leading-relaxed text-foreground font-medium px-1 sm:px-2">
            {randomAyat.translation}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 pt-3 sm:pt-4 border-t border-primary/10">
            <div className="text-sm text-muted-foreground font-medium">
              QS. {randomAyat.surah}:{randomAyat.ayat}
            </div>
            <div className="text-xs text-primary/70">
              ✨ Renungi makna ayat ini
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
