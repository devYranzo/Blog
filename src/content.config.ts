import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categoryKeys } from "./data/categories";
import { difficultyKeys } from "./data/difficulty";
import { osKeys } from "./data/os";

const blog = defineCollection({
  // The URL of a post is /writeups/<path without extension>/,
  // e.g. src/content/blog/hackthebox/lame.mdx -> /writeups/hackthebox/lame/
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),

      // CTF platform. Must be a key of src/data/categories.ts.
      platform: z.enum(categoryKeys),

      // Optional. Must be a key of src/data/difficulty.ts.
      difficulty: z.enum(difficultyKeys).optional(),

      // Optional. Operating system of the machine. Must be a key of src/data/os.ts.
      os: z.enum(osKeys).optional(),
    }),
});

export const collections = { blog };
