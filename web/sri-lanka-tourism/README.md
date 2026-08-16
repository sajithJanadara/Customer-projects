# Serendipity Sri Lanka — Angular Tourism Frontend

A production-oriented frontend starter for a premium Sri Lanka tourism brand. It is intentionally backend-free: content lives in typed TypeScript mock data and all forms are mock submissions.

## Stack
- Angular 18+ standalone components and lazy routes
- Angular Signals for local UI/filter state
- Tailwind CSS 3.4 with custom Sri Lankan-inspired palette
- `NgOptimizedImage` for content images
- Intersection Observer reveal directive
- Semantic HTML, responsive layouts, keyboard-friendly controls
- Route-level document titles + meta description updates can be extended through `SeoService`

## Run
```bash
npm install
npm start
```
Then open `http://localhost:4200`.

Production build:
```bash
npm run build
```

## Structure
```text
src/app/
  core/                 # cross-cutting services; backend integration stubs
  shared/
    components/        # navbar, footer, cards, gallery, primitives
    directives/        # viewport reveal
    pipes/              # reserved
  features/
    home/
    destinations/      # list + :slug detail
    tours/             # list + :slug detail
    blog/              # list + :slug detail
    about/
    contact/
  data/                 # typed mock content
  models/               # domain interfaces
```

## Backend integration plan
1. Replace `data/*.ts` with API services returning the same interfaces.
2. Keep page components consuming signals/computed selectors rather than HTTP details.
3. Add auth/interceptors only when required for the admin/booking surface.
4. Connect the contact/enquiry forms to a server-side API with validation, spam protection and rate limiting.
5. Replace map placeholders with Google Maps or Mapbox after selecting the provider.
6. Move image URLs to a CDN/image transformation service; retain `NgOptimizedImage` and add a custom loader if appropriate.

## Performance notes
- Routes are lazy-loaded.
- Hero imagery uses `priority`; below-fold imagery is handled through `NgOptimizedImage`.
- Cards are reusable and data-driven.
- No heavy UI framework or carousel dependency is included.
- The reveal effect uses native `IntersectionObserver` rather than a scroll-event animation loop.

## Design system
Brand tokens are defined in `tailwind.config.js`: ocean/teal, terracotta/sunset, sand/cream, display + sans fonts, and soft/lift shadows. The UI deliberately avoids Tailwind's default blue/indigo/purple brand treatment.
