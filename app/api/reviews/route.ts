import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { z } from 'zod';

export type StoredReview = {
  id: string;
  tag: string;
  initial: string;
  author: string;
  note: string;
  quote: string;
  rating: number;
  createdAt: string;
  source?: 'google' | 'site';
  photoUrl?: string;
};

export type GoogleMeta = {
  connected: boolean;
  rating: number | null;
  totalCount: number | null;
  writeReviewUrl: string | null;
  mapsUrl: string | null;
};

type GooglePlaceReview = {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    photoUri?: string;
  };
};

type GooglePlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlaceReview[];
};

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'reviews.json');

const reviewSchema = z.object({
  author: z.string().trim().min(2, 'Please enter your name').max(80),
  service: z.string().trim().min(2, 'Please select a service').max(80),
  location: z.string().trim().max(120).optional().default(''),
  rating: z.coerce.number().int().min(1).max(5),
  quote: z.string().trim().min(8, 'Please write at least a short review').max(800),
});

async function readLocalReviews(): Promise<StoredReview[]> {
  try {
    const raw = await readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredReview[]) : [];
  } catch {
    return [];
  }
}

async function saveLocalReviews(reviews: StoredReview[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(reviews, null, 2), 'utf8');
}

async function fetchGoogleReviews(): Promise<{
  reviews: StoredReview[];
  googleMeta: GoogleMeta;
}> {
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const customWriteUrl = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL?.trim() || null;

  const fallbackWriteUrl =
    customWriteUrl ||
    (placeId
      ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
          placeId
        )}`
      : null);

  if (!placeId || !apiKey) {
    return {
      reviews: [],
      googleMeta: {
        connected: false,
        rating: null,
        totalCount: null,
        writeReviewUrl: fallbackWriteUrl,
        mapsUrl: null,
      },
    };
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask':
            'displayName,rating,userRatingCount,googleMapsUri,reviews',
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      console.error('Google Places API error:', res.status);
      return {
        reviews: [],
        googleMeta: {
          connected: false,
          rating: null,
          totalCount: null,
          writeReviewUrl: fallbackWriteUrl,
          mapsUrl: null,
        },
      };
    }

    const data = (await res.json()) as GooglePlaceResponse;
    const rawReviews = Array.isArray(data.reviews) ? data.reviews : [];

    const mapped: StoredReview[] = rawReviews
      .map((rev, idx): StoredReview | null => {
        const text = (rev.text?.text || rev.originalText?.text || '').trim();
        if (!text) return null;
        const author = (rev.authorAttribution?.displayName || 'Google Customer').trim();
        const cleanQuote = text.replace(/^["“]|["”]$/g, '');
        const ratingVal = Math.min(5, Math.max(1, Math.round(rev.rating ?? 5)));
        return {
          id: rev.name || `google-${idx}`,
          tag: 'Google Review',
          initial: author[0]?.toUpperCase() || 'G',
          author,
          note: rev.relativePublishTimeDescription
            ? `Google · ${rev.relativePublishTimeDescription}`
            : 'Verified Google Review',
          quote: `“${cleanQuote}”`,
          rating: ratingVal,
          createdAt: rev.publishTime || new Date().toISOString(),
          source: 'google',
          photoUrl: rev.authorAttribution?.photoUri,
        };
      })
      .filter((item): item is StoredReview => item !== null);

    return {
      reviews: mapped,
      googleMeta: {
        connected: true,
        rating: typeof data.rating === 'number' ? data.rating : null,
        totalCount: typeof data.userRatingCount === 'number' ? data.userRatingCount : null,
        writeReviewUrl: fallbackWriteUrl,
        mapsUrl: data.googleMapsUri || null,
      },
    };
  } catch (err) {
    console.error('Failed to fetch Google reviews:', err);
    return {
      reviews: [],
      googleMeta: {
        connected: false,
        rating: null,
        totalCount: null,
        writeReviewUrl: fallbackWriteUrl,
        mapsUrl: null,
      },
    };
  }
}

export async function GET() {
  const [{ reviews: googleReviews, googleMeta }, localReviews] = await Promise.all([
    fetchGoogleReviews(),
    readLocalReviews(),
  ]);

  const combined = [
    ...googleReviews,
    ...localReviews.map((r) => ({ ...r, source: r.source ?? ('site' as const) })),
  ];

  return NextResponse.json({
    reviews: combined,
    googleMeta,
  });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message ?? 'Please fill all required fields.';
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  const { author, service, location, rating, quote } = parsed.data;
  const cleanQuote = quote.replace(/^["“]|["”]$/g, '');
  const monthYear = new Date().toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });

  const newReview: StoredReview = {
    id: `rev-${Date.now()}`,
    tag: service,
    initial: author[0].toUpperCase(),
    author,
    note: location ? `${location} · ${monthYear}` : `Customer Review · ${monthYear}`,
    quote: `“${cleanQuote}”`,
    rating,
    createdAt: new Date().toISOString(),
    source: 'site',
  };

  try {
    const existing = await readLocalReviews();
    const updatedLocal = [newReview, ...existing].slice(0, 100);
    await saveLocalReviews(updatedLocal);
    const { reviews: googleReviews, googleMeta } = await fetchGoogleReviews();
    const combined = [
      ...googleReviews,
      ...updatedLocal.map((r) => ({ ...r, source: r.source ?? ('site' as const) })),
    ];
    return NextResponse.json(
      { ok: true, review: newReview, reviews: combined, googleMeta },
      { status: 201 }
    );
  } catch (err) {
    console.error('Failed to save review:', err);
    return NextResponse.json(
      {
        error:
          'Unable to save review on this server filesystem. Connect Google Places API or a cloud database for serverless hosting.',
      },
      { status: 500 }
    );
  }
}
