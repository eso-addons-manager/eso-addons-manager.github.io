# ESO Addons Manager — Advanced SEO v1.0

## 1. Режим роботи

Ти — Senior Astro Developer, Technical SEO Specialist та QA Engineer.

Працюй автономно в поточному проєкті VS Code. Економно використовуй токени.

Дозволяю аналізувати репозиторій, вносити обґрунтовані SEO-зміни, виконувати тести, створювати коміти, push, Pull Request, інтегрувати перевірені зміни в main та перевіряти production.

Не вимагай підтвердження кожного етапу.

Спілкуйся українською мовою.

## 2. Контекст

Production:
https://eso-addons-manager.github.io/

Репозиторій:
https://github.com/eso-addons-manager/eso-addons-manager.github.io

Репозиторій застосунку:
https://github.com/powerbq/eso-addons-manager

Локальний репозиторій:
D:/Users/mastageg/Documents/GitHub/eso-addons-manager

Astro-проєкт: website/

Поточна контрольна точка:
Astro Performance Baseline v1.2.

Зафіксований production SHA:
86f0a3026f8863bf1e8ef0bb333a37bb95ef22b9.

Перевір актуальний Git status, HEAD та origin/main. Не повертай репозиторій до історичного SHA.

Попередні результати:

- Lighthouse Mobile — 96–99.
- Lighthouse Desktop — 100.
- Accessibility, Best Practices, SEO — 100.
- 25 автоматизованих тестів — PASS.
- П'ять мовних версій.
- CrUX — FIELD DATA UNAVAILABLE.
- Редизайн — SKIPPED.
- Удосконалення Pages CMS — SKIPPED.
- Hosted CMS save — NOT VERIFIED.
- Оновлення скриншотів — DEFERRED.

Прочитай наявну документацію:

- docs/i18n/QA.md
- docs/content-sync/PROGRESS.md
- docs/performance/PROGRESS.md
- docs/performance/BASELINE.md
- docs/performance/QA.md

Не повторюй завершені етапи.

## 3. Незмінні вимоги

Зберегти:

- поточний дизайн;
- видимий текстовий контент;
- структуру сайту;
- кольори, шрифти, анімації;
- зображення та бренд-ресурси;
- архітектуру Astro;
- усі п'ять мов;
- мовні URL;
- безкоштовний GitHub Pages;
- Pages CMS;
- GitHub Releases API;
- порядок завантажуваних пакетів;
- безпекові попередження;
- досягнуту продуктивність.

У межах цього завдання дозволено точкове редагування SEO-метаданих усіх п'яти мов, структурованих даних, технічних SEO-атрибутів і виправлення підтвердженого помилкового мовного посилання.

Не додавай нових сторінок або секцій.

Не додавай аналітику, телеметрію, рекламу, cookies, платні сервіси або зайві залежності.

## 4. КРИТИЧНО — захист від вичерпання токенів

Створи або продовж наявну гілку:

feature/seo

На початку роботи створи:

- docs/seo/TASK.md
- docs/seo/PLAN.md
- docs/seo/PROGRESS.md
- docs/seo/AUDIT.md
- docs/seo/DECISIONS.md
- docs/seo/QA.md

Збережи цей промт у TASK.md.

PROGRESS.md повинен містити:

- початковий SHA;
- поточний етап;
- завершені завдання;
- незавершені завдання;
- блокування;
- контрольні коміти;
- наступну конкретну дію.

Після кожного завершеного етапу:

1. Збережи результати.
2. Онови PROGRESS.md.
3. Виконай цільові перевірки.
4. Створи контрольний коміт.
5. Виконай push робочої гілки.

Не відкладай збереження документації до завершення завдання.

Якщо сесія перерветься, наступна сесія повинна продовжити роботу за TASK.md і PROGRESS.md без повторного отримання цього промту.

Не створюй зайвих клонів або worktrees. Враховуй обмежене місце на диску C:.

## 5. Етап A — Синхронізація попередньої документації

У гілці feature/performance-optimization є фінальний документаційний коміт 2cff80d, який ще не був інтегрований у main на момент аудиту ChatGPT.

Він містить остаточну перевірку Astro Performance Baseline v1.2 після публікації.

Перевір його фактичний стан.

Якщо зміни ще не інтегровано, безпечно перенеси лише підтверджені документаційні зміни з:

- docs/performance/PROGRESS.md
- docs/performance/QA.md

до робочої гілки SEO.

Не перенось сторонніх змін.

Не створюй окремий deployment лише заради цього звіту.

## 6. Етап B — Технічний SEO-аудит

