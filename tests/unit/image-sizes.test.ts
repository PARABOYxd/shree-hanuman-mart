import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { images } from "@/data/images";
import imageLoader from "@/lib/image-loader";

describe("pre-sized images", () => {
  it("has a 640 and 1080 copy of every registered photo (run scripts/image-sizes.mjs)", () => {
    for (const img of Object.values(images)) {
      expect(existsSync(path.join("public", img.src)), img.src).toBe(true);
      for (const w of [640, 1080]) {
        const url = imageLoader({ src: img.src, width: w });
        expect(existsSync(path.join("public", url)), url).toBe(true);
      }
    }
  });

  it("ships no unused photo files", () => {
    const used = new Set(Object.values(images).map((i) => i.src.replace(/^\/images\/|\.webp$/g, "")));
    for (const f of readdirSync("public/images").filter((f) => f.endsWith(".webp"))) {
      expect(used.has(f.replace(/\.webp$/, "")), `public/images/${f} is not in src/data/images.ts`).toBe(true);
    }
    for (const f of readdirSync("public/images/sized")) {
      expect(used.has(f.replace(/-(640|1080)\.webp$/, "")), `public/images/sized/${f} has no original`).toBe(true);
    }
  });

  it("picks the smallest copy that is wide enough, and the original above that", () => {
    expect(imageLoader({ src: "/images/a.webp", width: 384 })).toBe("/images/sized/a-640.webp");
    expect(imageLoader({ src: "/images/a.webp", width: 828 })).toBe("/images/sized/a-1080.webp");
    expect(imageLoader({ src: "/images/a.webp", width: 1920 })).toBe("/images/a.webp");
    expect(imageLoader({ src: "/logo.png", width: 640 })).toBe("/logo.png");
  });
});
