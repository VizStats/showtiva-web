import type { Metadata } from "next";

import { getSections } from "@/lib/content";
import { SHORTS_SECTION_ID } from "@/lib/content-types";

import { loadBrowse } from "../_lib/browse-data";
import BrowseClient from "./BrowseClient";

// `params` is a Promise in this Next version and must be awaited.
type PageProps = { params: Promise<{ section: string }> };

/** Build a page for every category up front. One added later is built on its first visit. */
export async function generateStaticParams() {
  return (await getSections())
    .filter((section) => section.id !== SHORTS_SECTION_ID)
    .map((section) => ({ section: section.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section } = await params;
  const data = await loadBrowse(section).catch(() => null);
  if (!data) return { title: "Category not found" };

  return {
    title: data.section.title,
    description: `Browse every title in ${data.section.title}.`,
  };
}

/** The destination for a catalog row's "View All". */
export default async function BrowsePage({ params }: PageProps) {
  // loadBrowse calls notFound() itself for an unknown id.
  const data = await loadBrowse((await params).section);
  return <BrowseClient {...data} />;
}
