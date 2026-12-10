import { getCollection, type CollectionEntry } from "astro:content";

export const NEWS_COLORS = ["b", "r", "g", "y"] as const;
export type NewsColor = (typeof NEWS_COLORS)[number];
export type NewsEntry = CollectionEntry<"news">;

export interface ColoredNewsEntry {
  entry: NewsEntry;
  color: NewsColor;
}

export async function getNewsEntries(): Promise<ColoredNewsEntry[]> {
  const entries = await getCollection("news");
  const sorted = entries.toSorted(
    (a, b) =>
      b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id),
  );
  return sorted.map((entry, index) => ({
    entry,
    color: NEWS_COLORS[index % NEWS_COLORS.length],
  }));
}

export function newsDescription(entry: NewsEntry): string {
  const raw =
    entry.data.summary?.trim() ||
    `${entry.data.title} — ${entry.data.category} news from the Hauser Group at the University of Copenhagen.`;
  if (raw.length >= 50 && raw.length <= 220) return raw;
  if (raw.length < 50) {
    const padded = `${raw} · Hauser Group news.`;
    return padded.length >= 50
      ? padded
      : `${raw} — Hauser Group, University of Copenhagen.`;
  }
  const clipped = raw.slice(0, 210);
  const lastSpace = clipped.lastIndexOf(" ");
  return (lastSpace > 140 ? clipped.slice(0, lastSpace) : clipped) + "…";
}
