# Bulk Job Applying — Landing Page

The marketing site for **[Bulk Job Applying](https://github.com/Danish-Devx3/Bulk-Job-Applying)** (`jobapply`), a command-line tool that scrapes hiring emails from LinkedIn Posts and sends personalized job applications — with your résumé attached — in batches.

A terminal-themed, single-page site with an animated faux-terminal hero, syntax-highlighted commands, and tasteful interaction polish. Built mostly with React Server Components and a handful of small client islands.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## ✨ Highlights

- 🖥️ **Animated terminal hero** — types and loops the `login → scrape → apply` pipeline with live progress bars. Pure HTML/CSS/JS, no images, no animation libraries.
- 🎨 **Shell-style syntax highlighting** — every command is colored like a real terminal (program, subcommand, flags, strings, paths, operators) via a tiny tokenizer.
- 📋 **Copy-to-clipboard** on every command, with a clear "Copied!" confirmation.
- 🧭 **Polished navigation** — sticky responsive header with a mobile menu, active-section scrollspy, and a reading-progress bar.
- 👀 **Scroll-reveal** sections (IntersectionObserver) that respect `prefers-reduced-motion` and degrade gracefully with JavaScript disabled.
- ⚠️ **Responsible-use section** — the tool's ethical/legal caveats are front and center, not buried.
- ♿ **Accessible & robust** — focus-visible rings, ARIA labels/live regions, high-contrast dark theme, and full server-side-rendered content (no-JS fallback).

## 🧱 Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router) + **[React 19](https://react.dev)**
- **[Tailwind CSS v4](https://tailwindcss.com)** (configured via CSS `@theme`, no `tailwind.config`)
- **TypeScript**, **Geist** + **Geist Mono** fonts (`next/font`)

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## 📁 Project structure

```
app/
├── layout.tsx              # Root layout — metadata, viewport, fonts, dark theme
├── page.tsx                # Composes the sections (Server Component)
├── globals.css            # Theme tokens, ANSI palette, reusable utilities
└── components/
    ├── SiteHeader.tsx      # Sticky header, mobile menu, scrollspy   (client)
    ├── Hero.tsx            # Headline, CTAs, install hint
    ├── TerminalAnimation.tsx  # Animated faux-terminal               (client)
    ├── TechMarquee.tsx     # Tech-stack badges
    ├── HowItWorks.tsx      # 3-step pipeline
    ├── Features.tsx        # Feature grid
    ├── Quickstart.tsx      # Copyable setup & run commands
    ├── ResponsibleUse.tsx  # Ethical/legal caveats
    ├── FinalCta.tsx        # Closing call to action
    ├── SiteFooter.tsx      # Footer
    ├── CommandText.tsx     # Shell syntax highlighter (pure)
    ├── CommandBlock.tsx    # Command line + copy button
    ├── CopyButton.tsx      # Clipboard button                        (client)
    ├── Reveal.tsx          # Scroll-reveal wrapper                   (client)
    ├── ScrollProgress.tsx  # Top reading-progress bar                (client)
    ├── SectionHeading.tsx  # Shared section heading
    ├── icons.tsx           # Inline SVG icons
    └── site.ts             # Shared constants (repo URL, nav links)
```

The page is a Server Component; only the components marked _(client)_ ship JavaScript.

## ☁️ Deploy

Deploys cleanly to any platform that supports Next.js (e.g. [Vercel](https://vercel.com/new)). It's a fully static page (`next build` prerenders `/`).

## 📄 License

MIT © 2026 Danish Ansari
