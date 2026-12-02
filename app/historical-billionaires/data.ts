
export type HistoricalBillionaire = {
  slug: string;
  name: string;
  nativeName: string;
  born: string;
  died: string;
  ageAtDeath: number;
  nationality: string;
  company: string;
  epithet: string;
  summary: string;
  legacy: string[];
  timeline: {
    date: string;
    title: string;
    description: string;
  }[];
  sources: {
    label: string;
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
    company: "Berkshire Hathaway",
    epithet: "The Oracle of Omaha",
    summary:
      "Warren Buffett is one of the most influential investors in modern financial history. His long-term investment philosophy, disciplined capital allocation and leadership at Berkshire Hathaway influenced generations of investors.",
    legacy: [
      "Transformed Berkshire Hathaway into a major diversified holding company.",
      "Popularized long-term value investing.",
      "Encouraged responsible philanthropy and charitable giving.",
      "Built one of the most influential investment organizations in history."
    ],
    timeline: [
      {
        date: "1930",
        title: "Birth",
        description: "Born in Omaha, Nebraska, United States."
      },
      {
        date: "1965",
        title: "Berkshire Hathaway",
        description: "Took control of Berkshire Hathaway."
      },
      {
        date: "2006",
        title: "Philanthropy",
        description: "Announced plans for substantial charitable donations."
      },
      {
        date: "2010",
        title: "Giving Pledge",
        description: "Helped launch the Giving Pledge."
      },
      {
        date: "2025",
        title: "CEO succession",
        description: "Greg Abel succeeded him as Berkshire Hathaway CEO."
      },
      {
        date: "2026",
        title: "Historical legacy",
        description: "Econova historical archive records his life and economic legacy."
      }
    ],
    sources: [
      {
        label: "Berkshire Hathaway",
        url: "https://www.berkshirehathaway.com/"
      },
      {
        label: "Berkshire Hathaway Annual Reports",
        url: "https://www.berkshirehathaway.com/reports.html"
      }
    ]
  }
];

export function getHistoricalBillionaire(slug: string) {
  return historicalBillionaires.find(
    (person) => person.slug === slug
  );
}
