# Стан локалізації

- Початковий SHA `801cba8b0be4c4c222a45e26d0e3775cfd55a1dd`. Гілка `feature/i18n` від цього коміту. `origin/main` збігався на початку.
- Контрольні коміти — `322dc4b` (аудит), `c82f432` (інфраструктура), `397c6a1` (French), `ab0185a` (German), `879942e` (Spanish), `b579c2d` (Ukrainian) і `feat(cms): support multilingual content editing` (ця ревізія).
- DONE — етапи A–G, окрім окремої перевірки hosted save. IN PROGRESS — етапи H–I. TODO — етапи J–K.
- English, Français, Deutsch, Español, Українська — DONE, артефакт PASS.
- PASS — `npm ci` після переміщення попередніх залежностей, 18 тестів, lint, Astro Check, базова й контрольна збірки, перевірка еталонних хешів English.
- Відомі проблеми — GitHub Pages обслуговує невідомі шляхи через кореневу `404.html`.
- Наступна дія — завершити тести в `website/tests/i18n.test.mjs` і `website/scripts/verify-build.mjs` та перевірити production preview. Зміни для етапів H–I можуть бути незакомічені.
- Публікація TODO. Hosted CMS NOT VERIFIED.
