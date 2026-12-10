import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({
    pattern: ["**/*.md", "!_*.md", "!README.md"],
    base: "./src/content/news",
  }),
  schema: z.object({
    date: z.string(),
    displayDate: z.string(),
    category: z.enum([
      "Award",
      "Grant",
      "Fellowship",
      "Talk",
      "Poster",
      "Highlight",
    ]),
    title: z.string(),
    summary: z.string().optional(),
    source: z.string().optional(),
    externalUrl: z.string().url().optional(),
    externalLabel: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { news };
