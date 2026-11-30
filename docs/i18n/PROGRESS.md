# Стан локалізації

- Початковий SHA `801cba8b0be4c4c222a45e26d0e3775cfd55a1dd`. Гілка `feature/i18n` від цього коміту. `origin/main` збігався на початку.
- Контрольні коміти — `322dc4b` (аудит), `c82f432` (інфраструктура), `397c6a1` (French), `ab0185a` (German), `879942e` (Spanish), `b579c2d` (Ukrainian), `c3c4236` (CMS) і `test(i18n): verify locale routes and English parity` (ця ревізія).
- DONE — етапи A–I та документація підтримки. IN PROGRESS — етап J, інтеграція. TODO — етап K, фіксація публікації.
- English, Français, Deutsch, Español, Українська — DONE. Збірка, статичне й браузерне QA пройшли для всіх мов.
- PASS — `npm ci`, lint, TypeScript, Astro Check, 25 тестів, збірки snapshot та live, production preview, англійський регресійний еталон, Pages CMS локально.
- GitHub Pages обслуговує невідомі шляхи через кореневу `404.html`. Hosted CMS save — NOT VERIFIED.
- Наступна дія — відкрити PR з `feature/i18n` до `main`, перевірити CI та інтегрувати зміни. Поточні код, тести та документація зафіксовані в контрольному коміті.
- Публікація готова після успішного PR CI. Результати в [QA.md](./QA.md).
