# Starchild Studio

A responsive Vite, React, and TypeScript website for Starchild Studio press-on nails.

## Development

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

```sh
npm run build
npm run preview
```

The production site is generated in `dist/` and can be deployed to any static host.

## GitHub Pages deployment

```sh
npm run deploy
```


## Content

- The supplied logo and studio nail photos are stored in `public/images/`.
- Gallery images, descriptions, and Instagram post links are defined in `src/App.tsx`. The gallery rolls automatically, pauses on hover or keyboard focus, and has a pause button. Reduced-motion preferences disable autoplay and allow horizontal scrolling.
- Orders and custom requests are handled through Instagram DMs. This static site has no Shopify dependency, email signup, customer data collection, or checkout.
- Styling is in `src/styles.css`. Google Fonts are loaded with system font fallbacks.
