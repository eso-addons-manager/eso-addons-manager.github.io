# Перевірки

- PASS — `git diff --check` для контрольного коміту `3342c58`.
- PASS — snapshot build та production build зі знімком GitHub Pages. `npm run verify:build` підтвердив 10 сторінок, SEO-файли, релізні дані, 38 статичних ресурсів і чинний англійський еталон.
- PASS — п’ять маршрутів preview і production повернули HTTP 200 та однакові SHA-256 HTML.
- PASS — ESLint, TypeScript `tsc --noEmit` та Astro Check. Astro перевірив 52 файли з нулем помилок, попереджень і підказок.
- PASS — перемикач мов на всіх п’яти production-маршрутах працює з JavaScript, вимкненим у Chrome.
