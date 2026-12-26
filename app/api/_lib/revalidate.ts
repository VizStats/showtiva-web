import { revalidatePath } from "next/cache";

/**
 * Rebuild every page on its next visit, after a write to a content store.
 *
 * The pages are cached (see `revalidate` in app/layout.tsx), and the brand,
 * footer and catalog reach nearly all of them, so a write clears the whole
 * site rather than guessing which pages it touched.
 */
export function revalidateSite(): void {
  revalidatePath("/", "layout");
}
