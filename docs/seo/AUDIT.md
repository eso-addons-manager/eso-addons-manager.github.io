# Технічний SEO-аудит

База — Astro Performance Baseline v1.2. Вихідні метрики й перевірки описано в [Performance](../performance/BASELINE.md), [QA](../performance/QA.md), [локалізації](../i18n/QA.md) та [актуалізації контенту](../content-sync/PROGRESS.md).

## Технічний стан до змін

- П’ять головних URL мають HTTP 200, правильний `lang`, self-canonical, взаємний hreflang, x-default на `/` і `index, follow`. Sitemap містить рівно п’ять головних URL, а robots.txt дозволяє сканування і вказує sitemap. Перевірено BaseLayout, HomePage, генератори sitemap і robots, localeInfo і схему контенту. [Google Search Central](https://developers.google.com/search/docs) · [Локалізовані версії](https://developers.google.com/search/docs/specialty/international/localized-versions)
- `/404.html` і чотири локалізовані 404 доступні напряму з HTTP 200, `noindex, follow`, без canonical і hreflang. Невідомий шлях під `/uk/` повертає HTTP 404 і кореневу англійську сторінку GitHub Pages.
- На всіх мовах наявні OG і Twitter Card, JSON-LD із версією `v0.4.1`. В англійській бракує явних `og:locale` та `inLanguage`. Кнопка Hero в чотирьох перекладах веде на англійський `/#download`. Інших внутрішніх якорів із таким переходом у вихідному HTML не виявлено.
