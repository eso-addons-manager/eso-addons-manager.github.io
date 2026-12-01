# Стан локалізації

- Початковий SHA `801cba8b0be4c4c222a45e26d0e3775cfd55a1dd`. Робоча гілка `feature/i18n`, гілка інтеграції та публікації `main`.
- Контрольні коміти — `322dc4b` (аудит), `c82f432` (інфраструктура), `397c6a1` (French), `ab0185a` (German), `879942e` (Spanish), `b579c2d` (Ukrainian), `c3c4236` (CMS) та `9cc8f7d` (комплексна перевірка й документація).
- DONE — етапи A–K. English, Français, Deutsch, Español, Українська опубліковані. Усі п’ять прямих URL повертають HTTP 200.
- PASS — `npm ci`, lint, TypeScript, Astro Check, 25 тестів, збірки snapshot і live, production preview, англійський еталон, Pages CMS локально та production QA. Повний перелік і файли в [QA.md](./QA.md).
- Зміни сайту інтегровано через [PR №1](https://github.com/eso-addons-manager/eso-addons-manager.github.io/pull/1) після [успішного CI](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46513494389). Перевірений функціональний деплой відповідає SHA `58e8fa393ba20e632402158d0a2d41983710a542`. [GitHub Actions](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46513684567)
- Цей документаційний коміт фіксує результат публікації. Актуальний SHA на сайті відображається в [release snapshot](https://eso-addons-manager.github.io/_data/releases.json).
- Відоме обмеження GitHub Pages — невідомі шляхи повертають кореневу `404.html`. Локалізовані 404 доступні за прямими адресами.
- NOT VERIFIED — контрольне збереження в hosted Pages CMS. Наступна дія для цього пункту — увійти в Pages CMS, відкрити локалізовану форму в гілці перевірки, зберегти зміну й повторно відкрити форму.
- Код, переклади та результати QA зафіксовано. Публікація завершена.
