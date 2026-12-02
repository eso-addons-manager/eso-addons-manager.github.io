# QA

Базовий production — `86f0a30`. Збережено вихідний HTML для порівняння всіх мов і сторінок 404.

- PASS — ESLint, TypeScript, Astro Check (52 файли, 0 помилок), 25 наявних тестів, snapshot build, production build із даними опублікованого релізу, `verify:build` і Chrome preview.
- PASS — додано перевірки OG site name, locale, alternate locales, парного OG/Twitter alt, `inLanguage`, версії з релізу й локального якоря Hero. У Chrome кнопка залишилася на кожному з п’яти маршрутів.
- PASS — після точного скасування лише нових head-тегів, англійського `inLanguage` та виправлення одного href HTML усіх п’яти головних сторінок побайтово збігся з production. Усі 404, robots і sitemap збіглися без нормалізації. Англійський HTML із повним блоком чинного bundled snapshot після скасування цих дельт дав старий еталонний хеш `2a2fd551…`. Оновлено три змінені хеші еталона, хеш 404 і правила порівняння збережено.

## Lighthouse

Chrome 158.0.8127.89 і Lighthouse 13.6.0, холодний кеш, локальний production preview. Вихідні значення взято з Astro Performance Baseline v1.2. SEO, Accessibility і Best Practices — 100 в усіх п’яти нових прогонах, CLS — 0.

| Маршрут | Профіль | Performance до → після | LCP, мс до → після | TBT, мс до → після |
| --- | --- | ---: | ---: | ---: |
| / | Mobile | 97 → 99 | 1726 → 1181 | 173 → 116 |
| / | Desktop | 99 → 100 | 964 → 661 | 0 → 0 |
| /uk/ | Mobile | 97 → 100 | 798 → 1058 | 197 → 61 |

Через довший LCP на `/uk/` виконано два повтори. У таблиці медіана трьох нових прогонів. Performance становив 100, 78 і 100, TBT — 61, 1054 та 0 мс. LCP зріс на 260 мс від одного історичного прогону, водночас дві інші медіани покращилися. Доступного польового підтвердження або відтворюваного погіршення загального Performance немає. Сирі звіти — `D:\eso-performance-v12\seo-reports\`.

## Перевірка після деплою

PASS для функціонального SHA `d614d97efcb948084820b900237b52f8330a6f5b`. CI та build/deploy GitHub Pages успішні. Production віддав очікувані `siteSha` та реліз `v0.4.1`. Усі п’ять мов повернули HTTP 200, перевірено Title, Description, lang, canonical, hreflang, robots, OG/Twitter, JSON-LD і клік кнопки Hero. HTML після скасування очікуваних дельт, sitemap і robots побайтово збіглися з вихідною версією. [CI](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46912636882) · [Деплой](https://github.com/eso-addons-manager/eso-addons-manager.github.io/actions/runs/46912794552)

Змінені файли охоплюють BaseLayout, HomePage, Hero, п’ять `seo.json`, схему, поле Pages CMS, перевірку артефакта та документацію SEO/Performance. [Повний diff](https://github.com/eso-addons-manager/eso-addons-manager.github.io/pull/6/files)
