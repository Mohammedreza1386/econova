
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

  investments: {
    year: string;
    name: string;
    nameFa: string;
    description: string;
    descriptionFa: string;
  }[];

  philanthropy: {
    year: string;
    title: string;
    titleFa: string;
    description: string;
    descriptionFa: string;
  }[];

  wealthJourney: {
    year: string;
    title: string;
    titleFa: string;
    description: string;
    descriptionFa: string;
  }[];

  wealthHistory: {
    year: string;
    valueUsdBillions: number;
    basis: string;
    basisFa: string;
    sourceLabel: string;
    sourceUrl: string;
  }[];

  econovaRankHistory: {
    year: string;
    rank: number | null;
    netWorthBillions: number | null;
    recordedAt: string | null;
    noteFa: string;
  }[];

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
      "وارن بافت یکی از تأثیرگذارترین سرمایه‌گذاران تاریخ مالی معاصر بود. فلسفه سرمایه‌گذاری بلندمدت و مدیریت او در برکشایر هاتاوی، نسل‌های مختلف سرمایه‌گذاران را تحت تأثیر قرار داد.",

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

    investments: [
      {
        year: "1972",
        name: "See's Candies",
        nameFa: "شرکت شکلات‌سازی سیز کندیز",
        description:
          "Berkshire Hathaway acquired See's Candies. The business became an important example of Buffett's interest in companies with strong brands and customer loyalty.",
        descriptionFa:
          "برکشایر هاتاوی شرکت سیز کندیز را خریداری کرد. این معامله نمونه مهمی از توجه بافت به کسب‌وکارهای دارای برند قدرتمند و وفاداری مشتریان بود."
      },
      {
        year: "1988–1989",
        name: "The Coca-Cola Company",
        nameFa: "شرکت کوکاکولا",
        description:
          "Berkshire Hathaway purchased a major position in Coca-Cola, which became one of its best-known long-term investments.",
        descriptionFa:
          "برکشایر هاتاوی سهام قابل‌توجهی از کوکاکولا خریداری کرد. این شرکت به یکی از شناخته‌شده‌ترین سرمایه‌گذاری‌های بلندمدت بافت تبدیل شد."
      },
      {
        year: "1990s",
        name: "American Express",
        nameFa: "آمریکن اکسپرس",
        description:
          "Buffett and Berkshire developed a major long-term investment relationship with the financial services company.",
        descriptionFa:
          "بافت و برکشایر هاتاوی سرمایه‌گذاری بلندمدت و مهمی در شرکت خدمات مالی آمریکن اکسپرس ایجاد کردند."
      },
      {
        year: "1996",
        name: "GEICO",
        nameFa: "شرکت بیمه گیکو",
        description:
          "Berkshire Hathaway completed the acquisition of the remaining shares of GEICO, bringing the insurance company fully under its ownership.",
        descriptionFa:
          "برکشایر هاتاوی خرید سهام باقی‌مانده گیکو را تکمیل کرد و مالکیت کامل این شرکت بیمه را به دست آورد."
      },
      {
        year: "2009–2010",
        name: "BNSF Railway",
        nameFa: "راه‌آهن بی‌ان‌اس‌اف",
        description:
          "Berkshire Hathaway announced and completed its acquisition of the major North American railway company.",
        descriptionFa:
          "برکشایر هاتاوی خرید شرکت بزرگ راه‌آهن آمریکای شمالی را اعلام و تکمیل کرد."
      },
      {
        year: "2016",
        name: "Apple",
        nameFa: "اپل",
        description:
          "Berkshire Hathaway began building a significant investment position in Apple, which later became one of its largest stock investments.",
        descriptionFa:
          "برکشایر هاتاوی ایجاد یک موقعیت سرمایه‌گذاری قابل‌توجه در اپل را آغاز کرد. این سرمایه‌گذاری بعدها به یکی از بزرگ‌ترین دارایی‌های سهامی این مجموعه تبدیل شد."
      }
    ],

    philanthropy: [
      {
        year: "2006",
        title: "Major charitable commitment",
        titleFa: "تعهد بزرگ برای امور خیریه",
        description:
          "Buffett announced a plan to gradually donate the vast majority of his wealth to philanthropic foundations, including the Gates Foundation.",
        descriptionFa:
          "بافت برنامه خود را برای اختصاص تدریجی بخش عمده ثروتش به بنیادهای خیریه، از جمله بنیاد گیتس، اعلام کرد."
      },
      {
        year: "2006–2022",
        title: "Gates Foundation contributions",
        titleFa: "کمک به بنیاد گیتس",
        description:
          "The Gates Foundation reported that Buffett's contributions to the foundation totaled approximately $36 billion through 2022, measured at the value when received.",
        descriptionFa:
          "بنیاد گیتس اعلام کرد که مجموع کمک‌های بافت به این بنیاد تا پایان سال ۲۰۲۲، با محاسبه ارزش دارایی‌ها در زمان دریافت، حدود ۳۶ میلیارد دلار بوده است."
      },
      {
        year: "2006–2021",
        title: "Gates Foundation trustee",
        titleFa: "عضویت در هیئت امنای بنیاد گیتس",
        description:
          "Buffett served as a trustee of the Gates Foundation from 2006 until 2021, when he became trustee emeritus.",
        descriptionFa:
          "بافت از سال ۲۰۰۶ تا ۲۰۲۱ عضو هیئت امنای بنیاد گیتس بود و در سال ۲۰۲۱ عنوان عضو افتخاری هیئت امنا را دریافت کرد."
      },
      {
        year: "2010",
        title: "The Giving Pledge",
        titleFa: "پیمان بخشش",
        description:
          "Buffett joined Bill Gates and Melinda French Gates in encouraging wealthy individuals to commit a substantial part of their wealth to philanthropy.",
        descriptionFa:
          "بافت همراه با بیل گیتس و ملیندا فرنچ گیتس، افراد ثروتمند را به اختصاص بخش قابل‌توجهی از دارایی خود به امور خیریه تشویق کرد."
      }
    ],

    wealthJourney: [
      {
        year: "1950s",
        title: "Early investment years",
        titleFa: "سال‌های آغازین سرمایه‌گذاری",
        description:
          "Buffett developed his investment approach and began building his own investment partnerships.",
        descriptionFa:
          "بافت روش سرمایه‌گذاری خود را توسعه داد و فعالیت حرفه‌ای خود را در قالب مشارکت‌های سرمایه‌گذاری آغاز کرد."
      },
      {
        year: "1965",
        title: "Berkshire Hathaway",
        titleFa: "آغاز دوران برکشایر هاتاوی",
        description:
          "Buffett took control of Berkshire Hathaway and gradually transformed it into an investment holding company.",
        descriptionFa:
          "بافت کنترل برکشایر هاتاوی را به دست گرفت و به‌تدریج آن را به یک شرکت هلدینگ سرمایه‌گذاری تبدیل کرد."
      },
      {
        year: "1970s–1980s",
        title: "Expansion of investments",
        titleFa: "گسترش سرمایه‌گذاری‌ها",
        description:
          "Berkshire expanded its investments in insurance, consumer businesses and publicly traded companies.",
        descriptionFa:
          "برکشایر سرمایه‌گذاری‌های خود را در حوزه بیمه، کسب‌وکارهای مصرفی و شرکت‌های بورسی گسترش داد."
      },
      {
        year: "1990s–2000s",
        title: "Global recognition",
        titleFa: "شناخته‌شدن در سطح جهانی",
        description:
          "Buffett became one of the world's best-known investors as Berkshire grew into a major diversified business group.",
        descriptionFa:
          "با رشد برکشایر به یک مجموعه بزرگ و متنوع اقتصادی، بافت به یکی از شناخته‌شده‌ترین سرمایه‌گذاران جهان تبدیل شد."
      },
      {
        year: "2010s–2020s",
        title: "A lasting investment legacy",
        titleFa: "میراث ماندگار سرمایه‌گذاری",
        description:
          "Berkshire continued to hold major businesses and investments while Buffett became an influential voice on business and financial discipline.",
        descriptionFa:
          "برکشایر به مالکیت کسب‌وکارها و سرمایه‌گذاری‌های بزرگ ادامه داد و بافت به چهره‌ای تأثیرگذار در مباحث مدیریت و انضباط مالی تبدیل شد."
      }
    ],

    wealthHistory: [
      {
        year: "2022",
        valueUsdBillions: 118,
        basis: "Annual wealth estimate",
        basisFa: "برآورد سالانه ثروت",
        sourceLabel: "Forbes Billionaires",
        sourceUrl: "https://www.forbes.com/billionaires/"
      },
      {
        year: "2023",
        valueUsdBillions: 106,
        basis: "Annual wealth estimate",
        basisFa: "برآورد سالانه ثروت",
        sourceLabel: "Forbes Billionaires",
        sourceUrl: "https://www.forbes.com/billionaires/"
      },
      {
        year: "2024",
        valueUsdBillions: 133,
        basis: "Annual wealth estimate",
        basisFa: "برآورد سالانه ثروت",
        sourceLabel: "Forbes Billionaires",
        sourceUrl: "https://www.forbes.com/billionaires/"
      },
      {
        year: "2025",
        valueUsdBillions: 154,
        basis: "Annual wealth estimate",
        basisFa: "برآورد سالانه ثروت",
        sourceLabel: "Forbes Billionaires",
        sourceUrl: "https://www.forbes.com/billionaires/"
      },
      {
        year: "2026",
        valueUsdBillions: 149,
        basis: "Annual wealth estimate",
        basisFa: "برآورد سالانه ثروت",
        sourceLabel: "Forbes Billionaires",
        sourceUrl: "https://www.forbes.com/billionaires/"
      }
    ],

    econovaRankHistory: [
      {
        year: "2022",
        rank: null,
        netWorthBillions: null,
        recordedAt: null,
        noteFa: "داده تاریخی رتبه Econova برای این سال در دسترس نیست."
      },
      {
        year: "2023",
        rank: null,
        netWorthBillions: null,
        recordedAt: null,
        noteFa: "داده تاریخی رتبه Econova برای این سال در دسترس نیست."
      },
      {
        year: "2024",
        rank: null,
        netWorthBillions: null,
        recordedAt: null,
        noteFa: "داده تاریخی رتبه Econova برای این سال در دسترس نیست."
      },
      {
        year: "2025",
        rank: null,
        netWorthBillions: null,
        recordedAt: null,
        noteFa: "داده تاریخی رتبه Econova برای این سال در دسترس نیست."
      },
      {
        year: "2026",
        rank: 8,
        netWorthBillions: 159.48,
        recordedAt: "2026-12-01T21:15:00.279895Z",
        noteFa: "رتبه محاسبه‌شده از آخرین سوابق هم‌زمان میلیاردرهای Econova در زمان حیات وارن بافت."
      }
    ],

    timeline: [
      {
        date: "1930",
        title: "Birth",
        titleFa: "تولد",
        description: "Born in Omaha, Nebraska, United States.",
        descriptionFa: "در شهر اوماها، ایالت نبراسکا، ایالات متحده متولد شد."
      },
      {
        date: "1951",
        title: "Columbia University",
        titleFa: "دانشگاه کلمبیا",
        description:
          "Earned a master's degree in economics from Columbia University.",
        descriptionFa: "مدرک کارشناسی ارشد اقتصاد را از دانشگاه کلمبیا دریافت کرد."
      },
      {
        date: "1965",
        title: "Berkshire Hathaway",
        titleFa: "برکشایر هاتاوی",
        description: "Took control of Berkshire Hathaway.",
        descriptionFa: "کنترل شرکت برکشایر هاتاوی را به دست گرفت."
      },
      {
        date: "1972",
        title: "See's Candies",
        titleFa: "خرید سیز کندیز",
        description: "Berkshire Hathaway acquired See's Candies.",
        descriptionFa: "برکشایر هاتاوی شرکت سیز کندیز را خریداری کرد."
      },
      {
        date: "1988–1989",
        title: "Coca-Cola investment",
        titleFa: "سرمایه‌گذاری در کوکاکولا",
        description: "Berkshire Hathaway built a major position in Coca-Cola.",
        descriptionFa: "برکشایر هاتاوی سرمایه‌گذاری بزرگی در کوکاکولا انجام داد."
      },
      {
        date: "2006",
        title: "Philanthropic commitment",
        titleFa: "تعهد خیریه",
        description: "Announced his major charitable giving commitment.",
        descriptionFa: "تعهد بزرگ خود برای اختصاص بخش عمده ثروت به امور خیریه را اعلام کرد."
      },
      {
        date: "2010",
        title: "Giving Pledge",
        titleFa: "پیمان بخشش",
        description: "Helped launch the Giving Pledge.",
        descriptionFa: "در راه‌اندازی پیمان بخشش نقش داشت."
      },
      {
        date: "2021",
        title: "Gates Foundation",
        titleFa: "بنیاد گیتس",
        description: "Became trustee emeritus of the Gates Foundation.",
        descriptionFa: "عنوان عضو افتخاری هیئت امنای بنیاد گیتس را دریافت کرد."
      },
      {
        date: "September 18, 2026",
        title: "Chairman Emeritus",
        titleFa: "انتقال به جایگاه رئیس بازنشسته هیئت‌مدیره",
        description:
          "Berkshire Hathaway announced that Buffett had become Chairman Emeritus, while remaining a member of the board. Howard G. Buffett became Chairman of the Board.",
        descriptionFa:
          "برکشایر هاتاوی اعلام کرد که وارن بافت به جایگاه رئیس بازنشسته هیئت‌مدیره منتقل شده و همچنان عضو هیئت‌مدیره باقی می‌ماند. هاوارد بافت رئیس هیئت‌مدیره شد."
      },
      {
        date: "November 16, 2026",
        title: "Major charitable share donations",
        titleFa: "اهدای بزرگ سهام به بنیادهای خانوادگی",
        description:
          "Buffett announced the conversion and donation of 6,150 Berkshire Class A shares into 9,225,000 Class B shares for four family foundations.",
        descriptionFa:
          "بافت از تبدیل ۶٬۱۵۰ سهم کلاس A برکشایر به ۹٬۲۲۵٬۰۰۰ سهم کلاس B و اهدای آن‌ها به چهار بنیاد خانوادگی خبر داد."
      },
      {
        date: "December 1, 2026",
        title: "Passing at age 96",
        titleFa: "درگذشت در ۹۶ سالگی",
        description:
          "Berkshire Hathaway officially announced the passing of Warren E. Buffett at the age of 96.",
        descriptionFa:
          "شرکت برکشایر هاتاوی رسماً درگذشت وارن ای. بافت را در سن ۹۶ سالگی اعلام کرد."
      },
      {
        date: "2026",
        title: "Econova Historical Archive",
        titleFa: "ثبت در آرشیو تاریخی اکونوا",
        description:
          "Econova preserves his life story, investment history and economic legacy in its historical archive.",
        descriptionFa:
          "اکونوا زندگی، تاریخچه سرمایه‌گذاری‌ها و میراث اقتصادی او را در آرشیو تاریخی خود ثبت می‌کند."
      }
    ],

    sources: [
      {
        label: "Berkshire Hathaway - Chairman Emeritus Announcement",
        labelFa: "اطلاعیه رسمی انتقال به جایگاه رئیس بازنشسته هیئت‌مدیره",
        url: "https://www.berkshirehathaway.com/news/sep1826.pdf"
      },
      {
        label: "Berkshire Hathaway - November 2026 Share Donations",
        labelFa: "اطلاعیه رسمی اهدای سهام در نوامبر ۲۰۲۶",
        url: "https://www.berkshirehathaway.com/news/nov1626.pdf"
      },
      {
        label: "Berkshire Hathaway - Warren Buffett Passing Announcement",
        labelFa: "اطلاعیه رسمی درگذشت وارن بافت",
        url: "https://www.berkshirehathaway.com/news/dec0126.pdf"
      },
      {
        label: "Berkshire Hathaway",
        labelFa: "وب‌سایت رسمی برکشایر هاتاوی",
        url: "https://www.berkshirehathaway.com/"
      },
      {
        label: "Berkshire Hathaway Annual Reports",
        labelFa: "گزارش‌های سالانه برکشایر هاتاوی",
        url: "https://www.berkshirehathaway.com/reports.html"
      },
      {
        label: "Berkshire Hathaway - Buffett Donations",
        labelFa: "اسناد رسمی کمک‌های خیریه وارن بافت",
        url: "https://www.berkshirehathaway.com/donate/webdonat.html"
      },
      {
        label: "The Giving Pledge - Warren Buffett",
        labelFa: "نامه وارن بافت در پیمان بخشش",
        url: "https://www.givingpledge.org/pledger/warren-buffett/"
      },
      {
        label: "Gates Foundation - Warren Buffett",
        labelFa: "سوابق و کمک‌های بافت در بنیاد گیتس",
        url: "https://www.gatesfoundation.org/about/leadership/warren-buffett"
      },
      {
        label: "The Coca-Cola Company - Warren Buffett",
        labelFa: "تاریخچه سرمایه‌گذاری بافت در کوکاکولا",
        url: "https://www.coca-colacompany.com/media-center/Warren-Buffett-1930-2026"
      },
      {
        label: "Associated Press - Buffett Investments",
        labelFa: "گزارش سرمایه‌گذاری‌های مهم وارن بافت",
        url: "https://apnews.com/article/5abf803e27827908e2b01ec04329e642"
      },
      {
        label: "Forbes - Billionaires",
        labelFa: "فهرست میلیاردرهای فوربز؛ مرجع بررسی برآوردهای سالانه",
        url: "https://www.forbes.com/billionaires/"
      },
      {
        label: "Photo License",
        labelFa: "منبع و مجوز تصویر",
        url: "https://commons.wikimedia.org/wiki/File:Warren_Buffett_in_2010.jpg"
      }
    ]
  }
];

export function getHistoricalBillionaire(slug: string) {
  return historicalBillionaires.find(
    (person) => person.slug === slug
  );
}
