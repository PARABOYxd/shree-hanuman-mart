import { Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { googleReviewUrl } from "@/config/links";
import { formatPostDate } from "@/lib/blog";
import type { GoogleReviewsResult } from "@/lib/google-reviews";
import { customerReviews } from "@/data/reviews";
import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/Button";

/**
 * Real customer reviews from the Google Places API (see src/lib/google-reviews.ts).
 * When no reviews are available, this shows only honest Google links.
 * No review schema is emitted.
 */
type ReviewsSectionProps = Partial<Pick<GoogleReviewsResult, "rating" | "total">> & {
  reviews?: GoogleReviewsResult["reviews"];
};

export function ReviewsSection({ reviews: liveReviews, rating = null, total = null }: ReviewsSectionProps) {
  const allReviews = liveReviews && liveReviews.length > 0 ? liveReviews : customerReviews;
  const reviews = allReviews.slice(0, 3);
  const googleProfile = siteConfig.socialLinks.googleBusiness;
  const reviewUrl = googleReviewUrl ?? googleProfile;

  return (
    <section className="border-t border-rule bg-paper-deep py-12 sm:py-16" aria-labelledby="reviews-title">
      <Container className="grid gap-7 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 id="reviews-title" className="text-[1.75rem] font-bold leading-tight text-ink sm:text-4xl">
            Customer reviews
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            What customers say about selling scrap and booking clearances with us.
          </p>
        </div>

        <div>
          {reviews.length > 0 ? (
            <>
              {rating !== null && total !== null && total > 0 && (
                <p className="mb-5 text-base font-semibold text-ink">
                  Rated {rating.toFixed(1)} out of 5 from {total} Google {total === 1 ? "review" : "reviews"}.
                </p>
              )}
              <ul className="grid gap-5 md:grid-cols-3">
                {reviews.map((review) => (
                  <li key={`${review.author}-${review.text}`} className="flex flex-col border-t-4 border-forest bg-white p-5">
                    <div className="flex gap-0.5 text-accent" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }, (_, i) => (
                        <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <blockquote className="mt-3 flex-1 text-[0.97rem] leading-relaxed text-ink-soft">“{review.text}”</blockquote>
                    <p className="mt-4 font-semibold text-ink">{review.author}</p>
                    <p className="mt-1 text-sm text-muted">
                      {[review.job, review.area, review.date ? formatPostDate(review.date) : null].filter(Boolean).join(" · ") || "Google review"}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {googleProfile && (
                  <ButtonLink href={googleProfile} variant="secondary" external>
                    Read reviews on Google
                  </ButtonLink>
                )}
                {reviewUrl && (
                  <ButtonLink href={reviewUrl} variant="outline" external>
                    Leave a Google review
                  </ButtonLink>
                )}
              </div>
            </>
          ) : (
            <div className="border-l-4 border-forest bg-white p-5 sm:p-6">
              <p className="leading-relaxed text-ink-soft">
                We are collecting reviews from recent customers. You can see our Google Business Profile or leave a review
                there.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {googleProfile && (
                  <ButtonLink href={googleProfile} variant="secondary" external>
                    See our Google profile
                  </ButtonLink>
                )}
                {reviewUrl && (
                  <ButtonLink href={reviewUrl} variant="outline" external>
                    Leave a Google review
                  </ButtonLink>
                )}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
