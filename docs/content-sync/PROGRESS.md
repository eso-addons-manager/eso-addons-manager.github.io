# Astro Content Baseline v1.1

- Початковий SHA сайту `108bcd01831e8e69f6c3fc60b660f6aff0ac6136`. Початкові `HEAD` і `origin/main` збігалися. Робоча гілка `feature/content-sync`.
- Підтверджено опублікований стабільний `v0.4.1` і зафіксовано джерела. П’ять README мають ті самі Git-об’єкти, що й у попередньому аудиті.
- Підготовка, англійські правки та синхронізація перекладів — DONE. Новий FAQ та п’ять текстових полів додано в кожній із п’яти мов. Початкові 25 тестів пройшли, перевірено точний обсяг змін HTML та локальну схему Pages CMS.
- Фінальні локальні перевірки — PASS. `npm ci`, lint, TypeScript, Astro Check, 25 тестів, статична та жива збірки, перевірка артефакта і Chrome production preview усіх мов.
- Публікація та документація — DONE. Функціональний деплой `a337d075d792d7bdea3d46c673b92910a15c81de` підтверджено на всіх п’яти production-маршрутах. У кожній мові 19 запитань FAQ. На production перевірено адаптивність, SEO, порядок пакетів і наявність `v0.4.1`. [PR №3](https://github.com/eso-addons-manager/eso-addons-manager.github.io/pull/3) · [CI](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46561641900) · [Деплой](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46561749728)
- Редакційний SHA `a770aef1523fa691580f8fc3d89f52fec2d7cff2`. Цей звіт фіксує перевірений функціональний деплой. Поточний опублікований коміт доступний у полі `siteSha`. [Знімок production](https://eso-addons-manager.github.io/_data/releases.json)
- Hosted Pages CMS save — NOT VERIFIED. Точна відповідність знімків застосунку v0.4.1 — NOT VERIFIED. Оновлення знімків — DEFERRED. [Результати та рекомендації](./QA.md)
