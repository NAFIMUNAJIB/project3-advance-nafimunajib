import { SurahResponse, SurahDetailResponse, TafsirResponse } from '@/_lib/types';

const BASE_URL = 'https://equran.id/api/v2';

export class QuranAPI {
  static async getSurahList(): Promise<SurahResponse> {
    const response = await fetch(`${BASE_URL}/surat`);
    if (!response.ok) {
      throw new Error('Failed to fetch surah list');
    }
    return response.json();
  }

  static async getSurahDetail(nomor: number): Promise<SurahDetailResponse> {
    const response = await fetch(`${BASE_URL}/surat/${nomor}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch surah ${nomor}`);
    }
    return response.json();
  }

  static async getTafsir(nomor: number): Promise<TafsirResponse> {
    const response = await fetch(`${BASE_URL}/tafsir/${nomor}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch tafsir ${nomor}`);
    }
    return response.json();
  }

  static async getRandomAyat(): Promise<{ surah: number; ayat: number; text: string; translation: string }> {
    // Get random surah
    const surahList = await this.getSurahList();
    const randomSurahIndex = Math.floor(Math.random() * surahList.data.length);
    const randomSurah = surahList.data[randomSurahIndex];
    
    // Get random ayat from that surah
    const surahDetail = await this.getSurahDetail(randomSurah.nomor);
    const randomAyatIndex = Math.floor(Math.random() * surahDetail.data.ayat.length);
    const randomAyat = surahDetail.data.ayat[randomAyatIndex];
    
    return {
      surah: randomSurah.nomor,
      ayat: randomAyat.nomorAyat,
      text: randomAyat.teksArab,
      translation: randomAyat.teksIndonesia
    };
  }
}
