import {
  business,
  businessSchema,
  goshenActivityLocationSchema,
  localized,
  locations,
  scheduleLastUpdated
} from './locations-schedule-data.mjs';

const productionOrigin = 'https://luckyroll13.com';

const pageCopy = {
  schedule: {
    he: {
      title: 'מערכת שעות אימונים | ג׳יו ג׳יטסו, אגרוף ו־MMA | Lucky Roll13',
      description: 'מערכת השעות המעודכנת של Lucky Roll13 לילדים ולבוגרים בשני סניפים בקריית מוצקין: סניף נווה גנים במנחם בגין 26 וסניף מתנ״ס גושן בקק״ל 23א׳.',
      h1: 'מערכת שעות אימוני אומנויות לחימה בקריית מוצקין',
      eyebrow: 'LUCKY ROLL13 · מערכת שעות',
      intro: 'ב־Lucky Roll13 מתקיימים אימוני ילדים ובוגרים, ג׳יו־ג׳יטסו ברזילאי (BJJ), אגרוף ו־MMA. כאן תמצאו את מערכת השעות באולם בגין בנווה גנים, מנחם בגין 26, ובמתנ״ס גושן, קק״ל 23א׳. שני הסניפים בקריית מוצקין.',
      photoAlt: 'מאמן משוחח עם מתאמנת על המזרן באימון ג׳יו־ג׳יטסו',
      breadcrumb: 'מערכת שעות',
      lastUpdatedLabel: 'עודכן לאחרונה',
      tableCaption: (name) => `מערכת שעות האימונים ב${name}`,
      columns: ['ימים', 'שעה', 'אימון', 'קבוצה'],
      addressLabel: 'כתובת',
      directions: 'ניווט ב־Google Maps',
      waze: 'ניווט ב־Waze',
      locationDetails: 'פרטי המיקום',
      cta: 'לתיאום אימון ניסיון',
      note: 'מומלץ ליצור קשר לפני ההגעה כדי לוודא התאמה לקבוצה ולרמת האימון.',
      whatsapp: 'היי Lucky Roll13, אשמח לתאם אימון ניסיון.'
    },
    en: {
      title: 'Training Schedule | BJJ, Boxing & MMA | Lucky Roll13',
      description: 'View the current Lucky Roll13 timetable for children and adults at two Kiryat Motzkin locations: Neve Ganim at 26 Menachem Begin St. and Matnas Goshen at 23A KKL St.',
      h1: 'Martial Arts Training Schedule in Kiryat Motzkin',
      eyebrow: 'LUCKY ROLL13 · TRAINING SCHEDULE',
      intro: 'Lucky Roll13 offers Brazilian Jiu-Jitsu (BJJ), boxing and MMA for children and adults. Find the timetable for Begin Hall in Neve Ganim at 26 Menachem Begin St. and Matnas Goshen at 23A KKL St., both in Kiryat Motzkin.',
      photoAlt: 'A coach speaks with a student on the mat during Brazilian Jiu-Jitsu training',
      breadcrumb: 'Training Schedule',
      lastUpdatedLabel: 'Last updated',
      tableCaption: (name) => `Training schedule in ${name}`,
      columns: ['Days', 'Time', 'Training', 'Group'],
      addressLabel: 'Address',
      directions: 'Directions in Google Maps',
      waze: 'Directions in Waze',
      locationDetails: 'Location details',
      cta: 'Book a trial class',
      note: 'Please contact us before arriving so we can confirm the right group and training level.',
      whatsapp: 'Hi Lucky Roll13, I would like to book a trial class.'
    }
  },
  goshen: {
    he: {
      title: "ג׳יו־ג׳יטסו ו־MMA במתנ״ס גושן, קריית מוצקין | Lucky Roll13",
      description: "חוג MMA לילדים בגילי 8–14 במתנ״ס גושן בקריית מוצקין, שני וחמישי 17:00–17:45. במקום גם חוגי ג׳יו־ג׳יטסו לילדים ולבוגרים. לתיאום אימון ניסיון.",
      h1: "ג׳יו־ג׳יטסו ו־MMA במתנ״ס גושן, קריית מוצקין",
      eyebrow: "ימי שני וחמישי · קק״ל 23א׳",
      intro: "ילדות וילדים בגילי 8–14 יכולים להתנסות ב־MMA או בג׳יו־ג׳יטסו ברזילאי. לבוגרים יש קבוצת ג׳יו־ג׳יטסו נפרדת. גם מי שעולה על המזרן בפעם הראשונה מוזמן להצטרף.",
      breadcrumb: "סניף גושן, קריית מוצקין",
      localIntro: "כל הקבוצות מתאמנות בימי שני וחמישי. בחרו קבוצה כדי לתאם אימון ניסיון עם שבי בוואטסאפ.",
      servicesTitle: "איזו קבוצה מתאימה לכם?",
      services: [
        {
          id: "kids-mma",
          title: "MMA לילדים בגילי 8–14",
          text: "בונים ביטחון עצמי ולומדים יסודות של הגנה עצמית דרך משחקי תנועה, שיווי משקל ותרגול בזוגות. מתחילים בהדרגה ולומדים להציב גבולות ולשמור זה על זה.",
          href: "/mma/",
          linkLabel: "על אימוני MMA",
          cta: "לתיאום ניסיון ב־MMA",
          whatsapp: "היי שבי, אשמח לתאם אימון ניסיון במתנ״ס גושן בקבוצת MMA לילדים בשעה {start}. מתי אפשר להגיע ומה עלות הניסיון?"
        },
        {
          id: "kids-bjj",
          title: "ג׳יו־ג׳יטסו לילדים בגילי 8–14",
          text: "איך יוצאים מאחיזה בלי להסתמך על כוח? הילדים לומדים להתמקם, ליצור מרווח ולנסות שוב. האימון מתקיים ללא אגרופים ובעיטות.",
          href: "/kids/",
          linkLabel: "על אימוני ילדים",
          cta: "לתיאום ניסיון לילדים",
          whatsapp: "היי שבי, אשמח לתאם אימון ניסיון במתנ״ס גושן בקבוצת ג׳יו־ג׳יטסו לילדים בשעה {start}. מתי אפשר להגיע ומה עלות הניסיון?"
        },
        {
          id: "adults",
          title: "ג׳יו־ג׳יטסו לבוגרים",
          text: "לומדים טכניקה, מתרגלים בזוגות ובודקים מה עובד כשבן הזוג מתנגד בהדרגה. אפשר להתחיל גם בלי רקע באומנויות לחימה.",
          href: "/bjj/",
          linkLabel: "על ג׳יו־ג׳יטסו ברזילאי",
          cta: "לתיאום ניסיון לבוגרים",
          whatsapp: "היי שבי, אשמח לתאם אימון ניסיון במתנ״ס גושן בקבוצת ג׳יו־ג׳יטסו לבוגרים בשעה {start}. מתי אפשר להגיע ומה עלות הניסיון?"
        }
      ],
      addressTitle: "איך מגיעים לסניף גושן?",
      addressLabel: "כתובת",
      directions: "ניווט ב־Google Maps",
      waze: "ניווט ב־Waze",
      scheduleTitle: "מערכת השעות בסניף גושן",
      scheduleLink: "למערכת השעות המלאה",
      tableCaption: "מערכת שעות האימונים של Lucky Roll13 במתנ״ס גושן",
      columns: [
        "ימים",
        "שעה",
        "אימון",
        "קבוצה"
      ],
      ctaTitle: "רוצים להגיע לאימון ניסיון?",
      ctaText: "כתבו לנו את גיל המתאמן או המתאמנת, ונעזור לבחור את קבוצת גושן המתאימה לפני ההגעה.",
      cta: "לתיאום אימון ניסיון",
      whatsapp: "היי Lucky Roll13, אשמח לתאם אימון ניסיון בסניף גושן בקריית מוצקין.",
      faqTitle: "שאלות נפוצות על סניף גושן",
      faqEyebrow: "שאלות נפוצות",
      faq: [
        [
          "איך בוחרים בין MMA לג׳יו־ג׳יטסו לילדים?",
          "ב־MMA משלבים עבודה בעמידה ועל הקרקע. בג׳יו־ג׳יטסו הדגש הוא על אחיזות, יציאה מהן ושליטה בתנועה, ללא אגרופים ובעיטות. אפשר להתייעץ עם שבי לפני שמחליטים."
        ],
        [
          "מה קורה באימון הראשון בגושן?",
          "מכירים את הקבוצה ואת כללי הבטיחות, צופים בהדגמה ומתרגלים בקצב אישי. אין צורך בניסיון קודם. בתיאום מראש אפשר לברר מה להביא ומה עלות אימון הניסיון."
        ],
        [
          "איפה נמצא סניף גושן של Lucky Roll13?",
          "הסניף נמצא ברחוב קק״ל 23א׳, קריית מוצקין, בתוך מתנ״ס גושן."
        ],
        [
          "באילו ימים מתקיימים האימונים בסניף גושן?",
          "האימונים מתקיימים בימי שני וחמישי."
        ],
        [
          "מהן שעות אימוני הילדים בגושן?",
          "בימי שני וחמישי, קבוצת MMA לגילאי 8–14 מתאמנת בשעה 17:00–17:45 וקבוצת ג׳יו־ג׳יטסו לגילאי 8–14 מתאמנת בשעה 17:45–18:30."
        ],
        [
          "מתי מתקיים אימון הג׳יו־ג׳יטסו לבוגרים?",
          "אימון הג׳יו־ג׳יטסו לבוגרים מתקיים בימי שני וחמישי בשעה 18:30–19:30."
        ],
        [
          "איך מתאמים אימון ניסיון?",
          "אפשר לשלוח הודעת WhatsApp או להתקשר ל־054-642-0206. נתאים את הקבוצה לפי גיל וניסיון."
        ]
      ],
      aboutLabel: "הכירו את המאמן שבי שילון",
      photoAlt: "מתאמנת בחליפה לבנה באימון ג׳יו־ג׳יטסו של Lucky Roll13",
      groupLabel: "בחירת קבוצה ואימון ניסיון",
      navLabel: "ניווט למתנ״ס",
      pdfLabel: "לוח שעות להדפסה (PDF)",
      jpgLabel: "הורדת העלון לשיתוף (JPG)"
    },
    en: {
      title: "BJJ & MMA at Matnas Goshen, Kiryat Motzkin | Lucky Roll13",
      description: "Kids’ MMA, ages 8–14, at Goshen Community Center in Kiryat Motzkin. Mondays and Thursdays, 17:00–17:45. Kids’ and adult BJJ also available. Book a trial.",
      h1: "Brazilian Jiu-Jitsu and MMA at Matnas Goshen, Kiryat Motzkin",
      eyebrow: "Mondays and Thursdays · 23A KKL St.",
      intro: "Children aged 8–14 can try MMA or Brazilian Jiu-Jitsu. Adults train in a separate BJJ group. First time on the mat? Beginners are welcome.",
      breadcrumb: "Goshen location, Kiryat Motzkin",
      localIntro: "All groups train on Mondays and Thursdays. Pick a class to arrange a trial with Shabi on WhatsApp.",
      servicesTitle: "Which class is right for you?",
      services: [
        {
          id: "kids-mma",
          title: "Kids’ MMA, ages 8–14",
          text: "Build confidence and learn self-defense fundamentals through movement games, balance and partner practice. Children learn at a gradual pace, set boundaries and look out for each other.",
          href: "/en/mma/",
          linkLabel: "About MMA",
          cta: "Try kids’ MMA",
          whatsapp: "Hi Shabi, I would like to try Kids’ MMA, ages 8–14 at Goshen at {start}. Which day is available and what is the trial fee?"
        },
        {
          id: "kids-bjj",
          title: "Kids’ BJJ, ages 8–14",
          text: "How do you get out of a hold without relying on strength? Children learn to change position and make space. There are no punches or kicks in BJJ.",
          href: "/en/kids/",
          linkLabel: "About kids’ classes",
          cta: "Try kids’ BJJ",
          whatsapp: "Hi Shabi, I would like to try Kids’ BJJ, ages 8–14 at Goshen at {start}. Which day is available and what is the trial fee?"
        },
        {
          id: "adults",
          title: "Brazilian Jiu-Jitsu for adults",
          text: "Learn a technique, practise it with a partner and try it against gradually increasing resistance. Beginners are welcome.",
          href: "/en/bjj/",
          linkLabel: "About Brazilian Jiu-Jitsu",
          cta: "Try adult BJJ",
          whatsapp: "Hi Shabi, I would like to try Brazilian Jiu-Jitsu for adults at Goshen at {start}. Which day is available and what is the trial fee?"
        }
      ],
      addressTitle: "How to reach the Goshen location",
      addressLabel: "Address",
      directions: "Directions in Google Maps",
      waze: "Directions in Waze",
      scheduleTitle: "Goshen training schedule",
      scheduleLink: "View the full training schedule",
      tableCaption: "Lucky Roll13 training schedule at Matnas Goshen",
      columns: [
        "Days",
        "Time",
        "Training",
        "Group"
      ],
      ctaTitle: "Want to try a class?",
      ctaText: "Tell us the participant’s age, and we will help you choose the right Goshen group before you arrive.",
      cta: "Book a trial class",
      whatsapp: "Hi Lucky Roll13, I would like to book a trial class at the Goshen location in Kiryat Motzkin.",
      faqTitle: "Frequently asked questions about the Goshen location",
      faqEyebrow: "Frequently Asked Questions",
      faq: [
        [
          "How do I choose between MMA and BJJ for my child?",
          "MMA combines standing and ground work. BJJ focuses on positioning, holds and escapes without punches or kicks. Ask Shabi for help choosing a class."
        ],
        [
          "What happens at the first class in Goshen?",
          "Meet the group, learn the safety rules and practise at your own pace after a demonstration. No experience is needed. Ask what to bring and confirm the trial fee when booking."
        ],
        [
          "Where is the Lucky Roll13 Goshen location?",
          "The location is at 23A KKL St., Kiryat Motzkin, inside Matnas Goshen."
        ],
        [
          "Which days are classes held at Goshen?",
          "Classes are held on Mondays and Thursdays."
        ],
        [
          "What are the kids’ class times at Goshen?",
          "On Mondays and Thursdays, MMA for ages 8–14 runs from 17:00–17:45 and Brazilian Jiu-Jitsu for ages 8–14 runs from 17:45–18:30."
        ],
        [
          "When is the adults Brazilian Jiu-Jitsu class?",
          "The adults Brazilian Jiu-Jitsu class is held on Mondays and Thursdays from 18:30–19:30."
        ],
        [
          "How do I book a trial class?",
          "Send us a WhatsApp message or call 054-642-0206. We will recommend a group based on age and experience."
        ]
      ],
      aboutLabel: "Meet your coach, Shabi Shilon",
      photoAlt: "A student wearing a white gi at a Lucky Roll13 Jiu-Jitsu class",
      groupLabel: "Choose a trial class",
      navLabel: "Get directions",
      pdfLabel: "Print the timetable (PDF, Hebrew)",
      jpgLabel: "Download the flyer (JPG, Hebrew)"
    }
  }
};

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function schemaScript(graph) {
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
}

