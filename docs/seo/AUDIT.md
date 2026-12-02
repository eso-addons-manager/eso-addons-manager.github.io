# Технічний SEO-аудит

База — Astro Performance Baseline v1.2. Вихідні метрики й перевірки описано в [Performance](../performance/BASELINE.md), [QA](../performance/QA.md), [локалізації](../i18n/QA.md) та [актуалізації контенту](../content-sync/PROGRESS.md).

## Технічний стан до змін

- П’ять головних URL мають HTTP 200, правильний `lang`, self-canonical, взаємний hreflang, x-default на `/` і `index, follow`. Sitemap містить рівно п’ять головних URL, а robots.txt дозволяє сканування і вказує sitemap. Перевірено BaseLayout, HomePage, генератори sitemap і robots, localeInfo і схему контенту. [Google Search Central](https://developers.google.com/search/docs) · [Локалізовані версії](https://developers.google.com/search/docs/specialty/international/localized-versions)
- `/404.html` і чотири локалізовані 404 доступні напряму з HTTP 200, `noindex, follow`, без canonical і hreflang. Невідомий шлях під `/uk/` повертає HTTP 404 і кореневу англійську сторінку GitHub Pages.
- На всіх мовах наявні OG і Twitter Card, JSON-LD із версією `v0.4.1`. В англійській бракує явних `og:locale` та `inLanguage`. Кнопка Hero в чотирьох перекладах веде на англійський `/#download`. Інших внутрішніх якорів із таким переходом у вихідному HTML не виявлено.

## Title та Description

До і після для всіх п’яти мов значення ідентичні. У локалізованих Title є назва застосунку та повна назва гри, а Description описує керування аддонами, бібліотеками та підтримувані ОС. README підтверджує ці можливості та позиціонування як альтернативи Minion. Сторінки вже відповідають своєму опису, тому додавання згадки про Minion чи нових ключових слів не має обґрунтованої користі. [Вихідні значення](https://github.com/eso-addons-manager/eso-addons-manager.github.io/tree/86f0a3026f8863bf1e8ef0bb333a37bb95ef22b9/website/src/content) · [README v0.4.1](https://raw.githubusercontent.com/powerbq/eso-addons-manager/v0.4.1/README.md)

## Open Graph

Зображення 1200 × 630 містить золотий компас, назви гри й застосунку, слоган і перелік Windows, macOS, Linux. Додано `og:site_name`, явну `og:locale` для всіх мов, чотири `og:locale:alternate` на маршрут та локалізований alt для OG і Twitter. У спільній формі Pages CMS додано лише поле alt. [Open Graph](https://ogp.me/)

## Перевірка власності

Публічні verification-метатеги і файли не виявлено. Наявність property і статус індексації потребують доступу. [Інструкція](SEARCH-CONSOLE.md) · [Підтвердження Google](https://support.google.com/webmasters/answer/9008080) · [Bing](https://www.bing.com/webmasters/)
