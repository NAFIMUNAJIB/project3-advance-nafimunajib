'use client';

import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Header } from '@/_components/layout/header';
import { SurahCard } from '@/_components/ui/surah-card';
import { SurahCardSkeleton } from '@/_components/ui/loading-skeleton';
import { RandomAyatDaily } from '@/_components/ui/random-ayat';
import { QuranAPI } from '@/_services/api';
import { createSurahSearch } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const { data: surahResponse, isLoading, error } = useQuery({
    queryKey: ['surahs'],
    queryFn: QuranAPI.getSurahList,
  });

  const filteredSurahs = useMemo(() => {
    if (!surahResponse?.data || !searchQuery.trim()) {
      return surahResponse?.data || [];
    }

    const fuse = createSurahSearch(surahResponse.data);
    return fuse.search(searchQuery).map(result => result.item);
  }, [surahResponse?.data, searchQuery]);

  const handleSurahClick = (nomor: number) => {
    router.push(`/surah/${nomor}`);
  };

  if (error) {
    return (
      <div className="min-h-screen">
        <Header showSearch />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center text-red-500">
            Gagal memuat data. Silakan coba lagi.
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 islamic-pattern">
      <Header 
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch 
      />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="space-y-6 sm:space-y-8">
          {/* Hero Section */}
          <div className="text-center py-4 sm:py-6 lg:py-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 gradient-text">
              Quran Reader
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
              Baca Al-Quran dengan mudah dan nyaman. Nikmati pengalaman membaca yang tenang dan khusyuk.
            </p>
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-primary/70 px-4">
              <span>🕌</span>
              <span className="text-center">Dilengkapi bookmark, pencarian, dan mode gelap</span>
              <span>📚</span>
            </div>
          </div>

          <RandomAyatDaily />

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 mb-4 sm:mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
                  Daftar Surah
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {filteredSurahs.length} surah tersedia
                </p>
              </div>
              {searchQuery && (
                <div className="text-xs sm:text-sm text-primary bg-primary/10 px-3 py-2 rounded-lg border border-primary/20">
                  📝 Hasil pencarian: &ldquo;{searchQuery}&rdquo;
                </div>
              )}
            </div>
            
            <div className="space-y-3 sm:space-y-4">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <SurahCardSkeleton key={i} />
                ))
              ) : (
                filteredSurahs.map((surah) => (
                  <SurahCard
                    key={surah.nomor}
                    surah={surah}
                    onClick={() => handleSurahClick(surah.nomor)}
                  />
                ))
              )}
            </div>

            {filteredSurahs.length === 0 && !isLoading && searchQuery && (
              <div className="text-center py-8 sm:py-12">
                <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">🔍</div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">Tidak ditemukan</h3>
                <p className="text-sm sm:text-base text-muted-foreground px-4">
                  Tidak ada surah yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
