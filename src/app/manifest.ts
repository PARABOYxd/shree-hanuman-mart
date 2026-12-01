import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Web app manifest: name and icons used when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Hanuman Mart",
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    background_color: "#f6f4ee",
    theme_color: "#17362a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
