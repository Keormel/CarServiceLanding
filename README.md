# Aleks-Blitz Landing

Landing page modern și adaptiv pentru service-ul auto Aleks-Blitz din Drochia.

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- SEO metadata, Open Graph, JSON-LD, robots și sitemap

## Rulare

```bash
npm install
npm run dev
```

Pentru build production:

```bash
npm run build
npm run start
```

## Галерея / Galerie

1. Положите свои фото в `public/gallery/` (например `1.jpg`, `2.jpg`).
2. Впишите пути к ним в `lib/gallery.ts`: `"/gallery/1.jpg"`, `"/gallery/2.jpg"` и т.д.

Количество фото любое, сетка подстроится сама. По клику фото открывается на весь экран.

## Контакты / Contacte

Телефон, адрес и часы работы меняются в `lib/site.ts`.
