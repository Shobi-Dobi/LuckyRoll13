const productionOrigin = 'https://luckyroll13.com';

const image = (path, type, width, height, heAlt, enAlt) => ({
  url: `${productionOrigin}${path}`,
  type,
  width,
  height,
  alt: { he: heAlt, en: enAlt }
});

// One source of truth for social previews. Landscape images are preferred when
// the site already has a suitable, page-relevant asset.
export const socialImageByRoute = {
  home: image(
    '/assets/images/bjj-hero-1600.webp',
    'image/webp',
    1600,
    1066,
    'צוות Lucky Roll13 באולם האימונים',
    'The Lucky Roll13 team at the training gym'
  ),
  'personal-boxing': image(
    '/assets/images/boxing-hero-1200.webp',
    'image/webp',
    1200,
    1403,
    'תרגול מרחק ותזמון באימון אגרוף של Lucky Roll13',
    'Practising range and timing during a Lucky Roll13 boxing session'
  ),
  boxing: image(
    '/assets/images/boxing-hero.jpeg',
    'image/jpeg',
    1206,
    1410,
    'אימון אגרוף ב־Lucky Roll13',
    'Boxing training at Lucky Roll13'
  ),
  'women-boxing': image(
    '/assets/images/women-boxing-social-20261021.jpg',
    'image/jpeg',
    1200,
    630,
    'אימון אגרוף אישי לנשים ב־Lucky Roll13',
    "Women's Boxing training at Lucky Roll13"
  ),
  bjj: image(
    '/assets/images/bjj-feature.webp',
    'image/webp',
    2048,
    1365,
    'אימון ג׳יו־ג׳יטסו BJJ ב־Lucky Roll13',
    'Brazilian Jiu-Jitsu training at Lucky Roll13'
  ),
  kids: image(
    '/assets/images/kids-hero-1600.webp',
    'image/webp',
    1600,
    1066,
    'ילדים באימון אומנויות לחימה ב־Lucky Roll13',
    'Kids martial arts training at Lucky Roll13'
  ),
  mma: image(
    '/assets/images/mma-event-team-colors-720.webp',
    'image/webp',
    720,
    900,
    'מתחרה במדי נבחרת Lucky Roll13 בזירת MMA, במבט מבעד לרשת',
    'A Lucky Roll13 team member in the MMA cage, seen through the fence'
  ),
  adults: image(
    '/assets/images/bar-sarusi-coach.webp',
    'image/webp',
    1280,
    1600,
    'אימון אישי באגרוף ב־Lucky Roll13',
    'Personal Boxing training at Lucky Roll13'
  ),
  about: image(
    '/assets/images/bjj-hero-1600.webp',
    'image/webp',
    1600,
    1066,
    'צוות וקהילת Lucky Roll13',
    'The Lucky Roll13 team and community'
  ),
  collaborations: image(
    '/assets/images/collab-group-certificate-1200.webp',
    'image/webp',
    1200,
    800,
    'מאמנים ומתאמנים באירוע ג׳יו־ג׳יטסו מקצועי',
    'Coaches and athletes at a professional Jiu-Jitsu event'
  ),
  events: image(
    '/assets/images/javier-zaruski-jiu-jitsu-seminar-group-1280.webp',
    'image/webp',
    1280,
    714,
    'משתתפי סמינר Javier Zaruski בישראל',
    'Participants at the Javier Zaruski seminar in Israel'
  ),
  'javier-zaruski-seminar': image(
    '/assets/images/javier-zaruski-jiu-jitsu-seminar-group-1280.webp',
    'image/webp',
    1280,
    714,
    'משתתפי סמינר Javier Zaruski בישראל',
    'Participants at the Javier Zaruski seminar in Israel'
  ),
  'kiryat-motzkin': image(
    '/assets/images/bjj-hero-1600.webp',
    'image/webp',
    1600,
    1066,
    'צוות Lucky Roll13 באולם האימונים',
    'The Lucky Roll13 team at the training gym'
  ),
  goshen: image(
    '/assets/images/community-1200.webp',
    'image/webp',
    1200,
    800,
    'קהילת הג׳יו־ג׳יטסו של Lucky Roll13',
    'The Lucky Roll13 Brazilian Jiu-Jitsu community'
  ),
  schedule: image(
    '/assets/images/bjj-hero-1600.webp',
    'image/webp',
    1600,
    1066,
    'צוות Lucky Roll13 באולם האימונים',
    'The Lucky Roll13 team at the training gym'
  ),
  contact: image(
    '/assets/images/bjj-hero-1600.webp',
    'image/webp',
    1600,
    1066,
    'צוות Lucky Roll13 באולם האימונים',
    'The Lucky Roll13 team at the training gym'
  ),
  accessibility: image(
    '/assets/images/bjj-hero-1600.webp',
    'image/webp',
    1600,
    1066,
    'צוות Lucky Roll13 באולם האימונים',
    'The Lucky Roll13 team at the training gym'
  ),
  guide: image(
    '/assets/images/community-1200.webp',
    'image/webp',
    1200,
    800,
    'מתאמנים בקהילת Lucky Roll13',
    'Members of the Lucky Roll13 training community'
  )
};