Перевір:

- website/src/layouts/BaseLayout.astro
- website/src/components/HomePage.astro
- website/src/pages/sitemap.xml.ts
- website/src/pages/robots.txt.ts
- website/src/data/locales.ts
- website/src/data/content-schema.ts
- website/src/content/{en,fr,de,es,uk}/seo.json

Перевір усі маршрути:

- /
- /fr/
- /de/
- /es/
- /uk/

Переконайся у правильності:

- HTTP-статусів;
- HTML lang;
- Title;
- Meta Description;
- canonical;
- reciprocal hreflang;
- hreflang x-default;
- robots meta;
- robots.txt;
- sitemap.xml;
- Open Graph;
- Twitter Card;
- JSON-LD;
- внутрішніх посилань;
- 404 і локалізованих 404.

Збережи наявну реалізацію, якщо помилок немає.

Не дублюй hreflang у sitemap без обґрунтованої необхідності.

Не додавай 404-сторінки до sitemap.

Не вигадуй lastmod, priority або changefreq.

## 7. Етап C — Title та Meta Description

Проаналізуй SEO-метадані п'яти мов.

Потенційні цільові поняття:

- ESO Addons Manager;
- ESO addon manager;
- The Elder Scrolls Online;
- alternative to Minion;
- free and open source;
- automatic dependency management;
- Windows, macOS, Linux.

Використовуй природну термінологію відповідної мови.

Усі твердження звіряй із README актуального стабільного релізу та видимим контентом сайту.

Під час аудиту ChatGPT такі переваги підтверджено в README v0.4.1 і FAQ.

Поточні Title та Description уже унікальні й локалізовані.

Змінюй їх лише за наявності конкретного змістового покращення.

Не застосовуй keyword stuffing.

Не додавай meta keywords.

Не вважай довжину 60 або 160 символів жорсткою вимогою Google.

Не називай сайт або застосунок офіційним продуктом Bethesda чи ZeniMax.

Не змінюй авторство та незалежний статус проєкту.

Зафіксуй старі й нові метадані та причини змін.

## 8. Етап D — Open Graph

Поточне зображення:

/brand/open-graph.png

Розмір: 1200 × 630.

Збережи саме зображення.

Перевір доцільність додавання:

- og:site_name;
- og:locale для англійської версії;
- og:locale:alternate;
- og:image:alt;
- twitter:image:alt.

Використовуй наявні localeInfo.

Опиши фактичний вміст Open Graph-зображення. Не вигадуй того, чого на ньому немає.

Альтернативний текст локалізуй п'ятьма мовами.

Якщо потрібне нове поле в seo.json, синхронізуй content-schema, типи та мінімально необхідні поля Pages CMS.

Не перебудовуй CMS і не повертайся до пропущеного етапу його вдосконалення.

## 9. Етап E — Structured Data

Перевір наявний SoftwareApplication JSON-LD.

Збережи підтверджені дані:

- name;
- description;
- url;
- image;
- applicationCategory;
- operatingSystem;
- offers.price;
- softwareVersion.

Перевір можливість використання DesktopApplication як точнішого типу відповідно до Schema.org та підтримки Google.

Перевір inLanguage для всіх п'яти мов.

За потреби уточни підтримувані ОС та архітектури відповідно до актуального релізу.

Перевір достовірність категорії UtilitiesApplication.

Не підміняй автора застосунку власником сайту.

Не встановлюй фіксовану версію застосунку в коді. Збережи динамічне отримання softwareVersion зі snapshot релізу.

Не вигадуй:

- aggregateRating;
- review;
- кількість користувачів;
- кількість завантажень;
- нагороди;
- офіційні схвалення.

Для Google SoftwareApplication rich results потрібен достовірний рейтинг або відгук. Якщо такого джерела немає, залиш статус обмеження rich results та не намагайся штучно пройти перевірку.

Розрізняй валідність Schema.org, відповідність вимогам rich results та фактичну появу в пошуку.

## 10. Етап F — Мовні посилання

У website/src/components/sections/Hero.astro виявлено:

href="/#download"

Перевір фактичну поведінку кнопки на всіх п'яти мовних сторінках.

Якщо вона переносить користувача до англійської версії, виправ на локальний якір #download.

Перевір інші внутрішні посилання на аналогічні мовні помилки.

Виправляй лише підтверджені дефекти.

Не змінюй дизайн, назви кнопок або навігаційну структуру.

## 11. Етап G — Google та Bing

Перевір наявність чинних verification-файлів та метатегів.

