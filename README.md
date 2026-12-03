# Little Scientists Academy

Bilingual (Arabic-first / English) single-page website for **أكاديمية العلماء الصغار**.
The site presents the academy’s private one-to-one online lessons, exactly eight courses, video placeholders, and WhatsApp-first trial booking.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 3.4
- Framer Motion 14
- lucide-react icons
- Frontend-only static site: no backend, database, authentication, forms, email, or phone contact

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Local URL:

```text
http://127.0.0.1:5173/
```

Other commands:

```bash
npm run build     # type-check + production build into dist/
npm run preview   # preview the production build
npm run lint      # lint src/
```

## Project structure

```text
src/
  components/     Navbar, Footer, Logo, buttons, course/video cards, dialog
  sections/       Home, About, Courses, Learning Method, Videos, Contact
  config/         siteConfig.ts (WhatsApp/Facebook/canonical), assets.ts
  context/        LanguageProvider, language context, useLanguage hook
  data/           translations.ts, courses.ts, videos.ts
  hooks/          active section and scroll state
  lib/            motion.ts (shared animation variants and transitions)
  App.tsx
  index.css
public/
  assets/         logo, hero, about, courses, videos, decorations
  favicon.svg
  robots.txt
  sitemap.xml
```

## Editing content

### All visible text

All Arabic and English UI copy, headings, labels, accessibility text, SEO titles/descriptions, and WhatsApp message templates live in:

```text
src/data/translations.ts
```

Edit the `ar` and `en` objects together so both languages stay complete.

### Courses

The eight course IDs, icons, and color accents are in:

```text
src/data/courses.ts
```

Course names and descriptions are in `translations.ts` under `courses.items`. Do not add duplicate courses; the current list is intentional.

### Videos

Video entries are in:

```text
src/data/videos.ts
```

Video titles/descriptions are in `translations.ts` under `videos.items`. Thumbnail and source paths are in `assets.ts`.

## WhatsApp configuration

The WhatsApp number is defined **once** in:

```text
src/config/siteConfig.ts
```

```ts
whatsappNumber: '201044905551'
```

Every CTA uses `getWhatsAppUrl()` and `encodeURIComponent()`. Course CTAs inject the current-language course name through `getCourseMessage()`. All WhatsApp links open with `target="_blank"` and `rel="noopener noreferrer"`.

Message templates are in `translations.ts` under `whatsapp`.

The Facebook link is also centralized in `siteConfig.ts`.

## Replacing the logo

1. Add the official logo under `public/assets/logo/`, for example:
   - `public/assets/logo/academy-logo.png`
   - `public/assets/logo/academy-logo-light.png` (optional light version for the dark footer)
2. Open `src/config/assets.ts` and set:

```ts
logo: '/assets/logo/academy-logo.png',
logoOnDark: '/assets/logo/academy-logo-light.png', // optional
```

3. Keep `logoOnDark` as `null` to fall back to `logo` in the footer.

The logo is used in the navbar and footer, keeps its proportions via `object-contain`, and falls back to the designed “LSA” placeholder if no path is set or the image fails.

## Adding images

All image paths are centralized in `src/config/assets.ts`. Leave a value as `null` to keep the designed placeholder.

Recommended files:

| Asset | File | Config key |
| --- | --- | --- |
| Logo | `public/assets/logo/academy-logo.png` | `logo` |
| Light logo | `public/assets/logo/academy-logo-light.png` | `logoOnDark` |
| Hero photo | `public/assets/hero/hero-main.jpg` | `hero` |
| About photo | `public/assets/about/about-lesson.jpg` | `about` |
| Course image | `public/assets/courses/programming.jpg` | `courses.programming` |
| Video thumbnail | `public/assets/videos/tour-thumb.jpg` | `videoThumbnails.tour` |
| Video file | `public/assets/videos/tour.mp4` | `videoSources.tour` |

Example:

```ts
courses: {
  programming: '/assets/courses/programming.jpg',
  english: null,
  // ...
}
```

Use descriptive filenames, optimized JPG/WebP/PNG images, and meaningful alt text in `translations.ts`. Do not use unrelated stock photography.

## Adding videos

