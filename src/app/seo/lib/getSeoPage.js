// lib/getSeoPage.js
import { seoPages } from "../data/seoPages";

export function getSeoPage(slug) {
  return seoPages.find((page) => page.slug === slug);
}
