import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Moon, Sun, Search, Home, Bookmark } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';

interface HeaderProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

export function Header({ searchValue = '', onSearchChange, showSearch = false }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-6 flex-1">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 font-bold text-lg sm:text-xl hover:opacity-80 transition-opacity">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground shadow-lg text-sm sm:text-base">
                📖
              </div>
              <span className="gradient-text hidden xs:inline">Quran Reader</span>
              <span className="gradient-text xs:hidden">Quran</span>
            </Link>
            
            {showSearch && (
              <div className="relative flex-1 max-w-xs sm:max-w-sm lg:max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari surah..."
                  value={searchValue}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  className="pl-10 text-sm border-primary/20 focus:border-primary shadow-sm w-full"
                />
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10 h-9 w-9 sm:h-10 sm:w-auto sm:px-3">
              <Link href="/">
                <Home className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">Beranda</span>
              </Link>
            </Button>
            
            <Button variant="ghost" size="sm" asChild className="hover:bg-primary/10 h-9 w-9 sm:h-10 sm:w-auto sm:px-3">
              <Link href="/bookmarks">
                <Bookmark className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">Bookmark</span>
              </Link>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="hover:bg-primary/10 h-9 w-9 sm:h-10 sm:w-10"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
