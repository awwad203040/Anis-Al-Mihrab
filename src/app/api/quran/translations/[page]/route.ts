import { NextRequest, NextResponse } from 'next/server';

type TranslationLang = 'en' | 'fr' | 'tr' | 'ur' | 'it' | 'de';

interface EditionConfig {
  edition: string;
  qfResourceId: number;
  translatorName: string;
  dir: 'rtl' | 'ltr';
}

const EDITIONS: Record<TranslationLang, EditionConfig> = {
  en: {
    edition: 'en.sahih',
    qfResourceId: 20,
    translatorName: 'Saheeh International',
    dir: 'ltr',
  },
  fr: {
    edition: 'fr.hamidullah',
    qfResourceId: 31,
    translatorName: 'Muhammad Hamidullah',
    dir: 'ltr',
  },
  tr: {
    edition: 'tr.diyanet',
    qfResourceId: 77,
    translatorName: 'Diyanet İşleri Meali',
    dir: 'ltr',
  },
  ur: {
    edition: 'ur.jalandhry',
    qfResourceId: 234,
    translatorName: 'فتح محمد جالندھری',
    dir: 'rtl',
  },
  it: {
    edition: 'it.piccardo',
    qfResourceId: 153,
    translatorName: 'Hamza Roberto Piccardo',
    dir: 'ltr',
  },
  de: {
    edition: 'de.bubenheim',
    qfResourceId: 27,
    translatorName: 'Frank Bubenheim & Nadeem Elyas',
    dir: 'ltr',
  },
};

function cleanTranslationText(raw: string): string {
  return raw
    .replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchFromAlQuranCloud(
  pageNum: number,
  edition: string
): Promise<Record<string, string> | null> {
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/page/${pageNum}/${edition}`, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'AnisAlMihrab/3.8.0 (https://awwad2030.vercel.app)',
      },
      next: { revalidate: 86400 },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as {
      code?: number;
      data?: {
        ayahs?: Array<{
          text: string;
          numberInSurah: number;
          surah?: { number: number };
        }>;
      };
    };

    const ayahs = json?.data?.ayahs || [];
    if (ayahs.length === 0) return null;

    const translations: Record<string, string> = {};
    for (const ayah of ayahs) {
      if (ayah.surah?.number && ayah.numberInSurah && ayah.text) {
        translations[`${ayah.surah.number}:${ayah.numberInSurah}`] = cleanTranslationText(ayah.text);
      }
    }

    return Object.keys(translations).length > 0 ? translations : null;
  } catch {
    return null;
  }
}

async function fetchFromQuranCom(
  pageNum: number,
  resourceId: number
): Promise<Record<string, string> | null> {
  try {
    const res = await fetch(
      `https://api.quran.com/api/v4/verses/by_page/${pageNum}?words=false&per_page=50&translations=${resourceId}`,
      {
        headers: {
          Accept: 'application/json',
          'User-Agent': 'AnisAlMihrab/3.8.0 (https://awwad2030.vercel.app)',
        },
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) return null;

    const json = (await res.json()) as {
      verses?: Array<{
        verse_key?: string;
        translations?: Array<{ text?: string }>;
      }>;
    };

    const verses = json?.verses || [];
    if (verses.length === 0) return null;

    const translations: Record<string, string> = {};
    for (const verse of verses) {
      const text = verse.translations?.[0]?.text;
      if (verse.verse_key && text) {
        translations[verse.verse_key] = cleanTranslationText(text);
      }
    }

    return Object.keys(translations).length > 0 ? translations : null;
  } catch {
    return null;
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ page: string }> }
) {
  try {
    const { page } = await params;
    const pageNum = parseInt(page, 10);
    if (isNaN(pageNum) || pageNum < 1 || pageNum > 604) {
      return NextResponse.json(
        { error: 'Invalid page number (1-604)' },
        { status: 400 }
      );
    }

    const langParam = (request.nextUrl.searchParams.get('lang') || 'en') as TranslationLang;
    if (!EDITIONS[langParam]) {
      return NextResponse.json(
        { error: 'Unsupported translation language' },
        { status: 400 }
      );
    }

    const config = EDITIONS[langParam];

    // Primary: api.alquran.cloud, automatic fallback: api.quran.com
    const translations =
      (await fetchFromAlQuranCloud(pageNum, config.edition)) ||
      (await fetchFromQuranCom(pageNum, config.qfResourceId));

    if (!translations) {
      return NextResponse.json(
        { error: 'Translation temporarily unavailable' },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        pageNumber: pageNum,
        lang: langParam,
        edition: config.edition,
        translatorName: config.translatorName,
        dir: config.dir,
        translations,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
        },
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error fetching page translation:', message);
    return NextResponse.json(
      { error: 'Failed to load translation' },
      { status: 500 }
    );
  }
}
