# Перевірки

- PASS — `git diff --check` для контрольного коміту `3342c58`.
- PASS — snapshot build та production build зі знімком GitHub Pages. `npm run verify:build` підтвердив 10 сторінок, SEO-файли, релізні дані, 38 статичних ресурсів і чинний англійський еталон.
- PASS — п’ять маршрутів preview і production повернули HTTP 200 та однакові SHA-256 HTML.
