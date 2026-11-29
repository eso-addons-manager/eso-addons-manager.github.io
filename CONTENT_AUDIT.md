# ESO Addons Manager — Content Audit Report

Аудит виконано 29 листопада 2026 року за київським часом. Етапи A–G завершено. Нижче збережено погоджену пропозицію Phase C і результати її реалізації.

## Джерела й базова версія

| Джерело | Що підтверджено |
| --- | --- |
| [README гілки main](https://raw.githubusercontent.com/powerbq/eso-addons-manager/main/README.md) · [Зафіксована версія](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md) | Обидві завантажені копії повернули HTTP 200 і мають однаковий SHA-256 `606de238543db411c54bfae52efdaec573a576a329d5fa628174422d3e5f1109`. SHA гілки `2d3ccb0968bb47447be1c1f4626184c079988460`. |
| [Стабільний реліз v0.4.0](https://github.com/powerbq/eso-addons-manager/releases/tag/v0.4.0) · [README тегу](https://github.com/powerbq/eso-addons-manager/blob/5f62440c8dca6fa70c7766d6fe953c31cb5757b0/README.md) | Тег вказує на `5f62440c8dca6fa70c7766d6fe953c31cb5757b0`. GitHub REST API повернув `v0.4.0` як останній стабільний реліз. Опубліковано дев’ять пакетів і один `SHA256SUMS`. |
| [Порівняння тегу й main](https://github.com/powerbq/eso-addons-manager/compare/v0.4.0...2d3ccb0968bb47447be1c1f4626184c079988460) · [Англійські назви в тегу](https://github.com/powerbq/eso-addons-manager/blob/5f62440c8dca6fa70c7766d6fe953c31cb5757b0/i18n/en/app.ftl) | Після тегу GitHub показав один документаційний коміт. Розширені описи **Patches** і звіту про проблему звірено з кодом стабільного тегу. |
| [Production](https://eso-addons-manager.github.io/) · [Стан збірки](https://eso-addons-manager.github.io/_data/releases.json) · [План міграції](https://github.com/eso-addons-manager/eso-addons-manager.github.io/blob/1c7c10aa2b0d170efd40f11f4defed2dfc7af2dc/MIGRATION_PLAN.md) | HTTPS-корінь повернув 200. Опублікований Astro SHA і віддалений `main` збігаються на `1c7c10aa2b0d170efd40f11f4defed2dfc7af2dc`. Canonical вказує на корінь, Download показує `v0.4.0`. Міграція й супровідна документація завершені. |

Локальна гілка `rebuild/astro` на `6a8a447` відстає від `origin/rebuild/astro` на два коміти. У робочій копії вже були зміни в `MIGRATION_PLAN.md` і незатрекана `.vscode/`. База аудиту — Astro з **origin/main** та опублікований сайт. Для реалізації пропонується окрема гілка **content/readme-update** від актуального `origin/main`. Гілку створено після погодження.

### Що відрізняється між README і релізом

| Тема | Рішення для сайту |
| --- | --- |
| **Patches** і TTC | README тегу ще має коротший перелік Advanced. Примітки `v0.4.0` і реалізація тегу підтверджують **Patches**, вбудовані й власні правила та збереження TTC-інтеграції DovahMova після **Sync**. Ці можливості доступні в стабільному релізі. [Примітки релізу](https://github.com/powerbq/eso-addons-manager/releases/tag/v0.4.0) · [Patches у коді тегу](https://github.com/powerbq/eso-addons-manager/blob/5f62440c8dca6fa70c7766d6fe953c31cb5757b0/src/screen/patches.rs) |
| Вбудований звіт і логи | Розділ **Something went wrong** додано в README після тегу. Меню **Support → Report a problem**, вибір вкладень і діалог звіту вже є у стабільному коді. Публічні GitHub Issues залишаються доступними. [README](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#something-went-wrong) · [Назви й підказки стабільного тегу](https://github.com/powerbq/eso-addons-manager/blob/5f62440c8dca6fa70c7766d6fe953c31cb5757b0/i18n/en/app.ftl) |
| Каталог і застарілі аддони | README main докладніше описує пошук, фільтри, **Favourites** і **Experimental → Outdated add-ons**. Англійські назви та обробка опції підтверджені в тегу. [README Usage](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#usage) · [Каталог тегу](https://github.com/powerbq/eso-addons-manager/blob/5f62440c8dca6fa70c7766d6fe953c31cb5757b0/src/screen/catalogue.rs) |
| Назва команди сканування | У README дія описана як **Scan for existing add-ons**. У стабільному меню кнопка має назву **Scan** у групі **AddOns folder**, а діалог підтверджується через **Yes, scan**. У цій самій групі **Choose** відкриває вибір каталогу, а **Change** змінює вже вибраний. Тексти інструкцій використовують ці назви. [Англійські рядки](https://github.com/powerbq/eso-addons-manager/blob/5f62440c8dca6fa70c7766d6fe953c31cb5757b0/i18n/en/app.ftl) · [Обробники меню](https://github.com/powerbq/eso-addons-manager/blob/5f62440c8dca6fa70c7766d6fe953c31cb5757b0/src/main.rs) |
| Оновлення і старий updater | Обидва README підтверджують ручне встановлення нової версії після перевірки в застосунку. `v0.4.0` додав примітки до релізу в діалог оновлення. Пояснення README main про антивірусні реакції на самозаміну старого updater можна опустити з FAQ. [README Updating](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#updating) · [Реліз](https://github.com/powerbq/eso-addons-manager/releases/tag/v0.4.0) |
| Імпорт, експорт і старі обіцянки | Джерела не підтверджують випуск або активний план універсального імпорту й експорту списку аддонів. Пошук у публічних GitHub Issues за import/export не дав збігів. **Scan for existing add-ons** підтверджено як спосіб прийняти встановлені аддони в керування. Roadmap зберігає запис із видимим статусом **Unconfirmed**. [README Usage](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#usage) · [Випуски застосунку](https://github.com/powerbq/eso-addons-manager/releases) |

## Покриття аудиту

Прочитано всі 11 JSON і шість Markdown у `website/src/content/en/`, видимий текст, посилання та доступні назви в Astro-компонентах, `index.astro`, `404.astro` і `BaseLayout.astro`. Звірено формування навігації, даних релізу й JSON-LD, колекцію Getting Started, схеми, правила Markdown, `.pages.yml` і гайд супроводу. Переглянуто вісім опублікованих скриншотів.

| Файли або розділ | Класифікація | Висновок |
| --- | --- | --- |
| `homepage.json` | KEEP, REWRITE, UPDATE | Назва, слоган і CTA працюють. Опис перевантажений переліком, а попередження потребує точнішого формулювання. |
| `features.json` | KEEP, UPDATE, ADD, MERGE | 11 карток. Виправити зміст **Exclusions**, додати **Patches**, мови й оновлення. Діагностику перенести до наявного Support. |
| `downloads.json` і `Download.astro` | KEEP, UPDATE, ADD | Відображення пакетів динамічне. Уточнити архітектури, інсталяційний вибір і призначення `SHA256SUMS`. |
| `getting-started.json` і `getting-started/*.md` | KEEP, REWRITE, ADD | Зберегти шість кроків і порядок. Додати точні назви меню, встановлення по платформах і небезпеку **Sync on launch**. |
| `faq.json` | KEEP, UPDATE, MERGE, REMOVE, ADD | Покрити основні сценарії стислими відповідями. Зняти непідтверджену обіцянку імпорту/експорту, об’єднати питання про платформи й Intel. |
| `roadmap.json` | KEEP, UNVERIFIED, UPDATE | Секція залишається. Видимий статус відображає наявні підтвердження. |
| `screenshots.json` | KEEP, REWRITE | Назви й вісім файлів відповідають підписам. Уточнити окремі alt і підписи, які можна зробити більш описовими. |
| `support.json` і `footer.json` | KEEP, UPDATE, ADD, MERGE | Додати вбудований звіт і точний шлях до логів. Зібрати публічні Issues в Support і додати прямі посилання на дві MIT-ліцензії у Footer. |
| `seo.json`, `BaseLayout.astro`, `index.astro` | UPDATE, KEEP | Оновити опис, title та їхній соціальний fallback. JSON-LD уже бере редакторський опис і динамічну версію релізу. |
| `navigation.json`, `navigation.ts`, Header і Navigation | KEEP | Назви, порядок і цілі навігації відповідають сторінці. **Skip to content**, **Open menu**, **Close menu** залишити. |
| `404.astro`, sitemap, robots, UI-компоненти, `links.ts`, `releases.ts`, `release-snapshot.ts` | KEEP | **Page not found**, **Back to homepage**, URL застосунку, пакетні класифікатори й службові повідомлення актуальні. Виробничий Changelog відсутній, URL `/changelog/` повертає 404. Історія випусків походить із GitHub Releases. |
| `.pages.yml`, `content-schema.ts`, `content.config.ts`, `content-policy.ts`, `site-content.ts`, `website/README.md` | KEEP | Форми й колекція охоплюють усі запропоновані тексти. Запис у Roadmap можна представити поточним полем відображуваного бейджа. Гайд супроводу актуальний. |

## Hero і Safety

Файл `website/src/content/en/homepage.json`. Залишити H1 **ESO Addons Manager**, eyebrow **THE ELDER SCROLLS ONLINE**, слоган **Your add-ons. Simplified.**, і CTA **View downloads**. Дія CTA залишається на `/#download`. Чипи Windows, macOS і Linux беруться зі списку Download.

| Поле | Before | After |
| --- | --- | --- |
| Опис Hero | Два речення про керування, бібліотеки, сканування та Sync. | Install, update and remove ESO add-ons. Scan your existing setup and let the app handle the libraries your add-ons need. |
| Alt Hero | ESO Addons Manager catalogue with add-on filters, detailed description and image previews | ESO Addons Manager catalogue showing the selected add-on, its description and screenshot thumbnails |
| Попередження | «Synchronization may delete files and add-ons…» | Back up your AddOns folder before first use. Sync deletes files and add-ons from the selected folder if the manager does not manage them. Choose the folder carefully. |
| Пункти попередження | Згадано **Scan** і рекомендовано вимкнути автоматичний запуск. | 1. In **☰ menu → AddOns folder**, use **Choose** or **Change** to select the game’s AddOns directory. 2. Run **Scan** and review what the manager has adopted before the first **Sync**. 3. Keep **Sync on launch** off until scanning is complete. An automatic sync can delete externally added files before you have a chance to scan them. |

В інтерфейсі пункти попередження є простими рядками. Виділення тут допомагає читати звіт, а текстові назви меню зберігаються під час перенесення. [Before you start](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#before-you-start) · [Usage](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#usage)

## Features і Advanced

Файл `website/src/content/en/features.json`. Залишити 11 карток, наявні іконки, сітку й порядок. Запропонований підзаголовок **Browse add-ons, adopt your existing setup and keep your add-ons and libraries up to date.**

| Before | Запропоновані title і description |
| --- | --- |
| Install, update and remove add-ons | **Install, update and remove add-ons** · Manage catalogue add-ons and their updates in one place. |
| Synchronize add-ons and libraries | **Sync add-ons and libraries** · Run Sync to update your managed add-ons and the libraries they use. |
| Dependency management | **Automatic dependencies** · Required libraries are installed and updated automatically. The manager removes libraries that are no longer needed. |
| Scan for existing add-ons | **Scan for existing add-ons** · Bring add-ons already in your AddOns folder under management before you sync. |
| Synchronization on launch | **Sync on launch** · Run Sync automatically when the app opens. Enable it after you have scanned and reviewed your setup. |
| Library management | **Choose library providers** · If the manager needs you to pick a provider, it remembers your choice. Review it in Libraries or restore automatic selection there. |
| Exclusions | **Exclusions and file patches** · Protect matching files from cleanup with Exclusions. Use Patches to reapply targeted changes to add-on files during Sync. |
| Custom ZIP add-ons | **Custom ZIP add-ons** · Keep ZIP add-ons from outside the catalogue in the Custom add-ons folder. Sync extracts them and resolves their dependencies. |
| Favourites | **Search and save favourites** · Search by name, author or folder. Use catalogue filters and keep useful add-ons in Favourites. |
| Tamriel Trade Centre price tables | **Tamriel Trade Centre prices** · Update TTC price tables during Sync when TTC is installed. Select Europe or America in TTC prices. |
| Diagnostic logs and settings | **Six languages and update checks** · The app can use your system language, and you can switch languages in the app. Update checks can open the download page for a new version. |

Пояснення про **Recommended**, власні regex-правила, вбудовані винятки, Patches, TTC, каталоги даних і діагностику розміщено у відповідях FAQ або Support нижче. [Introduction](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#eso-addons-manager) · [Usage](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#usage) · [Advanced](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#advanced)

## Download, Installation і Getting Started

| Файл або поле | Before | After |
| --- | --- | --- |
| Download subtitle | Загальна порада вибрати ОС і архітектуру. | Choose the package for your system or use a standalone ZIP. Downloads come from the original GitHub release. |
| Windows note | Лише AMD64 і загальна згадка SmartScreen. | Windows x64. Choose the installer or a standalone ZIP. The app is unsigned, so SmartScreen may show an unknown-publisher warning. |
| macOS note | «Intel Mac support is not currently listed.» | macOS requires Apple Silicon (ARM64). Choose a DMG or a standalone ZIP. |
| Linux note | Загальна порада вибрати пакет дистрибутива. | Linux x86-64. Choose DEB, RPM or an Arch package for your distribution, or use the AppImage or standalone ZIP. |
| Version, ZIP і checksums | Latest version, Portable (ZIP), загальна перевірка контрольних сум. | **Stable release** · **Standalone (ZIP)** · **Compare your download’s SHA-256 hash with the matching entry in SHA256SUMS from the same release.** |
| Fallback links and messages | Три сценарії порожніх даних. | Залишити `fallbackLink`, `releaseLink` й обидва повідомлення про пакети. Для `noReleaseAvailable` запропоновано **Check GitHub Releases for current downloads.** |

`website/src/content/en/downloads.json` зберігає окремі машинні значення AMD64/ARM64 та видимі підписи. Варіант **Stable release** враховує резервний знімок у разі недоступності API. Версію, дату, імена й розміри пакетів надалі віддає GitHub REST API, і вони не входять до редакторського тексту. [Download](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#download) · [Файли релізу](https://github.com/powerbq/eso-addons-manager/releases/tag/v0.4.0)

У `getting-started.json` запропоновано підзаголовок **Install the manager, back up your AddOns folder and review your setup before the first sync.** Наявні `order`, іконки й акценти зберігаються.

| Markdown | Before | Запропоновані title і body |
| --- | --- | --- |
| `download-and-install.md` | Один рядок із порадою вибрати пакет. | **Download and install.** Choose a build from [Download](https://eso-addons-manager.github.io/#download). On Windows, run the installer or extract the ZIP and open **app.exe**. The installer supports per-user and all-users installation. On macOS, open the DMG and drag the app to Applications, or extract the ZIP. On Linux, install the matching distribution package, make the AppImage executable, or extract the ZIP and grant execute permission to **app**. |
| `back-up-addons.md` | Зробити копію перед запуском чи синхронізацією. | **Back up your AddOns folder.** Make a separate copy of your existing AddOns folder before first use. Sync deletes files the manager does not manage from the selected folder. |
| `verify-addons-folder.md` | Перевірити каталог і вимкнути автоматичну синхронізацію. | **Choose the game’s AddOns folder.** On first launch, select **Choose folder** and follow the path example in the dialog. You can also open **☰ menu → AddOns folder** and select **Choose** or **Change**. Keep **Sync on launch** off during setup. |
| `scan-existing-addons.md` | «Use the Scan function» і загальна згадка exclusions. | **Scan for existing add-ons.** Select **Yes, scan** when prompted, or open **☰ menu → AddOns folder → Scan**. Review the results. If **Sync on launch** is enabled, the next launch can remove externally added add-ons before you can scan them. |
| `review-and-synchronize.md` | Звірити список і розпливчасте «may be deleted». | **Review and run your first Sync.** Check your managed add-ons, library choices and Exclusions before selecting **Sync**. The manager updates managed add-ons and their libraries and deletes files it does not manage. |
| `maintain-your-setup.md` | Порада вмикати автоматичну синхронізацію після налаштування. | **Maintain your setup.** Use **Sync** when you want to refresh your add-ons. Turn on **Sync on launch** only after reviewing the folder and scan results. When you add files outside the manager, scan again before the next sync. |

У реалізації посилання Download у Markdown буде внутрішнім якорем `#download` відповідно до політики наявної колекції. [Installation](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#installation) · [Before you start](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#before-you-start) · [Usage](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#usage)

## FAQ

Файл `website/src/content/en/faq.json`. Зберігаються заголовок, доступний accordion і чинний формат **Question / Answer**. Запропонований підзаголовок **Answers about installation, safe setup, updates and troubleshooting.** Рядки мають охопити всі 14 поточних відповідей, зокрема об’єднані теми й видалення дубля Roadmap.

| Before / дія | Запропоновані question і answer |
| --- | --- |
| Що це за застосунок · UPDATE | **What is ESO Addons Manager?** A free, open-source desktop app for managing The Elder Scrolls Online add-ons. It is a standalone alternative to Minion for installing, updating and removing add-ons. |
| «Is it free?» · KEEP з уточненням | **Is ESO Addons Manager free?** Yes. The application is available under the MIT License, and its code and releases are published on GitHub. |
| ОС плюс окреме питання про Intel · MERGE | **Which systems are supported?** Windows x64, macOS on Apple Silicon (ARM64), and Linux x86-64. |
| Встановлення · ADD | **How do I install the application?** Choose an installer, a Linux package or a standalone ZIP for your system. See Download and the first step of Getting Started for the platform instructions. |
| Ризик для наявних аддонів · UPDATE | **Will Sync delete files from my AddOns folder?** Yes. Sync deletes files and add-ons from the selected folder if the manager does not manage them. Back up that folder and scan for existing add-ons before syncing. |
| Імпорт установлених аддонів · REWRITE | **How do I bring my existing add-ons under management?** Select the game’s AddOns folder and choose Yes, scan when prompted. You can also use ☰ menu → AddOns folder → Scan. Review what the manager has adopted before starting Sync. |
| Повтор обіцянки import/export · REMOVE | Вилучити окреме FAQ про запланований імпорт/експорт. Уточнений запис залишається в Roadmap. |
| Автоматична синхронізація · ADD | **What does Sync on launch do?** It runs Sync when the app starts. Scan externally added add-ons before the next automatic sync, or the manager can delete them before you have a chance to scan. |
| Автоматичні залежності · UPDATE | **How are dependencies handled?** The manager installs, updates and removes libraries as needed. If it asks you to choose a provider, it remembers your choice. The Libraries tab lets you review or reset it. |
| TTC · UPDATE | **How do I update Tamriel Trade Centre prices?** With TTC installed, Sync can refresh its price tables. Set the toggle and choose Europe or America in ☰ menu → TTC prices. |
| Exclusions і Patches · REWRITE, ADD | **What are Exclusions and Patches?** Exclusions protect matching files from deletion. Patches reapply find-and-replace rules during Sync. Built-in exclusions cover TTC and HarvestMap-Data when installed. You can also add your own rules. |
| Custom ZIP · UPDATE | **Can I use custom ZIP add-ons?** Yes. Put the ZIP in ☰ menu → App folders → Custom add-ons. Sync extracts it into AddOns and resolves its dependencies. |
| Мови · ADD | **Which languages can I use in the application?** English, French, German, Spanish, Russian and Ukrainian. The app can follow your system language, and you can switch languages in the app. |
| Оновлення · UPDATE | **How do I update the application?** The app can check for a new version and open the download page. Download and install the update yourself. In ☰ menu → Updates, select Check now or change the Check on launch setting. |
| Старий updater · ADD | **Can I still use ESO Addons Updater?** Existing users can keep using it to update and launch the manager. For a new installation, download the manager directly. |
| Файли користувача й логи · ADD | **Where can I find settings, cached files and logs?** Open Configuration, App cache or Custom add-ons from ☰ menu → App folders. For saved logs, use ☰ menu → Log → Open folder. |
| SmartScreen · REWRITE | **Why does Windows SmartScreen warn about the application?** The application is unsigned. Check that the file came from the original GitHub release and compare its hash before deciding whether to open it. To continue, select More info → Run anyway. |
| Перевірка файлів · ADD | **How do I verify a download?** Compute its SHA-256 hash and compare it with the entry for that file in SHA256SUMS from the same release. |
| Повідомити про помилку · UPDATE | **How do I report an application problem?** Open ☰ menu → Support → Report a problem. Describe what happened and choose which diagnostics to include. The Support section also links to the public GitHub issue tracker. |

[README Introduction](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#eso-addons-manager) · [Download and SmartScreen](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#windows-smartscreen) · [Updating](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#updating) · [Advanced](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#advanced) · [Something went wrong](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#something-went-wrong)

## Roadmap, screenshots, Support і SEO

| Файл | Before | After |
| --- | --- | --- |
| `roadmap.json` | «Planned features for future releases» і безумовний бейдж **Planned**. | Підзаголовок **Follow GitHub Releases for shipped features.** Бейдж **Unconfirmed**. Для наявного запису **Import and export of installed add-ons** текст **Availability and timing await confirmation from the application maintainer.** Використати наявне поле видимого бейджа. Внутрішнє значення **planned** зараз підтримує сумісність схеми, тому в Pages CMS для видимого тексту використовується **Planned badge label**. [Usage](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#usage) |
| `screenshots.json` | Правильні вісім файлів. Деякі alt загальні. | Для **Catalogue** запропоновано **Catalogue with a selected add-on, its description and screenshot thumbnails**. Для **Exclusions** запропоновано **Exclusions tab with editable rules and a separate automatic rules list**. Для **Diagnostic log** запропоновано **Log tab showing synchronization and other recorded application events**. Для **Application menu** запропоновано **Application menu open with update, folder, language and TTC options**. Решта alt відповідають зображенням. |
| `support.json` | Загальне розділення застосунку й сайту, без назви вбудованого звіту. | Subtitle **Get help with the application or report a problem with this website.** Application support **In the app, use ☰ menu → Support → Report a problem to choose what to attach and send a report to the developer. For a public report, use GitHub Issues.** Website support **Report incorrect information, accessibility problems or broken links on this presentation website.** У чинному списку звіту замінити пункт **Relevant screenshots or diagnostic logs** на **Relevant screenshots or logs from ☰ menu → Log → Open folder**. Зберегти попередження про персональні дані, версію, ОС і кроки відтворення. [Upstream support](https://github.com/powerbq/eso-addons-manager/blob/2d3ccb0968bb47447be1c1f4626184c079988460/README.md#something-went-wrong) |
| `footer.json` | Два дублікати Issues, авторство й ліцензія без окремих ресурсних посилань. | **An independent presentation website for ESO Addons Manager. The desktop application is maintained by powerbq.** Зберегти чинний текст про відсутність афіліації, ресурси Application repository, Application releases і Website repository. У двох наявних рядках ресурсів запропоновано **Application license (MIT)** та **Website license (MIT)**. Обидва трекери Issues зберегти в Support. Підпис **ESO Addons Manager website contributors** залишається окремим від автора застосунку. [Ліцензія застосунку](https://github.com/powerbq/eso-addons-manager/blob/v0.4.0/LICENSE) · [Ліцензія сайту](https://github.com/eso-addons-manager/eso-addons-manager.github.io/blob/main/LICENSE) |
| `seo.json` | Title зі слоганом. Meta description описує загальне керування бібліотеками. | **ESO Addons Manager for The Elder Scrolls Online**. Meta description **Install, update and remove ESO add-ons on Windows, macOS and Linux. Browse downloads, learn how to scan your AddOns folder and manage required libraries.** Open Graph і Twitter беруть ті самі title й description з уже налаштованого fallback. JSON-LD бере новий опис, кореневий URL, поточні ОС і динамічний `softwareVersion`. Alt Hero та галереї оновлюються в редакторських полях. |

## Сумісність Pages CMS і межі реалізації

- Наявні форми покривають перелік FAQ, картки Features, підтримку, Footer, SEO та попередження. Колекція Getting Started уже надає порядок, іконки, акцент і Markdown. Для запропонованого обсягу достатньо оновити значення в наявних JSON/Markdown.
- Редакторська схема Roadmap має єдине значення `planned`. Поле `plannedBadge` керує видимим статусом, тому запропонований текст **Unconfirmed** не вимагає нового поля чи зміни структури.
- У production перевірено заголовок FAQ та пошук характерних маркерів **TEST Frequently Asked Questions**, **QA preview**, **CMS integration fixture**, **CMS setup fixture**. Тестових текстів немає. Підтверджений коментар у `.pages.yml` описує процес preview на тестовій гілці, а кінцеве переведення рядка у FAQ є наслідком серіалізації. Обидва технічні факти задокументовані у фазах 13–14.
- Попередній випадок HTTP 504 уже діагностовано в плані міграції. Перевірки під час відкриття форми й збереження виконуватимуться після погодження на тестовій гілці. [Діагностика Pages CMS](MIGRATION_PLAN.md#діагностика-pages-cms-29-листопада-2026-року)
- Поточна структура секцій, навігація, композиція, кольори, скриншоти, логотип, Astro, релізний API та GitHub Actions підходять для запропонованих правок.

## Виконані перевірки та наступний етап

| Перевірка | Результат |
| --- | --- |
| Git і джерело | Підтверджено віддалені SHA сайту та застосунку. Стабільний тег і примітки до релізу прочитано. |
| Стан сайту | Astro на HTTPS-корені, `/404.html`, robots і sitemap відповідають. URL `/changelog/` дає 404. |
| Посилання | 16 унікальних зовнішніх посилань чинної сторінки, 8 URL оригіналів галереї та 3 запропоновані ресурсні посилання повернули 200 після перенаправлень. Усі перевірені внутрішні якорі мають цілі. |
| Скриншоти | Переглянуто вісім чинних файлів. Подані alt спираються на вміст зображень. |
| Вихідні файли | Створено `CONTENT_AUDIT.md` і доповнено `MIGRATION_PLAN.md`. Результати реалізації наведено в кінці документа. |

## Результат Phase D–G

Реалізацію погоджено й виконано 29 листопада 2026 року у локальній гілці `content/readme-update` від `origin/main` `1c7c10a`. Нижче наведено перевірки оновленої версії. Початкові таблиці Before / After вище збережено як запис пропозиції.

| Етап | Результат |
| --- | --- |
| D — Content Implementation | Оновлено 10 JSON-файлів і 6 кроків Markdown. Збережено 11 карток Features, 8 скриншотів і 6 кроків Getting Started. FAQ має 18 запитань. **Unconfirmed** показано для наявного запису Roadmap. Установлення згруповано в список із трьох платформ усередині чинної картки. |
| E — CMS Compatibility | Парсер, валідатор і серіалізатор Pages CMS 2.1.8 локально перевірили 11 JSON-форм, 6 Markdown-записів і два джерела медіа. Окремо перевірено редагування FAQ і Markdown в пам’яті та відновлення їхнього змісту після серіалізації. Поля й конфігурація CMS залишились чинними. Hosted-сеанс для цієї локальної гілки не перевірявся. |
| F — Testing | Node 26.13.1, `npm ci`, `npm run lint`, `npm run check` (44 файли без помилок, попереджень і підказок), `npm test` (17/17), `npm run build`, `npm run verify:build` (38 ресурсів), `git diff --check` пройшли. |
| F — Release data | Під час збірки публічний GitHub API відповів HTTP 403 через ліміт. Astro використав опублікований знімок. Окремий запит до GitHub REST API з автентифікацією підтвердив актуальний `v0.4.0`. Назви, URL і розміри всіх 10 файлів у знімку збігаються. |
| F — Preview і посилання | У `astro preview` перевірено 9 маршрутів, відповідь з брендованою 404 для відсутнього шляху, 18 зовнішніх URL і 8 локальних оригіналів скриншотів. Усі 26 посилань повернули HTTP 200. У Chrome та Edge на 320, 390, 768 і 1440 px перевірено всі секції, відсутність горизонтального переповнення, відкриття FAQ клавіатурою, перехід із кроку встановлення до Download, попередження, canonical, Open Graph і JSON-LD. |
| G — Final Report | Цей звіт і план міграції доповнено. Зміни підготовлено для публікації в тестовій гілці `content/readme-update`. |

Змінені дані під `website/src/content/en/`:

- JSON. `downloads.json`, `faq.json`, `features.json`, `footer.json`, `getting-started.json`, `homepage.json`, `roadmap.json`, `screenshots.json`, `seo.json`, `support.json`.
- Markdown під `getting-started/`. `back-up-addons.md`, `download-and-install.md`, `maintain-your-setup.md`, `review-and-synchronize.md`, `scan-existing-addons.md`, `verify-addons-folder.md`.
- Документація. `CONTENT_AUDIT.md` і `MIGRATION_PLAN.md`.

Погоджена назва коміту — `docs(content): update website content from upstream README`.
