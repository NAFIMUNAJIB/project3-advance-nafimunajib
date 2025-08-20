export interface Surah {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  deskripsi: string;
  audioFull: {
    [key: string]: string;
  };
}

export interface SurahResponse {
  code: number;
  message: string;
  data: Surah[];
}

export interface Ayat {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio: {
    [key: string]: string;
  };
}

export interface SurahDetailResponse {
  code: number;
  message: string;
  data: {
    nomor: number;
    nama: string;
    namaLatin: string;
    jumlahAyat: number;
    tempatTurun: string;
    arti: string;
    deskripsi: string;
    audioFull: {
      [key: string]: string;
    };
    ayat: Ayat[];
  };
}

export interface Tafsir {
  ayat: number;
  tafsir: string;
}

export interface TafsirResponse {
  code: number;
  message: string;
  data: {
    nomor: number;
    nama: string;
    namaLatin: string;
    jumlahAyat: number;
    tempatTurun: string;
    arti: string;
    deskripsi: string;
    tafsir: Tafsir[];
  };
}

export interface Bookmark {
  surahId: number;
  ayatId: number;
  surahName: string;
  ayatText: string;
  createdAt: Date;
}

export interface LastRead {
  surahId: number;
  ayatId: number;
  surahName: string;
  updatedAt: Date;
}

export interface Preferences {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  arabicFont: 'uthmani' | 'indopak';
}