function whatsappUrl(message) {
  return `https://wa.me/${business.schemaPhone.replace('+', '')}?text=${encodeURIComponent(message)}`;
}

function generatedPagePath(pageKey, language) {
  if (pageKey === 'schedule') return language === 'en' ? '/en/schedule/' : '/schedule/';
  if (pageKey === 'goshen') return localized(locations.goshenKiryatMotzkin.route, language);
  throw new Error(`Unknown generated page: ${pageKey}`);
}

function renderBreadcrumbs(pageKey, language) {
  const copy = pageCopy[pageKey][language];
  const homeHref = language === 'en' ? '/en/' : '/';
  const homeLabel = language === 'en' ? 'Home' : 'דף הבית';
  const ariaLabel = language === 'en' ? 'Breadcrumbs' : 'פירורי לחם';
  return `<nav class="breadcrumbs" aria-label="${ariaLabel}"><ol><li><a href="${homeHref}">${homeLabel}</a></li><li aria-current="page">${copy.breadcrumb}</li></ol></nav>`;
}

const servicePaths = {
  bjj: { he: '/bjj/', en: '/en/bjj/' },
  boxing: { he: '/boxing/', en: '/en/boxing/' },
  personalBoxing: { he: '/personal-boxing/', en: '/en/personal-boxing/' },
  mma: { he: '/mma/', en: '/en/mma/' }
};

