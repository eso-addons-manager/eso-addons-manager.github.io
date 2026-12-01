# Джерела

Стабільний реліз `v0.4.1` опубліковано 01.12.2026. GitHub Releases API підтвердив `draft: false`, `prerelease: false`, дев’ять пакетів і `SHA256SUMS`. Тег і HEAD застосунку на початку аудиту відповідають коміту `ff742dbb25304e739d139313148e7c0e678c4fe1`. [Реліз v0.4.1](https://github.com/powerbq/eso-addons-manager/releases/tag/v0.4.1)

Для всіх п’яти README Git blob SHA збігаються з деревом від `5be3d7208f5da5f44531e5c4b056c3b6c2d92f49`. Для технічних тверджень використано код і назви меню безпосередньо з тегу релізу. [README і вихідний код v0.4.1](https://github.com/powerbq/eso-addons-manager/tree/v0.4.1) · [Рядки інтерфейсу](https://github.com/powerbq/eso-addons-manager/tree/v0.4.1/i18n)

| Тема | Доказ |
| --- | --- |
| Застарілі аддони | `include_outdated` за замовчуванням `false`. Пункт у групі Experimental повторно завантажує каталог з додаткового джерела. [Config](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/core/src/config.rs#L109) · [Меню](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/src/main.rs#L2067) |
| TTC | Синхронізація менеджера завантажує таблиці для вибраного регіону, якщо увімкнено параметр і TTC входить до набору встановлених аддонів. [План синхронізації](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/core/src/sync/plan.rs#L92) · [Меню TTC](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/src/main.rs#L1945) |
| Винятки й патчі | Правила для встановлених TTC і HarvestMap-Data, вбудовані патчі, регулярні вирази та обробка увімкнених власних патчів у заданому порядку. Інтерфейс вбудованих патчів дозволяє копіювання без редагування. [Винятки](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/core/src/exclusions.rs#L44) · [Патчі](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/core/src/patches.rs#L28) · [Вкладка](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/src/screen/patches.rs#L94) |
| Дані | Застосунок використовує стандартні каталоги поточного користувача, коли ОС їх надає. `app.ini` і каталоги відкриваються через меню. [Шляхи](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/src/paths.rs#L16) · [Меню](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/src/main.rs#L1995) |
| Каталог | Пошук за назвою, автором і текою. Доступні опис, журнал змін аддона, галерея та перехід на сторінку ESOUI. [Пошук](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/core/src/catalogue.rs#L385) · [Інтерфейс каталогу](https://github.com/powerbq/eso-addons-manager/blob/v0.4.1/src/screen/catalogue.rs#L515) |
