# Перевірки локалізації

- PASS — початковий `HEAD`, чистий Git status і збіг з `origin/main`.
- PASS — вивчено умови GitHub Actions для PR і публікації в GitHub Pages.
- PASS — `npm ci` завершився після переміщення попереднього каталогу залежностей, у якому Windows блокувала файл Astro.
- PASS — 18 наявних тестів, lint, Astro Check, збірка еталона `801cba8` і статична збірка з інфраструктурою локалізації.
- PASS — хеші нормалізованого HTML для англійських `/` і `/404.html` збігаються з еталоном. За незмінного релізу збігається і повний блок завантажень.
- PASS — артефакт French має головну `/fr/` і `/fr/404/`, самоадресний canonical, взаємні hreflang, наявні ресурси та той самий порядок пакетів.
- PASS — ті самі перевірки артефакта для Deutsch `/de/` і `/de/404/`.
- PASS — ті самі перевірки артефакта для Español `/es/` і `/es/404/`.
- PASS — ті самі перевірки артефакта для Української `/uk/` і `/uk/404/`.
- PASS — Pages CMS локально. YAML розбирається, усі 69 ідентифікаторів форм і груп унікальні. Англійські форми, медіа та конструктори полів збігаються з еталоном після розбору. Перевірено типи, шляхи та серіалізацію JSON і Markdown з Unicode.
- PASS — TypeScript `tsc --noEmit`, Astro Check без зауважень, ESLint і всі 25 автоматизованих тестів. Збережено 18 початкових тестів релізів.
- PASS — збірка із вбудованим знімком і збірка з GitHub Releases API. Зафіксовано один запит до API під час живої збірки п’яти версій. Збірка без доступного релізу показала локалізовані повідомлення та посилання на GitHub усіма п’ятьма мовами. Усі 10 URL файлів `v0.4.0` відповіли HTTP 200. Перевірено записи в `SHA256SUMS` і хеш завантаженого пакета DEB.
- PASS — у збірці перевірено `lang`, canonical, взаємні `hreflang` з `x-default`, Open Graph, Twitter, JSON-LD, sitemap, robots.txt, секції та 38 спільних ресурсів.
- PASS — Chrome на 320, 390, 768, 1024, 1080, 1280 і 1440 px. На всіх мовах перевірено відсутність горизонтального прокручування, перекриття в шапці, роботу мобільного меню, FAQ, зображень, перезавантаження, клавіатури й відсутність помилок JavaScript або додаткових зовнішніх запитів. Перемикач працює з вимкненим JavaScript і зберігає секцію за якірним посиланням або після прокручування.
- PASS — англійський HTML, порядок секцій, адреси, попередження та метадані збігаються з еталоном. Вміст скриншотів нижче шапки збігається піксельно при 390 і 1440 px. Git підтвердив незмінність `website/src/content/en/` і `website/public/`.
- NOT APPLICABLE — окремий блок Changelog відсутній у вихідному сайті. Посилання в перекладах позначають оригінальну мову приміток GitHub.
- NOT VERIFIED — hosted save через Pages CMS. Потрібен сеанс входу в Pages CMS через GitHub. Для перевірки достатньо зберегти одну локалізовану форму в гілці для попереднього перегляду та відкрити її повторно.
- PASS — GitHub Actions перевірив PR №1 і створив preview-артефакт. [CI](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46513494389)
- PASS — GitHub Pages опублікував `58e8fa393ba20e632402158d0a2d41983710a542`. Production підтвердив цей `siteSha` і стабільний реліз `v0.4.0`. [Деплой](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46513684567)
- PASS — `/`, `/fr/`, `/de/`, `/es/` і `/uk/` повертають HTTP 200. Перевірено мову HTML, canonical, взаємні hreflang, sitemap, локалізовані 404, англійський еталон і порядок файлів релізу.
- PASS — Chrome на production повторив перевірки всіх п’яти мов на семи ширинах. Перевірено перезавантаження, навігацію, мобільне меню, клавіатуру, перемикання без JavaScript, збереження секції, скриншоти, FAQ та відсутність помилок і зайвих запитів. [Production](https://eso-addons-manager.github.io/)

## Файли

Створено у кожному каталозі `website/src/content/{fr,de,es,uk}/` по 18 файлів.

- JSON `downloads`, `faq`, `features`, `footer`, `getting-started`, `homepage`, `navigation`, `roadmap`, `screenshots`, `seo`, `support` і `ui`.
- Markdown у `getting-started/` — `back-up-addons.md`, `download-and-install.md`, `maintain-your-setup.md`, `review-and-synchronize.md`, `scan-existing-addons.md` і `verify-addons-folder.md`.

Інші нові файли.

- `website/src/components/HomePage.astro`, `NotFoundPage.astro` і `layout/LanguageSwitcher.astro`.
- `website/src/data/locales.ts`, `website/src/pages/[locale]/index.astro` і `website/src/pages/[locale]/404.astro`.
- `website/scripts/english-baseline.mjs` і `website/tests/i18n.test.mjs`.
- `docs/i18n/TASK.md`, `PLAN.md`, `PROGRESS.md`, `SOURCES.md`, `DECISIONS.md` і `QA.md`.

Змінено наявні файли.

- `.pages.yml`, `README.md`, `website/README.md`, `website/astro.config.mjs` і `website/scripts/verify-build.mjs`.
- `website/src/content.config.ts`, `website/src/components/layout/Header.astro`, `website/src/components/sections/Download.astro` і `website/src/layouts/BaseLayout.astro`.
- У `website/src/data/` — `content-policy.ts`, `content-schema.ts`, `navigation.ts`, `releases.ts` і `site-content.ts`.
- У `website/src/pages/` — `404.astro`, `index.astro` і `sitemap.xml.ts`.