const serviceScheduleTitles = {
  bjj: { he: 'שעות אימוני ג׳יו־ג׳יטסו בקריית מוצקין', en: 'Brazilian Jiu-Jitsu class times in Kiryat Motzkin' },
  boxing: { he: 'שעות אימוני אגרוף בקריית מוצקין', en: 'Boxing class times in Kiryat Motzkin' }
};

function scheduleAnchor(location) {
  return location.scheduleAnchor || `schedule-${location.key}`;
}

function renderMorningBjjInterest(location, language, heading) {
  const interest = location.morningBjjInterest;
  if (!interest) return '';

  const english = language === 'en';
  const title = english ? 'Morning BJJ at Begin Hall' : 'קבוצת בוקר בג׳יו־ג׳יטסו באולם בגין';
  const days = escapeHtml(localized(interest.days, language));
  const time = `<bdi dir="ltr">${escapeHtml(interest.time)}</bdi>`;
  const ages = `<bdi dir="ltr">${interest.minimumAge}+</bdi>`;
  const details = english
    ? `Advance registration for ages ${ages}. Proposed days are ${days}, ${time}. The group will start once ${interest.minimumRegistrations} new participants register.`
    : `הרשמה מוקדמת לגילי ${ages}. הימים המוצעים הם ${days}, ${time}. הקבוצה תיפתח לאחר שיירשמו ${interest.minimumRegistrations} מתאמנים חדשים.`;
  const message = english
    ? 'Hi Shabi, I’m interested in the new morning BJJ group at Begin Hall. My age is ___ and the days that work for me are ___.'
    : 'היי שבי, אשמח להירשם מראש לקבוצת הבוקר בג׳יו־ג׳יטסו באולם בגין. הגיל שלי הוא ___ והימים שמתאימים לי הם ___.';
  const cta = english ? 'Register interest on WhatsApp' : 'להרשמה מוקדמת ב־WhatsApp';

  return `
            <div id="morning-bjj-interest" style="scroll-margin-top: 6rem" tabindex="-1">
              <${heading}>${title}</${heading}>
              <p>${details}</p>
              <div class="actions"><a class="btn alt" data-trial-cta href="${whatsappUrl(message)}">${cta}</a></div>
            </div>`;
}

