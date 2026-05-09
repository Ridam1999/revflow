import type { RestaurantConfig } from "./types";

const DEMO: RestaurantConfig = {
  slug: "demo",
  name: "Demo Cafe",
  googleReviewUrl: "https://www.google.com/maps",
};

export function getRestaurantBySlug(slug: string): RestaurantConfig {
  if (slug === DEMO.slug) return DEMO;

  return {
    slug,
    name: slug
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (m) => m.toUpperCase()),
    googleReviewUrl: "https://www.google.com/maps",
  };
}

