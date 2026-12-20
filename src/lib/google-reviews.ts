import type { CustomerReview } from "@/data/reviews";
import { siteConfig } from "@/config/site";

/**
 * Real Google reviews from the Google Places API (New).
 *
 * Env vars (server only, never NEXT_PUBLIC):
 *   GOOGLE_MAPS_API_KEY  — API key with "Places API (New)" enabled
 *   GOOGLE_PLACE_ID      — optional; found automatically by name + shop pin when empty
 *
 * The response is cached for 24 hours (Google allows caching up to 30 days).
 * When the key is missing or the request fails, the home page falls back to the
 * plain Google links — no invented reviews or ratings are ever shown.
 */

const PLACES_API = "https://places.googleapis.com/v1";
const REVALIDATE_SECONDS = 24 * 60 * 60;

export type GoogleReviewsResult = {
  reviews: CustomerReview[];
  rating: number | null;
  total: number | null;
};

type ApiReview = {
  rating?: number;
  publishTime?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string };
};

type ApiPlace = {
  rating?: number;
  userRatingCount?: number;
  reviews?: ApiReview[];
};

const EMPTY: GoogleReviewsResult = { reviews: [], rating: null, total: null };

function clampRating(n: number): CustomerReview["rating"] {
  const r = Math.round(n);
  if (r <= 1) return 1;
  if (r >= 5) return 5;
  return r as 2 | 3 | 4;
}

/** Find the shop's Place ID by name and map pin. Returns null on any failure. */
async function findPlaceId(key: string): Promise<string | null> {
  const a = siteConfig.address;
  const textQuery = [siteConfig.shopName ?? siteConfig.name, a?.streetAddress, a?.locality, a?.postalCode]
    .filter(Boolean)
    .join(", ");

  const body: Record<string, unknown> = {
    textQuery,
    languageCode: "en",
    pageSize: 1,
  };
  if (siteConfig.geo) {
    body.locationBias = {
      circle: {
        center: { latitude: siteConfig.geo.latitude, longitude: siteConfig.geo.longitude },
        radius: 3000,
      },
    };
  }

  const res = await fetch(`${PLACES_API}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id",
    },
    body: JSON.stringify(body),
    next: { revalidate: REVALIDATE_SECONDS * 7 },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { places?: { id?: string }[] };
  return data.places?.[0]?.id ?? null;
}

export async function getGoogleReviews(): Promise<GoogleReviewsResult> {
  const key = process.env.GOOGLE_MAPS_API_KEY?.trim();
  if (!key) return EMPTY;

  try {
    const placeId = process.env.GOOGLE_PLACE_ID?.trim() || (await findPlaceId(key));
    if (!placeId) return EMPTY;

    const res = await fetch(`${PLACES_API}/places/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "reviews,rating,userRatingCount",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return EMPTY;

    const place = (await res.json()) as ApiPlace;
    const profile = siteConfig.socialLinks.googleBusiness;

    const reviews: CustomerReview[] = (place.reviews ?? [])
      .map((r): CustomerReview | null => {
        const author = r.authorAttribution?.displayName?.trim();
        const text = (r.text?.text ?? r.originalText?.text)?.trim();
        const date = r.publishTime?.slice(0, 10);
        if (!author || !text || !date || typeof r.rating !== "number") return null;
        return {
          author,
          rating: clampRating(r.rating),
          text,
          date,
          source: "Google",
          ...(profile ? { sourceUrl: profile } : {}),
        };
      })
      .filter((r): r is CustomerReview => r !== null)
      .sort((x, y) => (y.date ?? "").localeCompare(x.date ?? ""));

    return {
      reviews,
      rating: typeof place.rating === "number" ? place.rating : null,
      total: typeof place.userRatingCount === "number" ? place.userRatingCount : null,
    };
  } catch {
    return EMPTY;
  }
}