export function renderServiceSchedule(service, language) {
  const title = serviceScheduleTitles[service];
  if (!title) return '';

  const branchCards = [];
  for (const location of Object.values(locations)) {
    const sessions = location.dayGroups.flatMap(({ label, sessions }) => sessions
      .filter((session) => session.service === service)
      .map((session) => {
        const className = [session.training, session.audience]
          .map((field) => localized(field, language)).filter(Boolean).join(', ');
        return `              <li>${escapeHtml(localized(label, language))}, <bdi dir="ltr">${escapeHtml(session.time)}</bdi> · ${escapeHtml(className)}</li>`;
      }));
    if (!sessions.length) continue;

    const name = localized(location.scheduleName || location.name, language);
    const href = `${generatedPagePath('schedule', language)}#${scheduleAnchor(location)}`;
    branchCards.push(`          <article class="schedule-location schedule-location--${location.accent}">
            <h3><a href="${href}">${escapeHtml(name)}</a></h3>
            <ul>
${sessions.join('\n')}
            </ul>${service === 'bjj' ? renderMorningBjjInterest(location, language, 'h4') : ''}
          </article>`);
  }
  if (!branchCards.length) return '';

  return `    <section class="section" aria-labelledby="service-schedule-title" data-service-schedule>
      <div class="wrap">
        <h2 id="service-schedule-title">${escapeHtml(localized(title, language))}</h2>
        <div class="schedule-locations">
${branchCards.join('\n')}
        </div>
      </div>
    </section>`;
}

function servicePath(session, language) {
  if (!session.service) return '';
  const path = servicePaths[session.service]?.[language];
  if (!path) throw new Error(`Unknown schedule service: ${session.service}`);
  return path;
}