// Route-specific overrides for concise, accurate search snippets.
export const pageMetadataOverrides = {
  home: {
    he: {
      description: 'שני סניפי אומנויות לחימה בקריית מוצקין: נווה גנים במנחם בגין 26 ומתנ״ס גושן בקק״ל 23א׳. אגרוף, BJJ, MMA, ילדים ואימונים אישיים.'
    },
    en: {
      description: "Lucky Roll13 offers Boxing, BJJ, kids' MMA and personal training at Neve Ganim and Matnas Goshen in Kiryat Motzkin, serving the Krayot."
    }
  },
  adults: {
    he: {
      title: 'אימונים אישיים באגרוף ו־BJJ בקריית מוצקין | Lucky Roll13'
    },
    en: {
      title: 'Personal Boxing & BJJ in Kiryat Motzkin | Lucky Roll13'
    }
  },
  boxing: {
    he: {
      description: 'אגרוף קלאסי לנערים ולבוגרים בקריית מוצקין. אימון קבוצתי באולם בגין בימי ראשון ורביעי, 19:30–20:30, ואימונים אישיים בתיאום מראש.'
    },
    en: {
      description: 'Classic boxing for teens and adults in Kiryat Motzkin. Group classes at Begin Hall on Sundays and Wednesdays, plus personal coaching by appointment.'
    }
  },
  bjj: {
    he: {
      description: 'ג׳יו־ג׳יטסו בקריית מוצקין: קבוצות לילדים באולם בגין ובמתנ״ס גושן. קבוצת הערב לבוגרים בגושן בימי שני וחמישי, 18:30–19:30.'
    },
    en: {
      description: 'Brazilian Jiu-Jitsu in Kiryat Motzkin. Kids train at Begin Hall and Goshen. Adult evening BJJ meets at Goshen on Mondays and Thursdays, 18:30–19:30.'
    }
  },
  'women-boxing': {
    he: {
      title: 'אגרוף אישי לנשים בקריית מוצקין | Lucky Roll13',
      description: 'אימון אגרוף אישי לנשים עם שבי שילון בסטודיו בנווה גנים, קריית מוצקין. ראשון עד שישי 07:00–14:30 בתיאום מראש, לחיזוק הביטחון העצמי ופיתוח היכולת.'
    },
    en: {
      title: "Personal Boxing for Women in Kiryat Motzkin | Lucky Roll13",
      description: "Private boxing for women with Shabi Shilon at the Neve Ganim studio in Kiryat Motzkin. Sunday–Friday, 07:00–14:30 by appointment."
    }
  },
  kids: {
    he: {
      description: 'אימוני ג׳יו־ג׳יטסו ו־MMA לילדים בקריית מוצקין והקריות, בשני סניפים וקבוצות לפי גיל, עם דגש על ביטחון עצמי, משמעת, כושר וטכניקה.'
    },
    en: {
      title: 'Kids Martial Arts in Kiryat Motzkin | Lucky Roll13',
      description: "Kids' Brazilian Jiu-Jitsu and MMA at Begin Hall and Matnas Goshen in Kiryat Motzkin. See age groups and class times for both locations."
    }
  },
  'kiryat-motzkin': {
    he: {
      title: 'אומנויות לחימה בקריית מוצקין | Lucky Roll13'
    },
    en: {
      title: 'Martial Arts in Neve Ganim, Kiryat Motzkin | Lucky Roll13',
      description: 'MMA for ages 8–14 on Tuesdays and Fridays at Begin Hall, 26 Menachem Begin St., Kiryat Motzkin. The branch also offers boxing and Brazilian Jiu-Jitsu.'
    }
  },
  goshen: {
    he: {
      title: 'ג׳יו־ג׳יטסו ו־MMA במתנ״ס גושן, קריית מוצקין | Lucky Roll13'
    },
    en: {
      title: 'BJJ & MMA at Matnas Goshen, Kiryat Motzkin | Lucky Roll13'
    }
  },
  schedule: {
    en: {
      description: 'Current Lucky Roll13 timetable for children and adults at Neve Ganim and Matnas Goshen, our two martial arts locations in Kiryat Motzkin.'
    }
  },
  contact: {
    en: {
      description: 'Book a trial class at Lucky Roll13 and get details about martial arts training at our Neve Ganim and Matnas Goshen locations in Kiryat Motzkin.'
    }
  },
  guide: {
    he: {
      title: 'איך לבחור אומנות לחימה בקריות? | Lucky Roll13'
    },
    en: {
      title: 'Which Martial Art Is Right for Me in Krayot? | Lucky Roll13',
      description: "Compare Boxing, BJJ, kids' MMA, Women's Boxing, kids' classes and personal training in Krayot by age, goal and training style."
    }
  }
};
