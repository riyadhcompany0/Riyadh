# Asset folder

This folder holds the real academy media. Visual components read paths from `src/config/assets.ts`; no component needs editing when a file is replaced.

## Folders

```text
public/assets/
  logo/          official logo and optional light logo
  hero/          hero photo and Open Graph cover
  about/         academy/lesson photographs
  courses/       one image per course
  videos/        video thumbnails and video files
  decorations/   optional brand illustrations
```

All current values in `src/config/assets.ts` are `null`, so the website shows its designed placeholders.

## Naming

Use lowercase, descriptive filenames:

```text
logo/academy-logo.png
logo/academy-logo-light.png
hero/hero-main.jpg
about/about-lesson.jpg
courses/programming.jpg
courses/english.jpg
courses/arabic.jpg
courses/ucmas.jpg
courses/math.jpg
courses/quran.jpg
courses/science.jpg
courses/studies.jpg
videos/tour-thumb.jpg
videos/tour.mp4
```

Supported image formats: SVG (logo), PNG, WebP, JPG.
Supported video sources: local MP4/WebM files or direct video URLs.

## Publishing an asset

1. Copy the file into the matching folder.
2. Open `src/config/assets.ts`.
3. Set the matching value, for example:

```ts
logo: '/assets/logo/academy-logo.png',
hero: '/assets/hero/hero-main.jpg',
courses: {
  programming: '/assets/courses/programming.jpg',
  // ...
}
```

4. Run `npm run dev` or `npm run build`.

The logo is used in the navbar and footer. `logoOnDark` is optional and only needed if the footer requires a light version of the logo; otherwise it falls back to `logo`.