function renderTrainingName(session, language) {
  const label = escapeHtml(localized(session.training, language));
  const path = servicePath(session, language);
  return path ? `<a href="${path}">${label}</a>` : label;
}

function renderScheduleRows(location, language) {
  return location.dayGroups.flatMap((dayGroup) => dayGroup.sessions.map((session) => {
    const audience = localized(session.audience, language);
    return `<tr><th scope="row">${localized(dayGroup.label, language)}</th><td><bdi dir="ltr">${session.time}</bdi></td><td>${renderTrainingName(session, language)}</td><td>${audience || '—'}</td></tr>`;
  })).join('');
}

function renderScheduleTable(location, language, caption, columns) {
  const scrollHint = language === 'en'
    ? 'Scroll sideways or focus the table and use the arrow keys to see all columns.'
    : 'כדי לראות את כל העמודות, גללו לצדדים או עברו לטבלה במקלדת והשתמשו בחיצים.';
  return `<p class="table-scroll-hint">${scrollHint}</p><div class="schedule-table-wrap" tabindex="0" role="region" aria-label="${escapeHtml(caption)}"><table class="schedule-table"><caption>${caption}</caption><thead><tr><th scope="col">${columns[0]}</th><th scope="col">${columns[1]}</th><th scope="col">${columns[2]}</th><th scope="col">${columns[3]}</th></tr></thead><tbody>${renderScheduleRows(location, language)}</tbody></table></div>`;
}

function scheduleItemList(language) {
  const itemListElement = [];
  let position = 1;
  for (const location of Object.values(locations)) {
    for (const dayGroup of location.dayGroups) {
      for (const session of dayGroup.sessions) {
        const audience = localized(session.audience, language);
        const trainingName = [
          localized(dayGroup.label, language),
          session.time,
          localized(session.training, language),
          audience
        ].filter(Boolean).join(' — ');
        itemListElement.push({
          '@type': 'ListItem',
          position,
          item: {
            '@type': 'Thing',
            name: trainingName,
            ...(servicePath(session, language) ? { url: `${productionOrigin}${servicePath(session, language)}` } : {}),
            ...(session.service === 'personalBoxing' ? {
              description: language === 'en' ? 'Neve Ganim studio in Kiryat Motzkin. Directions on booking.' : 'סטודיו בנווה גנים, קריית מוצקין. פרטי הגעה בתיאום מראש.'
            } : {
              description: `${localized(location.name, language)} — ${localized(location.address, language)}`,
              location: { '@id': location.schemaId }
            }),
            provider: { '@id': business.schemaId }
          }
        });
        position += 1;
      }
    }
  }
  return {
    '@type': 'ItemList',
    '@id': `${productionOrigin}/${language === 'en' ? 'en/' : ''}schedule/#timetable`,
    name: language === 'en' ? 'Lucky Roll13 Training Schedule' : 'מערכת שעות האימונים של Lucky Roll13',
    itemListElement
  };
}

function webPageSchema(pageKey, language, copy) {
  const path = generatedPagePath(pageKey, language);
  const pageUrl = productionOrigin + path;
  const about = pageKey === 'schedule'
    ? [{ '@id': business.schemaId }, { '@id': locations.goshenKiryatMotzkin.schemaId }]
    : { '@id': locations.goshenKiryatMotzkin.schemaId };
  const result = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: copy.title,
    description: copy.description,
    inLanguage: language === 'en' ? 'en-US' : 'he-IL',
    about
  };
  result.mainEntity = pageKey === 'schedule'
    ? { '@id': `${pageUrl}#timetable` }
    : { '@id': locations.goshenKiryatMotzkin.schemaId };
  return result;
}

function breadcrumbSchema(pageKey, language, copy) {
  const homeUrl = `${productionOrigin}${language === 'en' ? '/en/' : '/'}`;
  const pagePath = generatedPagePath(pageKey, language);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${productionOrigin}${pagePath}#breadcrumbs`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Lucky Roll13', item: homeUrl },
      { '@type': 'ListItem', position: 2, name: copy.breadcrumb, item: `${productionOrigin}${pagePath}` }
    ]
  };
}

function faqSchema(language, faq) {
  const pagePath = generatedPagePath('goshen', language);
  return {
    '@type': 'FAQPage',
    '@id': `${productionOrigin}${pagePath}#faq`,
    mainEntity: faq.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer }
    }))
  };
}

function goshenServiceSchemas(language) {
  const english = language === 'en';
  const pageUrl = `${productionOrigin}${generatedPagePath('goshen', language)}`;
  const location = locations.goshenKiryatMotzkin;
  return location.dayGroups.flatMap((group) => group.sessions.map((session) => {
    const training = localized(session.training, language);
    const audience = localized(session.audience, language);
    const ageRange = audience.match(/(\d+)–(\d+)/);
    return {
      '@type': 'Service',
      '@id': `${pageUrl}#${session.id}`,
      name: english ? `${training} – ${audience} at Matnas Goshen` : `${training} – ${audience} במתנ״ס גושן`,
      serviceType: training,
      url: `${pageUrl}#${session.id}`,
      provider: { '@id': location.schemaId },
      availableChannel: [
        { '@type': 'ServiceChannel', serviceLocation: { '@id': location.schemaId } }
      ],
      areaServed: { '@id': location.schemaId },
      audience: ageRange
        ? { '@type': 'PeopleAudience', audienceType: audience, suggestedMinAge: Number(ageRange[1]), suggestedMaxAge: Number(ageRange[2]) }
        : { '@type': 'Audience', audienceType: audience },
      description: pageCopy.goshen[language].services.find((service) => service.id === session.id).text
    };
  }));
}

