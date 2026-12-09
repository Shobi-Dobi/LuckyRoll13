# Lucky Roll13

אתר בית למועדון אמנויות הלחימה Lucky Roll13 בקריית מוצקין.
כולל עמודים למבוגרים, ילדים, בלוג, טופס יצירת קשר וטקסטים מותאמים לקידום SEO.

## IndexNow

האתר כולל קובץ אימות ציבורי וסקריפט בטוח לעדכון Bing ומנועים נוספים שתומכים ב־IndexNow.

בדיקה מקומית בלבד, ללא שליחת מידע:

```sh
node scripts/submit-indexnow.mjs
```

לאחר שהפריסה ל־Production הסתיימה וקובץ האימות זמין באתר, ניתן לשלוח את כל כתובות ה־sitemap:

```sh
node scripts/submit-indexnow.mjs --submit
```

לעדכון עמודים ספציפיים בלבד, חוזרים על `--url` לפי הצורך:

```sh
node scripts/submit-indexnow.mjs --url https://luckyroll13.com/bjj/ --url https://luckyroll13.com/schedule/ --submit
```

הסקריפט פועל במצב dry-run כברירת מחדל, מסרב לכתובות שאינן בדומיין Production, ובמצב שליחה מוודא שקובץ המפתח כבר זמין באתר לפני הפנייה ל־IndexNow.

ב־Netlify מוגדר גם תוסף מקומי שמופעל רק לאחר פריסת Production מוצלחת. הוא שולח את כתובות ה־sitemap באמצעות אותו סקריפט, ומנסה שוב עד שלוש פעמים במקרה של עיכוב זמני. פריסות Preview ו־Branch אינן שולחות עדכון ל־IndexNow. הפקודה הידנית נשארת זמינה כגיבוי.

## Hoodie launch page

`/shop/` displays the supplied hoodie design and a launch price of **240 ILS per hoodie for the first 10 units**. The original image is stored unchanged at `assets/images/luckyroll13-hoodie-launch.webp`.

The first draft intentionally has a disabled payment button and `noindex` because the owner has not supplied the PayBox payment URL. To open the sale, verify the owner's exact public payment URL, replace the button inside `[data-checkout-slot]` with a direct link, update its note and `data-payment-state`, then change the shop robots directive to indexable and update the sitemap. The bilingual sitemap generator supports the Hebrew-only shop and omits it while it is `noindex`.

The 10-unit launch offer is a stated limit, not a live stock count. A direct PayBox link does not report successful payments to this static website. The owner must track confirmed paid units and close the launch offer/payment link when the ten units are sold. Do not count visits or payment-link clicks as purchases. Do not add sizes, material, delivery dates, normal prices or return terms that the owner has not supplied.
