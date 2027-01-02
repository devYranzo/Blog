# DevYranzo's Blog

CTF writeups and cybersecurity notes, built with [Astro](https://astro.build). English only.

## Adding a writeup

1. Copy `templates/writeup-template.mdx` to `src/content/blog/<platform>/<machine>.mdx`.
2. Fill in the frontmatter. `platform` must be a key of `src/data/categories.ts`; `difficulty` and `os` are optional: `difficulty` must be a key of `src/data/difficulty.ts` (easy, medium, hard, insane) and `os` a key of `src/data/os.ts` (linux, windows).
3. The post is published at `/writeups/<platform>/<machine>/`.

Platform, OS and difficulty are shown as badges on the cards and in the writeup header. `heroImage` is optional; cards without one render as text-only.

## Design

Colors and fonts mirror the portfolio (enekoyranzo.dev). The tokens live at the top of `src/styles/global.css`. Dark theme only; the single animation is a CSS fade in, disabled with "reduce motion".

## Pagination and legal page

The home page shows `PAGE_SIZE` writeups per page (6, in `src/components/BlogHome.astro`). The legal notice is `src/pages/legal.astro`.

## Code blocks

Every code block gets a copy button. Syntax colors are CSS variables (`--astro-code-*`) at the bottom of `src/styles/global.css`; edit them there to recolor code.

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