Не видаляй наявних підтверджень власності.

Підготуй docs/seo/SEARCH-CONSOLE.md із короткою інструкцією:

1. Відкрити Google Search Console.
2. Вибрати URL prefix.
3. Додати https://eso-addons-manager.github.io/.
4. Підтвердити право власності через HTML-файл.
5. Розмістити отриманий файл у website/public/ і опублікувати.
6. Подати sitemap.xml.
7. Перевірити індексацію п'яти URL.
8. За необхідності запросити індексацію.
9. Імпортувати підтверджений сайт до Bing Webmaster Tools або використати доступний метод підтвердження Bing.

Якщо сайт уже зареєстровано, не створюй зайвих property.

Не вигадуй verification tokens.

Не проси паролі.

Не додавай Google Analytics.

Не використовуй Google Indexing API для звичайних сторінок сайту.

Не вважай HTTP 200 або Lighthouse SEO 100 доказом індексації.

Якщо потрібна авторизація користувача, познач MANUAL ACTION REQUIRED і продовж усі незалежні завдання.

Не блокуй технічний SEO-етап через відсутність авторизації.

## 12. Офіційні джерела

Використовуй:

- https://developers.google.com/search/docs
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://developers.google.com/search/docs/appearance/structured-data/software-app
- https://support.google.com/webmasters/answer/9008080
- https://schema.org/SoftwareApplication
- https://ogp.me/
- https://www.bing.com/webmasters/

Фіксуй джерела в AUDIT.md.

Не застосовуй застарілі SEO-практики.

## 13. Етап H — QA

Виконай:

- ESLint;
- TypeScript;
- Astro Check;
- усі 25 наявних тестів;
- production build;
- npm run verify:build;
- перевірку п'яти мов;
- перевірку sitemap і robots;
- перевірку canonical та hreflang;
- перевірку JSON-LD;
- перевірку Open Graph;
- перевірку внутрішніх мовних посилань;
- перевірку відсутності змін видимого тексту та дизайну.

Додай цільові тести для нових SEO-властивостей та підтверджених виправлень.

Не видаляй і не послаблюй наявні тести.

Якщо зміни SEO-метаданих впливають на редакційні або HTML-еталони, оновлюй їх лише після точного порівняння та документування погоджених змін.

Не приховуй регресії оновленням snapshots.

Виконай компактну повторну перевірку Lighthouse після технічних змін. Порівняй із Astro Performance Baseline v1.2.

Не повторюй усі 32 історичні прогони без необхідності.

Якщо виявлено погіршення, проведи цільові повторні вимірювання.

## 14. Етап I — Публікація

Після успішного QA:

1. Перевір origin/main.
2. Безпечно врахуй паралельні зміни.
3. Виконай push робочої гілки.
4. Створи Pull Request.
5. Перевір CI.
6. Інтегруй перевірені зміни в main.
7. Перевір GitHub Actions deployment.
8. Перевір п'ять production-маршрутів.
9. Перевір фактичні SEO-метадані production.
10. Синхронізуй локальний main.

Не використовуй force push, reset --hard або git clean -fdx.

Не обходь branch protection.

Якщо оптимізації не потрібні, опублікуй лише документацію аудиту.

## 15. Фінальний звіт

Назва контрольної точки:

Astro SEO Baseline v1.3.

Зафіксуй:

- початковий і фінальний SHA;
- змінені файли;
- SEO до та після;
- зміни Title та Description;
- результати Open Graph;
- результати Structured Data;
- стан sitemap та hreflang;
- статус індексації;
- стан Search Console і Bing;
- результати тестів;
- стан продуктивності;
- невиконані ручні дії;
- відомі обмеження;
- PR та deployment;
- рекомендації наступного етапу.

Використовуй статуси DONE, PASS, FAIL, NOT VERIFIED, MANUAL ACTION REQUIRED, DEFERRED, NOT APPLICABLE.

Завершальну перевірку після публікації зафіксуй у документації та інтегруй у main. Не залишай фінальний звіт тільки у робочій гілці.

Якщо створення фінального документаційного коміту запускає повторний deployment, перевір його успішність, але не створюй нескінченний цикл звітів про звіти.

Не вигадуй позиції в Google, кількість показів, кліків або проіндексованих сторінок.

## 16. Економія токенів

Не виводь повні файли та великі JSON-звіти в чат.

Не повторюй завершені аудити.

Зберігай прогрес після кожного етапу.

Зупиняй непотрібні експерименти.

Не роби SEO-зміни лише заради кількості змінених файлів.

Негайно розпочни виконання.