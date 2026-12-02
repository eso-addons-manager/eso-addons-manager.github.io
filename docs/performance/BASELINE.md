# Початкові вимірювання

База коду — Astro Content Baseline v1.1, `cc59873`. Історична [Phase 10](../../MIGRATION_PLAN.md#phase-10--seo--performance) містить методику та медіани 18 прогонів. Для фінального Astro тоді виміряно Performance 99/100 і LCP 604/208 мс на Mobile/Desktop. Поточний аудит охоплює п’ять мов із новішим контентом і окремо вимірює GitHub Pages.

Локальний `astro preview` зібрано з підготовленим знімком релізу production `v0.4.1` через `GITHUB_SHA` та `ESO_RELEASE_SNAPSHOT_PATH`. SHA-256 HTML усіх п’яти маршрутів збігаються з GitHub Pages. GitHub Pages стискає HTML, локальний preview видає його без стиснення. Показники передачі даних відображають умови кожного сервера. [Знімок production](https://eso-addons-manager.github.io/_data/releases.json)

Звіти Lighthouse 13.6.0 і Chrome 158.0.8127.89 зберігаються під час вимірювання у `D:\eso-performance-v12\reports\`. Повторний запуск пропускає вже збережені валідні звіти.
