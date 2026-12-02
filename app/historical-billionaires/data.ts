
export type HistoricalBillionaire = {
  slug: string;
  name: string;
  nativeName: string;
  born: string;
  died: string;
  ageAtDeath: number;
  nationality: string;
  nationalityFa: string;
  company: string;
  companyFa: string;
  epithet: string;
  epithetFa: string;
  imageUrl: string;
  imageAlt: string;
  imageCredit: string;
  imageCreditUrl: string;
  summary: string;
  summaryFa: string;
  legacy: string[];
  legacyFa: string[];
  timeline: {
    date: string;
    title: string;
    titleFa: string;
    description: string;
    descriptionFa: string;
  }[];
  sources: {
    label: string;
    labelFa: string;
    url: string;
  }[];
};

export const historicalBillionaires: HistoricalBillionaire[] = [
  {
    slug: "warren-buffett",
    name: "Warren Buffett",
    nativeName: "وارن بافت",
    born: "1930-08-30",
    died: "2026-12-01",
    ageAtDeath: 96,
    nationality: "American",
    nationalityFa: "آمریکایی",
    company: "Berkshire Hathaway",
    companyFa: "برکشایر هاتاوی",
    epithet: "The Oracle of Omaha",
    epithetFa: "پیشگوی اوماها",

    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Warren_Buffett_in_2010.jpg",
    imageAlt: "Warren Buffett",
    imageCredit: "Wikimedia Commons / Public Domain",
    imageCreditUrl:
      "https://commons.wikimedia.org/wiki/File:Warren_Buffett_in_2010.jpg",

    summary:
      "Warren Buffett was one of the most influential investors in modern financial history. His long-term investment philosophy and leadership at Berkshire Hathaway influenced generations of investors.",

    summaryFa:
      "وارن بافت از تأثیرگذارترین سرمایه‌گذاران تاریخ مالی معاصر بود. نگاه بلندمدت به سرمایه‌گذاری و مدیریت او در شرکت برکشایر هاتاوی بر نسل‌های مختلف سرمایه‌گذاران تأثیر گذاشت.",

    legacy: [
      "Transformed Berkshire Hathaway into a major diversified holding company.",
      "Popularized long-term value investing.",
      "Encouraged responsible philanthropy.",
      "Built one of the most influential investment organizations in history."
    ],

    legacyFa: [
      "برکشایر هاتاوی را به یک هلدینگ بزرگ و متنوع تبدیل کرد.",
      "به گسترش سرمایه‌گذاری ارزشی و بلندمدت کمک کرد.",
      "از فعالیت‌های بشردوستانه و کمک‌های خیریه حمایت کرد.",
      "یکی از تأثیرگذارترین مجموعه‌های سرمایه‌گذاری جهان را هدایت کرد."
    ],

    timeline: [
      {
        date: "1930",
        title: "Birth",
        titleFa: "تولد",
        description: "Born in Omaha, Nebraska, United States.",
        descriptionFa:
          "در شهر اوماها، ایالت نبراسکا، ایالات متحده متولد شد."
      },
      {
        date: "1965",
        title: "Berkshire Hathaway",
        titleFa: "برکشایر هاتاوی",
        description: "Took control of Berkshire Hathaway.",
        descriptionFa:
          "کنترل شرکت برکشایر هاتاوی را به دست گرفت."
      },
      {
        date: "2006",
        title: "Philanthropy",
        titleFa: "فعالیت‌های خیریه",
        description:
          "Announced plans for substantial charitable donations.",
        descriptionFa:
          "برنامه خود برای اختصاص بخش بزرگی از ثروتش به امور خیریه را اعلام کرد."
      },
      {
        date: "2010",
        title: "Giving Pledge",
        titleFa: "پیمان بخشش",
        description: "Helped launch the Giving Pledge.",
        descriptionFa:
          "در راه‌اندازی ابتکار پیمان بخشش برای تشویق ثروتمندان به امور خیریه نقش داشت."
      },
      {
        date: "2025",
        title: "CEO succession",
        titleFa: "جانشینی مدیرعامل",
        description:
          "Greg Abel succeeded him as Berkshire Hathaway CEO.",
        descriptionFa:
          "گرگ ایبل مسئولیت مدیرعاملی برکشایر هاتاوی را بر عهده گرفت."
      },
      {
        date: "2026",
        title: "Historical legacy",
        titleFa: "ثبت میراث تاریخی",
        description:
          "Econova historical archive records his life and legacy.",
        descriptionFa:
          "آرشیو تاریخی اکونوا زندگی و میراث اقتصادی او را ثبت می‌کند."
      }
    ],

    sources: [
      {
        label: "Berkshire Hathaway",
        labelFa: "وب‌سایت رسمی برکشایر هاتاوی",
        url: "https://www.berkshirehathaway.com/"
      },
      {
        label: "Annual Reports",
        labelFa: "گزارش‌های سالانه برکشایر هاتاوی",
        url: "https://www.berkshirehathaway.com/reports.html"
      },
      {
        label: "Photo License",
        labelFa: "منبع و مجوز تصویر",
        url:
          "https://commons.wikimedia.org/wiki/File:Warren_Buffett_in_2010.jpg"
      }
    ]
  }
];

export function getHistoricalBillionaire(slug: string) {
  return historicalBillionaires.find(
    (person) => person.slug === slug
  );
}