const goshenStyles = `\n  <style>
    .goshen-hero {padding:22px 0 44px}
    .goshen-intro {display:grid;grid-template-columns:1.12fr 1fr;gap:clamp(24px,4vw,54px);align-items:center;margin-top:22px}
    .goshen-intro h1 {font-size:clamp(36px,4vw,56px);line-height:1.12;text-wrap:balance}
    .goshen-intro img {display:block;width:100%;height:auto;border-radius:16px}
    .goshen-intro .lead {margin:0 0 12px;color:#e2e8ef}
    .goshen-intro .actions {margin-top:18px}
    .goshen-choices {padding:46px 0 26px;scroll-margin-top:76px}
    .goshen-choices .location-service {display:flex;flex-direction:column;align-items:flex-start;scroll-margin-top:88px;min-width:0}
    .goshen-choices h3 {font-size:22px;line-height:1.24;margin-bottom:6px}
    .goshen-choices .time {color:var(--blue);font-weight:bold;font-size:22px}
    .goshen-choices p {margin:8px 0 18px}
    .goshen-choices .learn {margin-top:auto;text-underline-offset:4px;padding-bottom:16px}
    .goshen-choices .btn {align-self:stretch;font-size:16px;padding:12px 10px;text-align:center}
    .goshen-choices .btn + .btn {margin-top:8px}
    .goshen-choices ~ .section {padding-block:36px}
    .goshen-choices ~ .section h2 {margin-top:0}
    .goshen-files {display:flex;gap:18px 26px;flex-wrap:wrap;margin-top:20px;text-underline-offset:4px}
    @media(max-width:920px){.goshen-intro,.goshen-choices .location-services {grid-template-columns:1fr}
      .goshen-intro img {max-height:320px;object-fit:cover;object-position:center 42%}
      .goshen-hero {padding:0 0 24px}.goshen-choices{padding-top:30px}
      .goshen-choices .location-service{padding:20px}
      .goshen-choices ~ .section{padding-block:24px}}
  </style>`;

function renderHead(pageKey, language, copy, graph, assetVersions) {
  const english = language === 'en';
  const hePath = generatedPagePath(pageKey, 'he');
  const enPath = generatedPagePath(pageKey, 'en');
  const canonicalPath = english ? enPath : hePath;
  const canonicalUrl = productionOrigin + canonicalPath;
  const shareImage = productionOrigin + (pageKey === 'goshen' ? '/assets/images/community-1200.webp' : '/assets/images/hero.webp');
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(copy.title)}</title>
  <meta name="description" content="${escapeHtml(copy.description)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="he" href="${productionOrigin + hePath}">
  <link rel="alternate" hreflang="en" href="${productionOrigin + enPath}">
  <link rel="alternate" hreflang="x-default" href="${productionOrigin + hePath}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${english ? 'en_US' : 'he_IL'}">
  <meta property="og:site_name" content="Lucky Roll13">
  <meta property="og:title" content="${escapeHtml(copy.title)}">
  <meta property="og:description" content="${escapeHtml(copy.description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${shareImage}">
  <meta property="og:image:alt" content="${escapeHtml(english ? 'Training at Lucky Roll13' : 'אימון ב־Lucky Roll13')}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(copy.title)}">
  <meta name="twitter:description" content="${escapeHtml(copy.description)}">
  <meta name="twitter:image" content="${shareImage}">
  <link rel="icon" href="/assets/logo.png">
  <link rel="stylesheet" href="/assets/style.css?v=${assetVersions.style}">${pageKey === 'schedule' ? '\n  <link rel="stylesheet" href="/assets/schedule.css">' : ''}
  ${schemaScript(graph)}${pageKey === 'goshen' ? goshenStyles : ''}
  <script defer src="/assets/tracking.js?v=${assetVersions.tracking}"></script>
  <script defer src="/assets/site.js?v=${assetVersions.script}"></script>