1. Put a local `.mp4`/`.webm` file in `public/assets/videos/`, or use a direct video URL.
2. Set the source and optional thumbnail in `src/config/assets.ts`:

```ts
videoThumbnails: {
  tour: '/assets/videos/tour-thumb.jpg',
  session: null,
  private: null,
},
videoSources: {
  tour: '/assets/videos/tour.mp4',
  session: null,
  private: null,
},
```

When a source exists, the video card becomes playable and opens an accessible dialog with a native video player. With no source, the card shows the branded “video coming soon” placeholder.

To add a new video entry, extend `VideoId` and the `videos` array in `src/data/videos.ts`, add copy in `translations.ts`, and add matching keys in `assets.ts`.

## Motion and animation

The site uses **Framer Motion 14** (`framer-motion`) for entrance sequences, scroll reveals, hover/tap feedback, the mobile menu, and the video dialog.

### Shared animation language

All reusable variants, easing, spring presets, and viewport settings live in:

```text
src/lib/motion.ts
```

- `heroContainer` / `heroItem` / `heroVisual` — sequenced hero entrance.
- `revealContainer` / `revealItem` — section headings, feature rows, method steps.
- `cardItem` / `videoItem` — staggered course and video cards.
- `EASE_OUT`, `pressSpring`, `softSpring` — consistent easing and spring feel.
- `viewportOnce` / `viewportCards` — `once: true` so reveals do not replay on every scroll.
- `attentionRing` — the single, gentle ring on the floating WhatsApp button.

Root-level motion behavior is configured in `src/App.tsx` with:

```tsx
<MotionConfig reducedMotion="user">
```

`src/components/ScrollProgress.tsx` renders the thin top progress bar. It is hidden entirely when reduced motion is requested.

Adjust animation feel in one place:

| What | Where |
| --- | --- |
| Durations, stagger, easing, spring stiffness | `src/lib/motion.ts` |
| When sections trigger | `viewportOnce` / `viewportCards` in `src/lib/motion.ts` |
| Hero sequence timing | `heroContainer` and `heroItem` |
| Floating button ring delay | `attentionRing` |
| Navbar/scroll transitions | `src/components/Navbar.tsx`, `ScrollProgress.tsx` |

### Accessibility and performance rules

- `prefers-reduced-motion` is respected globally through `MotionConfig reducedMotion="user"`, plus component-level `useReducedMotion()` checks.
- With reduced motion, content renders immediately, hover lifts are disabled, the scroll bar and attention ring are removed, and the mobile menu uses a minimal fade.
- Only `transform` and `opacity` are animated. Shadows, borders, and colors remain CSS transitions to avoid layout work.
- Sections use `whileInView` with `once: true`; content is never hidden behind a delay.
- Animations are transform-based and do not change element size, so they do not cause layout shifts.
- Keyboard navigation, focus styles, and screen-reader labels are unchanged.

### Skill reference

The implementation follows the Framer Motion skill saved at:

```text
.agents/skills/framer-motion/SKILL.md
```

Source: [Mindrally/skills — framer-motion](https://github.com/Mindrally/skills/blob/main/framer-motion/SKILL.md).

That skill recommends `motion/react` (the newer package name). This project intentionally imports from `framer-motion` to match the requested package and its installed dependency.

## SEO and deployment

- `index.html` contains the default Arabic SEO/Open Graph/Twitter metadata.
- Language switching updates the document title, description, `og:locale`, `og:image`, `<html lang>`, and `<html dir>`.
- Set `siteConfig.siteUrl` (without a trailing slash) before publishing to enable the canonical URL and absolute asset URLs.
- Replace `YOUR-DOMAIN.com` in `public/robots.txt` and `public/sitemap.xml`.
- Deploy the generated `dist/` folder to any static host.

## Placeholders included

- Logo: designed “LSA” monogram placeholder, ready for the official logo.
- Hero and About visuals: branded illustrated placeholders, ready for real photographs.
- Course cards: icon/color placeholders, ready for course images.
- Video cards: branded “coming soon” placeholders, ready for thumbnails and video files.
- Open Graph image: `public/assets/hero/og-cover.svg`.
- Canonical URL and production domain: empty/placeholder by design.

No prices, testimonials, team profiles, statistics, awards, forms, emails, or extra courses are included.

Deployed with Vercel.
