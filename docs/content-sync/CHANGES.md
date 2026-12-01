# Погоджені зміни

У кожній мові додано одне запитання FAQ і оновлено п’ять текстових полів. Картки Features лишилися в попередній кількості та порядку. Нове запитання додано в кінець FAQ, щоб зберегти порядок чинних запитань.

## English

### TTC у Features

**Було**

> Update TTC price tables during Sync when TTC is installed. Select Europe or America in TTC prices.

**Стало**

> With TTC installed and Update prices enabled, Sync updates its price tables without the separate TTC client. Choose Europe or America in TTC prices.

### TTC у FAQ

**Було**

> With TTC installed, Sync can refresh its price tables. Set the toggle and choose Europe or America in ☰ menu → TTC prices.

**Стало**

> With TTC installed, Sync can refresh its price tables without the separate TTC client. In ☰ menu → TTC prices, turn on Update prices and choose Europe or America.

### Винятки та патчі у FAQ

**Було**

> Exclusions protect matching files from deletion. Patches reapply find-and-replace rules during Sync. Built-in exclusions cover TTC and HarvestMap-Data when installed. You can add your own rules using regular expressions.

**Стало**

> Exclusions protect matching files from deletion, with built-in rules for installed TTC and HarvestMap-Data. Patches modify file contents during Sync. Built-in patches for installed add-ons apply automatically and are read-only. You can add your own exclusion and patch rules using regular expressions, reorder custom patches, and turn them on or off individually.

### Дані у FAQ

**Було**

> Open Configuration, App cache or Custom add-ons from ☰ menu → App folders. For saved logs, use ☰ menu → Log → Open folder.

**Стало**

> The app uses standard per-user locations for your operating system and stores settings in app.ini. Open Configuration, App cache or Custom add-ons from ☰ menu → App folders. For saved logs, use ☰ menu → Log → Open folder.

### Каталог у Screenshots

**Було**

> Browse add-ons with search, filters, sorting and detailed descriptions.

**Стало**

> Search by add-on name, author or folder, and filter or sort the catalogue. Select an add-on to read its description and changelog, view screenshots or open its page on esoui.com.

### Нове запитання FAQ

> Can I install outdated add-ons?
>
> Some older add-ons are hidden because they are listed as discontinued. To show them for installation, turn on ☰ menu → Experimental → Outdated add-ons. This option is experimental and off by default. Compatibility with the current ESO version varies.

## Українська

### TTC у Features

**Було**

> Якщо TTC встановлено, оновлюйте таблиці цін під час синхронізації. Виберіть Європу або Америку в «Ціни TTC».

**Стало**

> Якщо TTC встановлено й увімкнено «Оновлювати ціни», під час синхронізації таблиці цін оновлюються без окремого клієнта TTC. Виберіть Європу або Америку в «Ціни TTC».

### TTC у FAQ

**Було**

> Якщо TTC встановлено, менеджер може оновлювати його таблиці цін під час синхронізації. Увімкніть параметр і виберіть Європу або Америку в ☰ → «Ціни TTC».

**Стало**

> Якщо TTC встановлено, менеджер може оновлювати таблиці цін під час синхронізації без окремого клієнта TTC. У ☰ → «Ціни TTC» увімкніть «Оновлювати ціни» й виберіть Європу або Америку.

### Винятки та патчі у FAQ

**Було**

> Винятки захищають відповідні файли від видалення. Патчі повторно застосовують правила пошуку й заміни під час синхронізації. Для встановлених TTC і HarvestMap-Data діють вбудовані винятки. Власні правила можна додавати за допомогою регулярних виразів.

**Стало**

> Винятки захищають відповідні файли від видалення. Для встановлених TTC і HarvestMap-Data діють вбудовані винятки. Патчі змінюють вміст файлів під час синхронізації. Вбудовані патчі для встановлених аддонів застосовуються автоматично й доступні лише для читання. Ви можете додавати власні винятки й патчі з регулярними виразами, змінювати порядок застосування власних патчів і вмикати чи вимикати їх окремо.

### Дані у FAQ

**Було**

> У ☰ → «Теки застосунку» відкрийте «Конфігурація», «Кеш застосунку» або «Власні аддони». Збережені журнали доступні через ☰ → «Журнал» → «Відкрити теку».

**Стало**

> Застосунок використовує стандартні теки операційної системи для кожного користувача й зберігає налаштування у файлі app.ini. У ☰ → «Теки застосунку» відкрийте «Конфігурація», «Кеш застосунку» або «Власні аддони». Збережені журнали доступні через ☰ → «Журнал» → «Відкрити теку».

### Каталог у Screenshots

**Було**

> Переглядайте аддони за допомогою пошуку, фільтрів і сортування та читайте докладні описи.

**Стало**

> Шукайте аддони за назвою, автором або текою, фільтруйте й сортуйте каталог. Виберіть аддон, щоб прочитати його опис і список змін, переглянути скриншоти або відкрити його сторінку на esoui.com.

### Нове запитання FAQ

> Чи можна встановлювати застарілі аддони?
>
> Деякі старі аддони приховано, бо їх більше не підтримують. Щоб показати їх у каталозі й мати змогу встановити, увімкніть ☰ → «Експериментальне» → «Застарілі аддони». Цей експериментальний параметр вимкнено за замовчуванням. Сумісність з актуальною версією ESO залежить від аддона.

## Змінені файли

- У кожному з каталогів `website/src/content/{en,fr,de,es,uk}/` змінено `features.json`, `faq.json` і `screenshots.json`.
- `website/scripts/verify-build.mjs` містить погоджені контрольні суми нового англійського еталона.
- `docs/content-sync/` містить `TASK.md`, `PROGRESS.md`, `SOURCES.md`, `CHANGES.md` і `QA.md`.
