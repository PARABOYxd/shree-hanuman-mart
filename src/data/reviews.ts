/**
 * Real, published customer reviews only — copied as written from the shop's
 * Google Business Profile (5.0 from 7 reviews, checked 2026-12-20).
 *
 * These are the fallback shown when the Google Places API key is not set.
 * When GOOGLE_MAPS_API_KEY is set, src/lib/google-reviews.ts fetches the live
 * reviews instead. Never add sample, rewritten or invented reviews.
 */
export type CustomerReview = {
  /** Reviewer name as shown on Google. */
  author: string;
  /** Whole stars, 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Review text exactly as published. */
  text: string;
  /** Publication date, ISO format: YYYY-MM-DD. Omit when only "2 weeks ago" is known. */
  date?: string;
  /** Type of job, e.g. "Office clearance". */
  job?: string;
  /** Customer's area, e.g. "Bandra West". */
  area?: string;
  /** Where the review was published. */
  source: "Google";
  /** Link to the review or profile, if available. */
  sourceUrl?: string;
};

const googleProfile = "https://g.page/r/CRWjl958zi7OEAI";

export const customerReviews: CustomerReview[] = [
  {
    author: "Chetan Ahuji",
    rating: 5,
    text: "Excellent service! Staff bahut helpful aur supportive hai. They explain everything properly and make sure all your doubts are cleared. Sabhi log bahut politely baat karte hain aur genuinely help karte hain. Overall, it was a very good experience. Highly recommended!",
    source: "Google",
    sourceUrl: googleProfile,
  },
  {
    author: "Payal Jain",
    rating: 5,
    text: "Excellent service! They came to my home, weighed the scrap properly and paid a fair price. Very professional and hassle-free experience. Highly recommended!",
    source: "Google",
    sourceUrl: googleProfile,
  },
  {
    author: "Vikram Jain",
    rating: 5,
    text: "Good experience. Genuine people, fair prices and smooth service. Everything was handled properly. Would definitely recommend!",
    source: "Google",
    sourceUrl: googleProfile,
  },
];