</head>`;
}

function renderSchedulePage(language) {
  const copy = pageCopy.schedule[language];
  const locationSections = Object.values(locations).map((location) => {
    const name = localized(location.scheduleName || location.name, language);
    const anchor = scheduleAnchor(location);
    return `<article class="schedule-location schedule-location--${location.accent}" aria-labelledby="${anchor}"><h2 id="${anchor}">${name}</h2><address><strong>${copy.addressLabel}:</strong> ${localized(location.address, language)}</address><div class="actions"><a class="btn alt" href="${escapeHtml(location.mapUrl)}" aria-label="${copy.directions} — ${escapeHtml(name)}" target="_blank" rel="noopener">${copy.directions}</a><a class="btn alt" href="${escapeHtml(location.wazeUrl)}" aria-label="${copy.waze} — ${escapeHtml(name)}" target="_blank" rel="noopener">${copy.waze}</a><a class="btn alt" href="${localized(location.route, language)}" aria-label="${copy.locationDetails} — ${escapeHtml(name)}">${copy.locationDetails}</a></div>${renderScheduleTable(location, language, copy.tableCaption(name), copy.columns)}${renderMorningBjjInterest(location, language, 'h3')}</article>`;
  }).join('\n');
  return `<main id="main">
  <section class="page-hero schedule-hero">
    <div class="wrap">
      ${renderBreadcrumbs('schedule', language)}
      <div class="eyebrow">${copy.eyebrow}</div>
      <h1>${copy.h1}</h1>
      <p class="lead">${copy.intro}</p>
      <p class="schedule-updated">${copy.lastUpdatedLabel}: <time datetime="${scheduleLastUpdated.iso}">${localized(scheduleLastUpdated, language)}</time></p>
      <div class="actions"><a class="btn" data-trial-cta href="${whatsappUrl(copy.whatsapp)}">${copy.cta}</a></div>
    </div>
  </section>
  <section class="section"><div class="wrap schedule-locations">${locationSections}</div></section>
  <section class="section"><div class="wrap content"><p>${copy.note}</p><div class="actions"><a class="btn" data-trial-cta href="${whatsappUrl(copy.whatsapp)}">${copy.cta}</a></div></div></section>
</main>`;
}

function renderGoshenPage(language) {
  const copy = pageCopy.goshen[language];
  const location = locations.goshenKiryatMotzkin;
  const base = language === 'en' ? '/en/' : '/';
  const schedulePath = `${base}schedule/#schedule-goshenKiryatMotzkin`;
  const callLabel = language === 'en' ? 'Call Shabi' : 'התקשרו לשבי';
  const callLink = `<a class="btn alt" href="tel:${business.schemaPhone}">${callLabel} · <bdi dir="ltr">${business.displayPhone}</bdi></a>`;
  const services = location.dayGroups.flatMap((group) => group.sessions.map(({ id, time }) => {
    const service = copy.services.find((item) => item.id === id);
    const message = service.whatsapp.replace('{start}', time.split('–')[0]);
    return `<article class="location-service" id="${id}">
          <h3>${service.title}</h3>
          <bdi dir="ltr" class="time">${time}</bdi>
          <p>${service.text}</p>
          <a class="learn" href="${service.href}">${service.linkLabel}</a>
          <a class="btn" data-trial-cta href="${whatsappUrl(message)}">${service.cta}</a>${id === 'kids-mma' ? `
          ${callLink}` : ''}
        </article>`;
  })).join('\n        ');
  const faqs = copy.faq.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('');
  const main = `<main id="main">
  <section class="page-hero goshen-hero">
    <div class="wrap">
      ${renderBreadcrumbs('goshen', language)}
      <div class="goshen-intro">
        <div>
          <div class="eyebrow">${copy.eyebrow}</div>
          <h1>${copy.h1}</h1>
          <p class="lead">${copy.intro}</p>
          <a href="${base}about/">${copy.aboutLabel}</a>
          <div class="actions">
            <a class="btn" data-location-choice href="#groups">${copy.groupLabel}</a>
            <a class="btn alt" href="#directions">${copy.navLabel}</a>
          </div>
        </div>
        <img src="/assets/images/community-1200.webp" srcset="/assets/images/community-720.webp 720w, /assets/images/community-1200.webp 1200w" sizes="(max-width:920px) 96vw, 520px" width="1200" height="800" fetchpriority="high" alt="${copy.photoAlt}">
      </div>
    </div>
  </section>
  <section class="section goshen-choices" id="groups" aria-labelledby="choose-title">
    <div class="wrap">
      <h2 id="choose-title">${copy.servicesTitle}</h2>
      <p class="lead">${copy.localIntro}</p>
      <div class="grid location-services">
        ${services}
      </div>
    </div>
  </section>
  <section class="section" id="directions" style="scroll-margin-top:80px"><div class="wrap contact"><h2>${copy.addressTitle}</h2><p><strong>${copy.addressLabel}:</strong> ${localized(location.address, language)}</p><div class="actions"><a class="btn" href="${escapeHtml(location.mapUrl)}" target="_blank" rel="noopener">${copy.directions}</a><a class="btn alt" href="${escapeHtml(location.wazeUrl)}" target="_blank" rel="noopener">${copy.waze}</a><a class="btn alt" href="tel:${business.schemaPhone}"><bdi dir="ltr">${business.displayPhone}</bdi></a></div></div></section>
  <section class="section" aria-labelledby="goshen-schedule-title"><div class="wrap"><div class="schedule-location schedule-location--goshen"><h2 id="goshen-schedule-title">${copy.scheduleTitle}</h2>${renderScheduleTable(location, language, copy.tableCaption, copy.columns)}<div class="actions"><a class="btn alt" href="${schedulePath}">${copy.scheduleLink}</a></div><div class="goshen-files">
        <a href="/assets/goshen/LuckyRoll13-Goshen.pdf" download>${copy.pdfLabel}</a>
        <a href="/assets/goshen/LuckyRoll13-Goshen.jpg" download>${copy.jpgLabel}</a>
      </div></div></div></section>
  <section class="section faq" aria-labelledby="goshen-faq-title"><div class="wrap content"><div class="eyebrow">${copy.faqEyebrow}</div><h2 id="goshen-faq-title">${copy.faqTitle}</h2>${faqs}</div></section>
  <section class="section"><div class="wrap contact"><h2>${copy.ctaTitle}</h2><p>${copy.ctaText}</p><div class="actions"><a class="btn" data-trial-cta href="${whatsappUrl(copy.whatsapp)}">${copy.cta}</a><a class="btn alt" href="tel:${business.schemaPhone}"><bdi dir="ltr">${business.displayPhone}</bdi></a></div></div></section>
</main>`;
  if (language !== 'he') return main;
  // Isolate number ranges in Hebrew text, leaving existing time cells and attributes intact.
  return main.replace(/<bdi\b[^>]*>[\s\S]*?<\/bdi>|<[^>]+>|[^<]+/g, (part) =>
    part.startsWith('<') ? part : part.replace(/\b(?:\d\d:\d\d|\d{1,2})–(?:\d\d:\d\d|\d{1,2})\b/g, '<bdi dir="ltr">$&</bdi>'));
}

