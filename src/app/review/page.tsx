import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { reviewTarget } from "@/config/links";

/** shreehanumanmart.com/review — easy link to share for Google reviews. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function ReviewPage() {
  redirect(reviewTarget());
}
