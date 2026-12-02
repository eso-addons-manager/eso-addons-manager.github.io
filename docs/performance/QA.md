# Перевірки

- PASS — `git diff --check` для контрольного коміту `3342c58`.
- PASS — snapshot build та production build зі знімком GitHub Pages. `npm run verify:build` підтвердив 10 сторінок, SEO-файли, релізні дані, 38 статичних ресурсів і чинний англійський еталон.
- PASS — п’ять маршрутів preview і production повернули HTTP 200 та однакові SHA-256 HTML.
- PASS — ESLint, TypeScript `tsc --noEmit` та Astro Check. Astro перевірив 52 файли з нулем помилок, попереджень і підказок.
- PASS — перемикач мов на всіх п’яти production-маршрутах працює з JavaScript, вимкненим у Chrome.
- PASS — `npm test`, 25 із 25. Зокрема перевірено порядок пакетів, тайм-аути GitHub, невалідні релізи, fallback і планові збірки.
- PASS — Chrome на 320, 390, 768, 1024 і 1440 px для кожної мови в обох середовищах. Перевірено відсутність горизонтального прокручування, меню та Escape, перехід до внутрішнього якоря, перемикання мови зі збереженням якоря, завантаження Hero і відсутність помилок JavaScript.
- PASS — усі п’ять мов мають правильні `lang`, canonical, набір hreflang із `x-default`, Open Graph, опис, JSON-LD, sitemap, robots.txt і 19 FAQ. Порядок посилань на пакети ідентичний. Дев’ять пакетів і `SHA256SUMS` повернули HTTP 200 після перенаправлень.
- Порівняння пікселів першого екрана на 390 і 1440 px дало дев’ять точних збігів із десяти. На `/fr/` при 1440 px відрізнилися 2 з 3 888 000 RGB-значень. Git підтвердив, що зміни обмежені `docs/performance/`, а SHA-256 HTML збігаються для всіх мов.
- PASS — GitHub Actions перевірив `9856e93` перед злиттям. Build і deploy для `86f0a30` завершилися успішно. Після деплою знімок релізу підтвердив повний `siteSha` і той самий відбиток даних `v0.4.1`. Усі п’ять production-маршрутів повернули HTTP 200, SHA-256 HTML збіглися з перевіреним preview. [CI](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46907802519) · [Деплой](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46908030016)