export function renderSharedFooter(language) {
  const english = language === 'en';
  const motzkin = locations.kiryatMotzkin;
  const goshen = locations.goshenKiryatMotzkin;
  const schedulePath = english ? '/en/schedule/' : '/schedule/';
  const contactPath = english ? '/en/contact/' : '/contact/';
  const accessibilityPath = english ? '/en/accessibility/' : '/accessibility/';
  return `<footer class="footer"><div class="wrap footer-row">
  <div><strong>${business.name}</strong><br>${english ? 'Training for children and adults in Kiryat Motzkin and the Krayot' : 'אימונים לילדים ולבוגרים בקריית מוצקין והקריות'}<br><a href="${business.facebook}" target="_blank" rel="noopener">Facebook</a> · <a href="${business.instagram}" target="_blank" rel="noopener">Instagram</a></div>
  <div><strong><a href="${localized(motzkin.route, language)}">${localized(motzkin.name, language)}</a></strong><br>${localized(motzkin.address, language)}<br><a href="${escapeHtml(motzkin.mapUrl)}" aria-label="Google Maps — ${escapeHtml(localized(motzkin.name, language))}" target="_blank" rel="noopener">Google Maps</a> · <a href="${escapeHtml(motzkin.wazeUrl)}" aria-label="Waze — ${escapeHtml(localized(motzkin.name, language))}" target="_blank" rel="noopener">Waze</a></div>
  <div><strong><a href="${localized(goshen.route, language)}">${localized(goshen.name, language)}</a></strong><br>${localized(goshen.address, language)}<br><a href="${escapeHtml(goshen.mapUrl)}" aria-label="Google Maps — ${escapeHtml(localized(goshen.name, language))}" target="_blank" rel="noopener">Google Maps</a> · <a href="${escapeHtml(goshen.wazeUrl)}" aria-label="Waze — ${escapeHtml(localized(goshen.name, language))}" target="_blank" rel="noopener">Waze</a></div>
  <div><a href="tel:${business.schemaPhone}"><bdi dir="ltr">${business.displayPhone}</bdi></a><br><a href="mailto:${business.email}"><bdi dir="ltr">${business.email}</bdi></a><br><a href="${schedulePath}">${english ? 'Training Schedule' : 'מערכת שעות'}</a> · <a href="${contactPath}">${english ? 'Contact' : 'צור קשר'}</a><br><a href="${accessibilityPath}">${english ? 'Accessibility Statement' : 'הצהרת נגישות'}</a> · <a href="${contactPath}#privacy">${english ? 'Privacy' : 'פרטיות'}</a></div>
</div></footer>`;
}

export function renderGeneratedPage(pageKey, language, { header, footer, assetVersions }) {
  const copy = pageCopy[pageKey][language];
  const graph = pageKey === 'schedule'
    ? [businessSchema(language), goshenActivityLocationSchema(language), webPageSchema(pageKey, language, copy), breadcrumbSchema(pageKey, language, copy), scheduleItemList(language)]
    : [businessSchema(language), { ...goshenActivityLocationSchema(language), image: productionOrigin + '/assets/images/community-1200.webp', description: copy.description }, ...goshenServiceSchemas(language), webPageSchema(pageKey, language, copy), breadcrumbSchema(pageKey, language, copy), faqSchema(language, copy.faq)];
  const main = pageKey === 'schedule' ? renderSchedulePage(language) : renderGoshenPage(language);
  const mobileLabel = language === 'en' ? 'Send us a WhatsApp message' : 'שלחו הודעה ב־WhatsApp';
  return `<!doctype html>
<html lang="${language}" dir="${language === 'en' ? 'ltr' : 'rtl'}">
${renderHead(pageKey, language, copy, graph, assetVersions)}
<body>
  <a class="skip" href="#main">${language === 'en' ? 'Skip to content' : 'דלגו לתוכן'}</a>
  ${header}
  ${main}
  ${footer}
  <a class="mobile-wa" data-trial-cta href="${whatsappUrl(copy.whatsapp)}">${mobileLabel}</a>
</body>
</html>`;
}
