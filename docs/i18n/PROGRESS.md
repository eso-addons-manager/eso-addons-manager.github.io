# Стан локалізації

- Початковий SHA `801cba8b0be4c4c222a45e26d0e3775cfd55a1dd`. Гілка `feature/i18n` від цього коміту. `origin/main` збігався на початку.
- Контрольні коміти — `322dc4b` (аудит) і `feat(i18n): add multilingual routing infrastructure` (ця ревізія).
- DONE — етапи A–B. IN PROGRESS — етапи C–D, французький і німецький контент. TODO — етапи E–K.
- English — DONE, регресійна перевірка PASS. Français, Deutsch — підготовлено контент, активація TODO. Español, Українська — TODO.
- PASS — `npm ci` після переміщення попередніх залежностей, 18 тестів, lint, Astro Check, базова й контрольна збірки, перевірка еталонних хешів English.
- Відомі проблеми — GitHub Pages обслуговує невідомі шляхи через кореневу `404.html`.
- Наступна дія — перевірити й увімкнути французький контент із `website/src/content/fr/`, далі німецький із `website/src/content/de/`. Чернетки цих каталогів можуть ще бути незакомічені.
- Публікація TODO. Hosted CMS NOT VERIFIED.
