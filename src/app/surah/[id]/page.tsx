'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { Header } from '@/_components/layout/header';
import { AyatCard } from '@/_components/ui/ayat-card';
import { AyatCardSkeleton } from '@/_components/ui/loading-skeleton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { QuranAPI } from '@/_services/api';
import { useLastReadStore } from '@/_features/stores/last-read-store';
import { FormattedText } from '@/_components/ui/formatted-text';
import Link from 'next/link';

export default function SurahPage() {
  const params = useParams();
  const surahId = Number(params.id);
  const { setLastRead } = useLastReadStore();

  const { data: surahDetail, isLoading, error } = useQuery({
    queryKey: ['surah', surahId],
    queryFn: () => QuranAPI.getSurahDetail(surahId),
    enabled: !!surahId && !isNaN(surahId),
  });

  useEffect(() => {
    if (surahDetail?.data) {
      setLastRead({
        surahId: surahDetail.data.nomor,
        ayatId: 1,
        surahName: surahDetail.data.namaLatin,
      });
    }
  }, [surahDetail, setLastRead]);

  if (error) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center text-red-500">
            Gagal memuat surah. Silakan coba lagi.
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild className="touch-manipulation">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Kembali</span>
              </Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              <div className="animate-pulse">
                <div className="h-8 bg-muted rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-muted rounded w-1/4 mb-4"></div>
                <div className="h-20 bg-muted rounded"></div>
              </div>
              {Array.from({ length: 3 }).map((_, i) => (
                <AyatCardSkeleton key={i} />
              ))}
            </div>
          ) : surahDetail?.data ? (
            <>
              <div className="bg-gradient-to-br from-primary/5 via-card to-primary/10 rounded-xl p-4 sm:p-6 lg:p-8 border border-primary/20 shadow-lg">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-6 mb-4 sm:mb-6">
                  <div className="flex-1">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-2">
                      <span className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-xl flex items-center justify-center shadow-lg font-bold text-lg sm:text-xl flex-shrink-0">
                        {surahDetail.data.nomor}
                      </span>
                      <span className="gradient-text">{surahDetail.data.namaLatin}</span>
                    </h1>
                    <p className="text-muted-foreground text-base sm:text-lg font-medium sm:ml-16 lg:ml-18">
                      {surahDetail.data.arti}
                    </p>
                  </div>
                  <div className="text-center lg:text-right flex-shrink-0">
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-arabic mb-2 sm:mb-3 text-primary">
                      {surahDetail.data.nama}
                    </p>
                    <div className="flex gap-1 sm:gap-2 justify-center lg:justify-end flex-wrap">
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-xs sm:text-sm">{surahDetail.data.jumlahAyat} ayat</Badge>
                      <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 text-xs sm:text-sm">{surahDetail.data.tempatTurun}</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card/80 rounded-lg p-4 sm:p-6 border border-primary/10 backdrop-blur-sm">
                  <h3 className="text-base sm:text-lg font-semibold text-primary mb-3 sm:mb-4 flex items-center gap-2">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs sm:text-sm">
                      📖
                    </span>
                    Tentang Surah Ini
                  </h3>
                  <FormattedText 
                    text={surahDetail.data.deskripsi}
                    className="text-xs sm:text-sm text-muted-foreground"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  <h2 className="text-xl font-semibold">Ayat-ayat</h2>
                </div>
                
                {surahDetail.data.ayat.map((ayat) => (
                  <AyatCard
                    key={ayat.nomorAyat}
                    ayat={ayat}
                    surahId={surahDetail.data.nomor}
                    surahName={surahDetail.data.namaLatin}
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}
