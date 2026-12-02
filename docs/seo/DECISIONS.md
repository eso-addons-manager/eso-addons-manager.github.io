# Рішення

Кожну правку звіряємо з поточним артефактом і джерелом даних.

- Збережено `SoftwareApplication` і `UtilitiesApplication`. Schema.org не визначає `DesktopApplication`, а Google документує `SoftwareApplication`. Додано явний `inLanguage` для англійської. ОС і динамічну версію з релізу збережено. README і завантаження уточнюють x86-64 для Windows/Linux та Apple Silicon для macOS. [Schema.org](https://schema.org/SoftwareApplication) · [Google Software App](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- JSON-LD описує чинний застосунок. Для Google rich result бракує перевіреного рейтингу або відгуку. Фактичний показ у пошуку — NOT VERIFIED.
- Кнопка Hero переходить до `#download` на відкритій мовній сторінці. Раніше `/#download` переводило чотири локалізовані маршрути на англійський.
