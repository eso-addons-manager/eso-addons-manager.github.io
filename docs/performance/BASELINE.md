# Початкові вимірювання

База коду — Astro Content Baseline v1.1, `cc59873`. Історична [Phase 10](../../MIGRATION_PLAN.md#phase-10--seo--performance) містить методику та медіани 18 прогонів. Для фінального Astro тоді виміряно Performance 99/100 і LCP 604/208 мс на Mobile/Desktop. Поточний аудит охоплює п’ять мов із новішим контентом і окремо вимірює GitHub Pages.

Локальний `astro preview` зібрано з підготовленим знімком релізу production `v0.4.1` через `GITHUB_SHA` та `ESO_RELEASE_SNAPSHOT_PATH`. SHA-256 HTML усіх п’яти маршрутів збігаються з GitHub Pages. Обидва сервери стискають HTML у GET із gzip. GitHub Pages повертає `Cache-Control: max-age=600`, preview — `no-cache`. Показники передачі даних відображають умови кожного сервера. [Знімок production](https://eso-addons-manager.github.io/_data/releases.json)

Звіти Lighthouse 13.6.0 і Chrome 158.0.8127.89 зберігаються під час вимірювання у `D:\eso-performance-v12\reports\`. Повторний запуск пропускає вже збережені валідні звіти.

## Польові дані

**FIELD DATA UNAVAILABLE.** CrUX Vis для production origin отримав HTTP 404 `chrome ux report data not found` від CrUX History API. PageSpeed Insights API повернув HTTP 429 через квоту. INP не визначено. TBT у таблиці — лабораторна метрика Lighthouse. [CrUX Vis](https://cruxvis.withgoogle.com/#/?view=cwvsummary&url=https%3A%2F%2Feso-addons-manager.github.io&identifier=origin&device=ALL&periodStart=0&periodEnd=-1&display=p75s)
