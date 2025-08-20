# Quran Reader Project

## Quick Commands
- `npm run dev` - Start development server
- `npm run build` - Build production version
- `npm run type-check` - Check TypeScript types
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure
- `/app` → Next.js pages (home, surah detail, bookmarks)
- `/_components` → Reusable UI components (cards, layout)
- `/_features` → Zustand stores (bookmarks, preferences, last-read)
- `/_services` → API layer (equran API integration)
- `/_lib` → Utilities (search, formatting, types)

## Tech Stack
- Next.js 15 with TypeScript
- Tailwind CSS v4 + shadcn/ui
- Zustand for state management
- React Query for data fetching
- Fuse.js for fuzzy search
- next-themes for dark mode
- next-pwa for PWA features

## APIs Used
- Base URL: `https://equran.id/api/v2`
- Surah list: `/surat`
- Surah detail: `/surat/{nomor}`
- Tafsir: `/tafsir/{nomor}`

## Features
- ✅ Daftar surah dengan pencarian
- ✅ Detail surah dengan ayat-ayat
- ✅ Bookmark system
- ✅ Last read tracking
- ✅ Dark/light mode
- ✅ Random ayat harian
- ✅ PWA support
- ✅ Responsive design

## Deployment
Ready for Vercel deployment with zero config.
