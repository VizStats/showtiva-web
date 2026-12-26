import { getAllMovies, getHeroSlides, getSections } from "@/lib/content";
import { getChrome } from "@/lib/site";

import WatchClient from "./WatchClient";

export default async function WatchPage() {
  const [heroSlides, sections, allMovies, chrome] = await Promise.all([
    getHeroSlides(),
    getSections(),
    getAllMovies(),
    getChrome(),
  ]);

  // Rendered without a wrapper element on purpose: the hover popover is
  // absolutely positioned using document coordinates, and it resolves against
  // `.watchContainer` inside WatchClient. Any extra element here would offset
  // the popover.
  return (
    <WatchClient
      heroSlides={heroSlides}
      sections={sections}
      allMovies={allMovies}
      brand={chrome.brand}
      footer={chrome.footer}
      labels={chrome.watch}
      popoverLabels={chrome.popover}
    />
  );
}
