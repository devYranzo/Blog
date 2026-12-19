# DevYranzo's Blog

CTF writeups and cybersecurity notes, built with [Astro](https://astro.build). English only.

## Adding a writeup

1. Copy `templates/writeup-template.mdx` to `src/content/blog/<platform>/<machine>.mdx`.
2. Fill in the frontmatter. `platform` must be a key of `src/data/categories.ts`.
3. The post is published at `/writeups/<platform>/<machine>/`.

`heroImage` is optional; cards without one render as text-only.

## Adding a platform (category)

Add an entry to `src/data/categories.ts` (label, icon, color). The category filter on the home page is built from the platforms that have at least one post.

## Commands

| Command        | Action                                      |
| :------------- | :------------------------------------------ |
| `pnpm install` | Install dependencies                        |
| `pnpm dev`     | Start the dev server at `localhost:4321`    |
| `pnpm build`   | Build the production site to `./dist/`      |
| `pnpm preview` | Preview the build locally                   |

## Credit

Based on the Astro blog starter, which is based on [Bear Blog](https://github.com/HermanMartinus/bearblog/).
