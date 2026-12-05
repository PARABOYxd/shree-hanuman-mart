"use client";

/**
 * next/image loader for the photos in public/images. Smaller copies are
 * pre-built by scripts/image-sizes.mjs, so every request is a plain static file
 * served straight from the CDN — no on-demand optimisation delay.
 */
const SIZES = [640, 1080];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const m = /^\/images\/([^/]+)\.webp$/.exec(src);
  if (!m) return src;
  const size = SIZES.find((s) => s >= width);
  return size ? `/images/sized/${m[1]}-${size}.webp` : src;
}
