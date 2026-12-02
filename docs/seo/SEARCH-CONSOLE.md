# Google Search Console і Bing

**MANUAL ACTION REQUIRED** для підтвердження доступу. Чинні verification-файли або метатеги не виявлено в артефакті й коді. Статус наявних property та індексації — **NOT VERIFIED**.

1. У Google Search Console відкрийте наявну property для `https://eso-addons-manager.github.io/`. Якщо її ще немає, додайте цей URL як **URL prefix**.
2. Виберіть підтвердження через HTML-файл. Завантажте наданий Google файл у `website/public/` під оригінальною назвою, опублікуйте та натисніть Verify.
3. Подайте `https://eso-addons-manager.github.io/sitemap.xml` у розділі Sitemaps.
4. Перевірте у URL Inspection кожен маршрут — `/`, `/fr/`, `/de/`, `/es/`, `/uk/`. За потреби запросіть індексацію після перевірки URL.
5. Імпортуйте підтверджену property до Bing Webmaster Tools або скористайтеся доступним методом Bing, якщо сайт ще не додано.

HTTP 200 і Lighthouse SEO 100 підтверджують технічні перевірки, а індексацію перевіряють окремо в консолях. [Google Search Console](https://support.google.com/webmasters/answer/9008080) · [Bing Webmaster Tools](https://www.bing.com/webmasters/)
