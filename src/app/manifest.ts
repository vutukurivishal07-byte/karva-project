import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Karva — The Charcoal Fusion",
    short_name: "Karva",
    description:
      "Where the smoke hits different. Live-charcoal-fired kebabs & grills in Kondapur, Hyderabad.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0a08",
    theme_color: "#0d0a08",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}