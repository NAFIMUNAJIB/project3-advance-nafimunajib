'use client';

import { Header } from '@/_components/layout/header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookmarkCheck, ArrowLeft, Trash2 } from 'lucide-react';
import { useBookmarkStore } from '@/_features/stores/bookmark-store';
import { formatAyatNumber } from '@/lib/utils';
import Link from 'next/link';

export default function BookmarksPage() {
  const { bookmarks, removeBookmark } = useBookmarkStore();

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Kembali
              </Link>
            </Button>
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <BookmarkCheck className="h-8 w-8" />
              Bookmark Saya
            </h1>
            <p className="text-muted-foreground">
              {bookmarks.length} ayat tersimpan
            </p>
          </div>

          {bookmarks.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <BookmarkCheck className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Belum ada bookmark yang disimpan
                </p>
                <Button asChild className="mt-4">
                  <Link href="/">
                    Mulai Membaca
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {bookmarks.map((bookmark) => (
                <Card key={`${bookmark.surahId}-${bookmark.ayatId}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">
                          QS. {bookmark.surahId}:{formatAyatNumber(bookmark.ayatId)}
                        </Badge>
                        <span className="font-medium">{bookmark.surahName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                        >
                          <Link href={`/surah/${bookmark.surahId}#ayat-${bookmark.ayatId}`}>
                            Buka
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeBookmark(bookmark.surahId, bookmark.ayatId)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-lg leading-loose font-arabic">
                        {bookmark.ayatText}
                      </p>
                    </div>
                    
                    <div className="text-xs text-muted-foreground mt-4">
                      Disimpan pada {new Date(bookmark.createdAt).toLocaleDateString('id-ID')}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
