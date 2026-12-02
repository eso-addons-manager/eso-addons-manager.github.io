# Початкові вимірювання

База коду — Astro Content Baseline v1.1, `cc59873`. Історична [Phase 10](../../MIGRATION_PLAN.md#phase-10--seo--performance) містить методику та медіани 18 прогонів. Для фінального Astro тоді виміряно Performance 99/100 і LCP 604/208 мс на Mobile/Desktop. Поточний аудит охоплює п’ять мов із новішим контентом і окремо вимірює GitHub Pages.

Локальний `astro preview` зібрано з підготовленим знімком релізу production `v0.4.1` через `GITHUB_SHA` та `ESO_RELEASE_SNAPSHOT_PATH`. SHA-256 HTML усіх п’яти маршрутів збігаються з GitHub Pages. Обидва сервери стискають HTML у GET із gzip. GitHub Pages повертає `Cache-Control: max-age=600`, preview — `no-cache`. Показники передачі даних відображають умови кожного сервера. [Знімок production](https://eso-addons-manager.github.io/_data/releases.json)

Звіти Lighthouse 13.6.0 і Chrome 158.0.8127.89 зберігаються під час вимірювання у `D:\eso-performance-v12\reports\`. Повторний запуск пропускає вже збережені валідні звіти.

## Початкові прогони

По одному прогону на комбінацію. Chrome Headless, холодний браузерний кеш, послідовні прогони, стандартні симульовані профілі Lighthouse. Mobile — 412 × 823, DPR 1,75, RTT 150 мс, 1638,4 Кбіт/с, ×4 CPU. Desktop — 1350 × 940, DPR 1, RTT 40 мс, 10 240 Кбіт/с, ×1 CPU. Час округлено до мілісекунд. Передані байти й запити взято з `total-byte-weight` та `network-requests`.

| Середовище | Профіль | Маршрут | Performance | Accessibility | Best Practices | SEO | LCP, мс | FCP, мс | CLS | TBT, мс | SI, мс | Передано, Б | Запити |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| preview | Desktop | `/de/` | 100 | 100 | 100 | 100 | 544 | 298 | 0 | 0 | 300 | 320463 | 12 |
| preview | Desktop | `/` | 99 | 100 | 100 | 100 | 964 | 553 | 0 | 0 | 553 | 319410 | 12 |
| preview | Desktop | `/es/` | 100 | 100 | 100 | 100 | 317 | 317 | 0 | 0 | 340 | 320188 | 12 |
| preview | Desktop | `/fr/` | 98 | 100 | 100 | 100 | 1073 | 603 | 0 | 0 | 603 | 320614 | 12 |
| preview | Desktop | `/uk/` | 100 | 100 | 100 | 100 | 284 | 284 | 0 | 0 | 324 | 322219 | 12 |
| preview | Mobile | `/de/` | 95 | 100 | 100 | 100 | 1639 | 862 | 0 | 256 | 917 | 89925 | 5 |
| preview | Mobile | `/` | 97 | 100 | 100 | 100 | 1726 | 909 | 0 | 173 | 909 | 88872 | 5 |
| preview | Mobile | `/es/` | 95 | 100 | 100 | 100 | 818 | 818 | 0 | 263 | 1001 | 89650 | 5 |
| preview | Mobile | `/fr/` | 100 | 100 | 100 | 100 | 1743 | 1118 | 0 | 51 | 1118 | 90076 | 5 |
| preview | Mobile | `/uk/` | 97 | 100 | 100 | 100 | 798 | 798 | 0 | 197 | 885 | 91681 | 5 |
| production | Desktop | `/de/` | 100 | 100 | 100 | 100 | 348 | 348 | 0 | 0 | 367 | 321679 | 13 |
| production | Desktop | `/` | 100 | 100 | 100 | 100 | 488 | 488 | 0 | 0 | 488 | 320744 | 13 |
| production | Desktop | `/es/` | 100 | 100 | 100 | 100 | 337 | 337 | 0 | 0 | 337 | 321482 | 13 |
| production | Desktop | `/fr/` | 100 | 100 | 100 | 100 | 351 | 351 | 0 | 0 | 351 | 321816 | 13 |
| production | Desktop | `/uk/` | 100 | 100 | 100 | 100 | 345 | 345 | 0 | 0 | 345 | 323578 | 13 |
| production | Mobile | `/de/` | 98 | 100 | 100 | 100 | 964 | 964 | 0 | 169 | 964 | 89559 | 5 |
| production | Mobile | `/` | 79 | 100 | 100 | 100 | 1134 | 1134 | 0 | 944 | 2053 | 88614 | 5 |
| production | Mobile | `/es/` | 95 | 100 | 100 | 100 | 968 | 968 | 0 | 253 | 1022 | 89285 | 5 |
| production | Mobile | `/fr/` | 91 | 100 | 100 | 100 | 1325 | 965 | 0 | 372 | 1185 | 89798 | 5 |
| production | Mobile | `/uk/` | 96 | 100 | 100 | 100 | 966 | 966 | 0 | 232 | 978 | 91234 | 5 |

## Повторні Mobile-прогони

По два додаткові прогони для початкового Performance < 90 або TBT > 200 мс. У таблиці медіани трьох прогонів для кожної метрики. Англійський production показав Performance 79, 100, 99 і TBT 944, 0, 148 мс. Підсумковий результат для маршруту — 99 і 148 мс.

| Середовище | Маршрут | Performance | Accessibility | Best Practices | SEO | LCP, мс | FCP, мс | CLS | TBT, мс | SI, мс | Передано, Б | Запити |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| preview | `/de/` | 96 | 100 | 100 | 100 | 990 | 862 | 0 | 247 | 990 | 89925 | 5 |
| preview | `/es/` | 100 | 100 | 100 | 100 | 990 | 990 | 0 | 84 | 1001 | 89650 | 5 |
| production | `/` | 99 | 100 | 100 | 100 | 1134 | 1134 | 0 | 148 | 1162 | 88614 | 5 |
| production | `/es/` | 98 | 100 | 100 | 100 | 925 | 925 | 0 | 176 | 925 | 89285 | 5 |
| production | `/fr/` | 97 | 100 | 100 | 100 | 967 | 965 | 0 | 185 | 967 | 89798 | 5 |
| production | `/uk/` | 96 | 100 | 100 | 100 | 966 | 966 | 0 | 232 | 978 | 91242 | 5 |

## Польові дані

**FIELD DATA UNAVAILABLE.** CrUX Vis для production origin отримав HTTP 404 `chrome ux report data not found` від CrUX History API. PageSpeed Insights API повернув HTTP 429 через квоту. INP не визначено. TBT у таблиці — лабораторна метрика Lighthouse. [CrUX Vis](https://cruxvis.withgoogle.com/#/?view=cwvsummary&url=https%3A%2F%2Feso-addons-manager.github.io&identifier=origin&device=ALL&periodStart=0&periodEnd=-1&display=p75s)
