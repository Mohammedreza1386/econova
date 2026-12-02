
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHistoricalBillionaire } from "../data";
import { createClient } from "@supabase/supabase-js";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const SITE_URL = "https://econova-nine.vercel.app";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const person = getHistoricalBillionaire(slug);

  if (!person) {
    return {
      title: "Profile Not Found | Econova",
      robots: { index: false, follow: true },
    };
  }

  const title = `${person.nativeName} | ${person.name} - آرشیو تاریخی اکونوا`;
  const description = person.summaryFa;
  const url = `${SITE_URL}/historical-billionaires/${person.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "profile",
      title,
      description,
      siteName: "Econova",
      url,
      images: [{ url: person.imageUrl, alt: person.imageAlt }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

function formatDate(value: string, locale: string) {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function WealthChart({
  data,
}: {
  data: {
    year: string;
    valueUsdBillions: number;
    basis: string;
    basisFa: string;
    sourceLabel: string;
    sourceUrl: string;
  }[];
}) {
  if (!data || data.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-6">
        <p dir="rtl" className="text-gray-400">
          هنوز داده مستندی برای نمایش نمودار ثبت نشده است.
        </p>
      </div>
    );
  }

  const width = 900;
  const height = 340;
  const paddingLeft = 65;
  const paddingRight = 35;
  const paddingTop = 35;
  const paddingBottom = 55;

  const values = data.map((item) => item.valueUsdBillions);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const range = Math.max(maxValue - minValue, 1);
  const chartMin = Math.max(0, minValue - range * 0.2);
  const chartMax = maxValue + range * 0.2;

  const x = (index: number) =>
    paddingLeft +
    (index / Math.max(data.length - 1, 1)) *
      (width - paddingLeft - paddingRight);

  const y = (value: number) =>
    height -
    paddingBottom -
    ((value - chartMin) / (chartMax - chartMin)) *
      (height - paddingTop - paddingBottom);

  const points = data
    .map((item, index) => `${x(index)},${y(item.valueUsdBillions)}`)
    .join(" ");

  const areaPoints = [
    `${x(0)},${height - paddingBottom}`,
    ...data.map(
      (item, index) => `${x(index)},${y(item.valueUsdBillions)}`
    ),
    `${x(data.length - 1)},${height - paddingBottom}`,
  ].join(" ");

  const gridValues = Array.from({ length: 5 }, (_, index) => {
    return chartMin + ((chartMax - chartMin) * index) / 4;
  });

  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#142017] via-[#0d120e] to-[#080b09] p-4 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] text-[#b9f27c]">
            ECONOVA WEALTH DATA
          </p>
          <h3 className="mt-2 text-xl font-bold">
            Historical Net Worth
          </h3>
          <p dir="rtl" className="mt-1 text-sm text-gray-400">
            مسیر برآورد سالانه ثروت وارن بافت
          </p>
        </div>

        <span className="rounded-full border border-[#b9f27c]/30 px-4 py-2 text-xs text-[#b9f27c]">
          USD · Billions
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Warren Buffett historical annual estimated wealth chart"
          className="min-w-[600px] w-full"
        >
          {gridValues.map((value, index) => {
            const lineY = y(value);

            return (
              <g key={index}>
                <line
                  x1={paddingLeft}
                  x2={width - paddingRight}
                  y1={lineY}
                  y2={lineY}
                  stroke="rgba(255,255,255,0.12)"
                  strokeDasharray="5 6"
                />
                <text
                  x={paddingLeft - 12}
                  y={lineY + 4}
                  fill="#8b938d"
                  fontSize="12"
                  textAnchor="end"
                >
                  {Math.round(value)}
                </text>
              </g>
            );
          })}

          <polygon
            points={areaPoints}
            fill="rgba(185,242,124,0.10)"
          />

          <polyline
            points={points}
            fill="none"
            stroke="#b9f27c"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {data.map((item, index) => (
            <g key={item.year}>
              <circle
                cx={x(index)}
                cy={y(item.valueUsdBillions)}
                r="7"
                fill="#b9f27c"
                stroke="#101810"
                strokeWidth="3"
              />

              <text
                x={x(index)}
                y={y(item.valueUsdBillions) - 17}
                fill="#ffffff"
                fontSize="13"
                fontWeight="bold"
                textAnchor="middle"
              >
                ${item.valueUsdBillions}B
              </text>

              <text
                x={x(index)}
                y={height - 20}
                fill="#b9f27c"
                fontSize="13"
                textAnchor="middle"
              >
                {item.year}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((item) => (
          <div
            key={item.year}
            className="rounded-xl border border-white/10 bg-black/20 p-4"
          >
            <p className="text-xs text-gray-500">{item.year}</p>
            <p className="mt-2 text-2xl font-bold text-[#b9f27c]">
              ${item.valueUsdBillions}B
            </p>
            <p dir="rtl" className="mt-2 text-xs text-gray-400">
              {item.basisFa}
            </p>
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs text-[#b9f27c] hover:underline"
            >
              {item.sourceLabel} ↗
            </a>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-[#b9f27c]/20 bg-[#b9f27c]/5 p-4">
        <p dir="rtl" className="text-xs leading-7 text-gray-400">
          این ارقام برآوردهای سالانه‌اند و ممکن است با توجه به تاریخ
          ارزیابی، روش محاسبه و منبع تفاوت داشته باشند. این نمودار
          ارزش لحظه‌ای دارایی‌ها یا ارزش قطعی دارایی هنگام درگذشت را
          نشان نمی‌دهد.
        </p>
        <p className="mt-2 text-xs leading-6 text-gray-500">
          Figures are annual estimates, not real-time valuations or
          confirmed estate values.
        </p>
      </div>
    </div>
  );
}


function EconovaWealthHistoryChart({
  data,
}: {
  data: {
    recordedAt: string;
    valueUsdBillions: number;
  }[];
}) {
  if (!data || data.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-6">
        <p dir="rtl" className="text-gray-400">
          سوابق تاریخی ثروت در حال حاضر قابل دریافت نیست.
        </p>
      </div>
    );
  }

  const width = 1100;
  const height = 400;
  const left = 75;
  const right = 35;
  const top = 45;
  const bottom = 65;

  const values = data.map((item) => item.valueUsdBillions);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const padding = Math.max((maxValue - minValue) * 0.15, 2);

  const min = minValue - padding;
  const max = maxValue + padding;

  const x = (index: number) =>
    left +
    (index / Math.max(data.length - 1, 1)) *
      (width - left - right);

  const y = (value: number) =>
    height -
    bottom -
    ((value - min) / (max - min)) *
      (height - top - bottom);

  const points = data
    .map(
      (item, index) =>
        `${x(index)},${y(item.valueUsdBillions)}`
    )
    .join(" ");

  const areaPoints = [
    `${x(0)},${height - bottom}`,
    ...data.map(
      (item, index) =>
        `${x(index)},${y(item.valueUsdBillions)}`
    ),
    `${x(data.length - 1)},${height - bottom}`,
  ].join(" ");

  const grid = Array.from({ length: 5 }, (_, i) =>
    min + ((max - min) * i) / 4
  );

  const formatDate = (value: string) =>
    new Intl.DateTimeFormat("fa-IR", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Tehran",
    }).format(new Date(value));

  const first = data[0];
  const last = data[data.length - 1];
  const highest = data.reduce((a, b) =>
    a.valueUsdBillions > b.valueUsdBillions ? a : b
  );
  const lowest = data.reduce((a, b) =>
    a.valueUsdBillions < b.valueUsdBillions ? a : b
  );

  return (
    <section className="overflow-hidden rounded-3xl border border-[#b9f27c]/20 bg-gradient-to-br from-[#142017] via-[#0d120e] to-[#080b09] p-4 md:p-8">

      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#b9f27c]">
            ECONOVA LIVE ARCHIVE
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Complete Wealth History
          </h3>

          <p dir="rtl" className="mt-2 text-sm text-gray-400">
            تاریخچه کامل تغییرات ثروت وارن بافت بر اساس تمام
            رکوردهای ثبت‌شده در Econova
          </p>
        </div>

        <span className="rounded-full border border-[#b9f27c]/30 px-4 py-2 text-sm text-[#b9f27c]">
          {data.length} Records
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Complete Econova historical wealth chart for Warren Buffett"
          className="min-w-[760px] w-full"
        >
          {grid.map((value, index) => {
            const lineY = y(value);

            return (
              <g key={index}>
                <line
                  x1={left}
                  x2={width - right}
                  y1={lineY}
                  y2={lineY}
                  stroke="rgba(255,255,255,0.12)"
                  strokeDasharray="5 6"
                />

                <text
                  x={left - 12}
                  y={lineY + 4}
                  fill="#8b938d"
                  fontSize="13"
                  textAnchor="end"
                >
                  ${value.toFixed(0)}B
                </text>
              </g>
            );
          })}

          <polygon
            points={areaPoints}
            fill="rgba(185,242,124,0.10)"
          />

          <polyline
            points={points}
            fill="none"
            stroke="#b9f27c"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {data.map((item, index) => (
            <circle
              key={`${item.recordedAt}-${index}`}
              cx={x(index)}
              cy={y(item.valueUsdBillions)}
              r="4"
              fill="#b9f27c"
              stroke="#101810"
              strokeWidth="1.5"
            >
              <title>
                {formatDate(item.recordedAt)} — $
                {item.valueUsdBillions.toFixed(2)}B
              </title>
            </circle>
          ))}

          <text
            x={left}
            y={height - 20}
            fill="#b9f27c"
            fontSize="13"
          >
            {formatDate(first.recordedAt)}
          </text>

          <text
            x={width - right}
            y={height - 20}
            fill="#b9f27c"
            fontSize="13"
            textAnchor="end"
          >
            {formatDate(last.recordedAt)}
          </text>
        </svg>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs text-gray-500">First Recorded Value</p>
          <p className="mt-2 text-xl font-bold text-white">
            ${first.valueUsdBillions.toFixed(2)}B
          </p>
          <p dir="rtl" className="mt-2 text-xs text-gray-500">
            اولین رکورد
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs text-gray-500">Latest Recorded Value</p>
          <p className="mt-2 text-xl font-bold text-[#b9f27c]">
            ${last.valueUsdBillions.toFixed(2)}B
          </p>
          <p dir="rtl" className="mt-2 text-xs text-gray-500">
            آخرین رکورد
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs text-gray-500">Historical High</p>
          <p className="mt-2 text-xl font-bold text-[#b9f27c]">
            ${highest.valueUsdBillions.toFixed(2)}B
          </p>
          <p dir="rtl" className="mt-2 text-xs text-gray-500">
            بالاترین مقدار ثبت‌شده
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs text-gray-500">Historical Low</p>
          <p className="mt-2 text-xl font-bold text-white">
            ${lowest.valueUsdBillions.toFixed(2)}B
          </p>
          <p dir="rtl" className="mt-2 text-xs text-gray-500">
            پایین‌ترین مقدار ثبت‌شده
          </p>
        </div>
      </div>

      <p dir="rtl" className="mt-6 text-xs leading-7 text-gray-500">
        هر نقطه نمایانگر یک رکورد مستقل ثبت‌شده در پایگاه داده Econova
        است؛ حتی اگر چند رکورد در یک روز ثبت شده باشند.
        این نمودار تاریخچه ثبت‌شده در اکونوا را نشان می‌دهد،
        نه ارزش‌گذاری مستقل یا تأییدشده دارایی‌ها.
      </p>
    </section>
  );
}



function EconovaRankHistory({
  data,
}: {
  data: {
    year: string;
    rank: number | null;
    netWorthBillions: number | null;
    recordedAt: string | null;
    noteFa: string;
  }[];
}) {
  if (!data || data.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-6">
        <p dir="rtl" className="text-gray-400">
          هنوز سابقه رتبه‌ای برای نمایش ثبت نشده است.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142017] via-[#0d120e] to-[#080b09] p-5 md:p-8">
      <div className="mb-7">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#b9f27c]">
          ECONOVA HISTORICAL RANKING
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          Econova Rank History
        </h3>

        <p dir="rtl" className="mt-2 text-sm leading-7 text-gray-400">
          تاریخچه جایگاه وارن بافت در رتبه‌بندی داخلی ثروتمندان Econova
        </p>
      </div>

      <div className="space-y-4">
        {data.map((item) => (
          <article
            key={item.year}
            className="rounded-2xl border border-white/10 bg-black/20 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-lg font-bold text-white">
                {item.year}
              </span>

              {item.rank !== null ? (
                <span className="rounded-full border border-[#b9f27c]/40 bg-[#b9f27c]/10 px-4 py-2 text-lg font-bold text-[#b9f27c]">
                  #{item.rank}
                </span>
              ) : (
                <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-500">
                  داده موجود نیست
                </span>
              )}
            </div>

            {item.rank !== null && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#080d09] p-4">
                  <p className="text-xs text-gray-500">
                    Recorded Wealth
                  </p>
                  <p className="mt-2 text-xl font-bold text-[#b9f27c]">
                    ${item.netWorthBillions?.toFixed(2)}B
                  </p>
                  <p dir="rtl" className="mt-1 text-xs text-gray-500">
                    ثروت ثبت‌شده در اکونوا
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#080d09] p-4">
                  <p className="text-xs text-gray-500">
                    Record Date
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {item.recordedAt
                      ? new Intl.DateTimeFormat("fa-IR", {
                          dateStyle: "long",
                          timeZone: "UTC",
                        }).format(new Date(item.recordedAt))
                      : "—"}
                  </p>
                  <p dir="rtl" className="mt-1 text-xs text-gray-500">
                    تاریخ ثبت داده
                  </p>
                </div>
              </div>
            )}

            <p dir="rtl" className="mt-4 text-sm leading-8 text-gray-400">
              {item.noteFa}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#b9f27c]/20 bg-[#b9f27c]/5 p-5">
        <p dir="rtl" className="text-sm leading-8 text-gray-300">
          رتبه سال ۲۰۲۶ بر اساس مقایسه ثروت ثبت‌شده افراد در سوابق
          Econova و در آخرین مقطع موجود از دوران زندگی وارن بافت
          محاسبه شده است. این رتبه، رتبه رسمی Forbes یا Bloomberg نیست.
          برای سال‌هایی که داده تاریخی در پایگاه اکونوا موجود نبوده،
          رتبه‌ای نمایش داده نمی‌شود.
        </p>
      </div>
    </div>
  );
}


export default async function HistoricalBillionaireProfile({
  params,
}: PageProps) {
  const { slug } = await params;
  const person = getHistoricalBillionaire(slug);

  if (!person) notFound();
  
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let econovaWealthHistory: {
  recordedAt: string;
  valueUsdBillions: number;
}[] = [];

if (supabaseUrl && supabaseAnonKey) {
  const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
  );

  const { data: wealthRows, error: wealthError } =
    await supabase
      .from("billionaire_wealth_history")
      .select("recorded_at, net_worth_billions")
      .ilike("billionaire_name", "%Warren%Buffett%")
      .order("recorded_at", { ascending: true })
      .limit(500);

  if (wealthError) {
    console.error(
      "Econova historical wealth query failed:",
      wealthError.message
    );
  } else {
    econovaWealthHistory = (wealthRows ?? []).map((row) => ({
      recordedAt: row.recorded_at,
      valueUsdBillions: Number(row.net_worth_billions),
    }));
  }
}
  

  const canonical = `${SITE_URL}/historical-billionaires/${person.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    alternateName: person.nativeName,
    birthDate: person.born,
    deathDate: person.died,
    nationality: person.nationality,
    description: person.summary,
    image: person.imageUrl,
    url: canonical,
    worksFor: {
      "@type": "Organization",
      name: person.company,
    },
  };

  const safeSchema = JSON.stringify(schema).replace(/</g, "\\u003c");

  return (
    <main className="min-h-screen bg-[#070a08] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeSchema }}
      />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/historical-billionaires"
            className="text-sm text-[#b9f27c] hover:text-white"
          >
            ← بازگشت به آرشیو تاریخی
          </Link>

          <span className="rounded-full border border-[#b9f27c]/30 px-4 py-2 text-xs tracking-wider text-[#b9f27c]">
            ECONOVA HISTORICAL ARCHIVE
          </span>
        </div>

                {person.slug === "warren-buffett" && (
          <section className="mb-8 rounded-2xl border border-[#b9f27c]/20 bg-gradient-to-r from-[#142017] to-[#0b100c] p-5 md:p-6">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="text-[10px] font-bold tracking-[0.25em] text-[#b9f27c]">
                  ECONOVA SPECIAL PROFILE
                </p>

                <h2 className="mt-2 text-lg font-bold text-white">
                  صفحه اختصاصی وارن بافت
                </h2>

                <p dir="rtl" className="mt-2 text-sm leading-7 text-white/55">
                  زندگی، تاریخچه کامل ثروت در Econova و میراث اقتصادی
                  وارن بافت را در پرونده ویژه او مشاهده کنید.
                </p>
              </div>

              <Link
                href="/warren-buffett"
                className="shrink-0 rounded-xl border border-[#b9f27c]/35 bg-[#b9f27c]/10 px-5 py-3 text-sm font-bold text-[#b9f27c] transition hover:bg-[#b9f27c] hover:text-[#10170d]"
              >
                ورود به صفحه اختصاصی ←
              </Link>
            </div>
          </section>
        )}

        <section className="mb-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#17251a] via-[#0d120e] to-[#080b09]">
          <div className="grid md:grid-cols-[320px_1fr]">
            <div className="relative min-h-[350px] bg-[#17251a] md:min-h-[440px]">
              <Image
                src={person.imageUrl}
                alt={person.imageAlt}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover object-top"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-xs text-gray-300">
                  {person.imageCredit}
                </p>
                <a
                  href={person.imageCreditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs text-[#b9f27c] hover:underline"
                >
                  مشاهده منبع تصویر
                </a>
              </div>
            </div>

            <div className="min-w-0 p-7 md:p-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#b9f27c]">
                Historical Billionaire · میلیاردر تاریخی
              </p>

              <h1 className="mb-3 text-4xl font-bold md:text-6xl">
                {person.name}
              </h1>

              <p dir="rtl" className="mb-5 text-2xl text-gray-300">
                {person.nativeName}
              </p>

              <p className="text-lg text-[#b9f27c]">
                {person.epithet}
              </p>

              <p dir="rtl" className="mt-2 text-lg text-gray-300">
                {person.epithetFa}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                  {person.nationality}
                </span>
                <span dir="rtl" className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                  {person.nationalityFa}
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                  {person.company}
                </span>
                <span dir="rtl" className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
                  {person.companyFa}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-5 text-2xl font-bold">
            زندگی‌نامه | Biography
          </h2>
          <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-6 md:p-8">
            <p dir="rtl" className="text-base leading-9 text-gray-200">
              {person.summaryFa}
            </p>
            <div className="my-6 border-t border-white/10" />
            <p className="text-sm leading-8 text-gray-400">
              {person.summary}
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-5 text-2xl font-bold">
            اطلاعات زندگی | Life Overview
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-2 text-xs text-gray-500">
                تاریخ تولد | Date of Birth
              </p>
              <p dir="rtl" className="text-lg font-semibold text-[#b9f27c]">
                {formatDate(person.born, "fa-IR")}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {formatDate(person.born, "en-US")}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-2 text-xs text-gray-500">
                تاریخ درگذشت | Date of Passing
              </p>
              <p dir="rtl" className="text-lg font-semibold text-[#b9f27c]">
                {formatDate(person.died, "fa-IR")}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {formatDate(person.died, "en-US")}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-2 text-xs text-gray-500">
                سن هنگام درگذشت | Age at Death
              </p>
              <p className="text-2xl font-bold text-white">
                {person.ageAtDeath}
              </p>
              <p dir="rtl" className="mt-1 text-xs text-gray-500">
                سال
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-2 text-xs text-gray-500">
                شرکت اصلی | Main Company
              </p>
              <p className="text-lg font-semibold text-white">
                {person.company}
              </p>
              <p dir="rtl" className="mt-1 text-sm text-gray-400">
                {person.companyFa}
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            میراث اقتصادی | Economic Legacy
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {person.legacyFa.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-white/10 bg-[#0d120e] p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#b9f27c]/10 text-sm font-bold text-[#b9f27c]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p dir="rtl" className="text-sm leading-8 text-gray-200">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {person.legacy.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-[#0d120e] p-5"
              >
                <p className="text-sm leading-7 text-gray-400">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            سرمایه‌گذاری‌های شاخص | Major Investments
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {person.investments.map((item, index) => (
              <article
                key={`${item.year}-${index}`}
                className="rounded-2xl border border-white/10 bg-[#0d120e] p-6 transition hover:border-[#b9f27c]/40"
              >
                <span className="text-sm font-bold text-[#b9f27c]">
                  {item.year}
                </span>
                <h3 className="mt-3 text-lg font-bold">
                  {item.name}
                </h3>
                <h4 dir="rtl" className="mt-2 text-base font-semibold text-[#b9f27c]">
                  {item.nameFa}
                </h4>
                <p dir="rtl" className="mt-4 text-sm leading-8 text-gray-300">
                  {item.descriptionFa}
                </p>
                <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            فعالیت‌های خیریه | Philanthropy
          </h2>

          <div className="space-y-5">
            {person.philanthropy.map((item, index) => (
              <article
                key={`${item.year}-${index}`}
                className="rounded-2xl border border-[#b9f27c]/20 bg-gradient-to-br from-[#142017] to-[#0d120e] p-6"
              >
                <span className="text-sm font-bold text-[#b9f27c]">
                  {item.year}
                </span>
                <h3 className="mt-2 text-lg font-bold">
                  {item.title}
                </h3>
                <h4 dir="rtl" className="mt-2 text-base font-semibold text-[#b9f27c]">
                  {item.titleFa}
                </h4>
                <p dir="rtl" className="mt-4 text-sm leading-8 text-gray-200">
                  {item.descriptionFa}
                </p>
                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-[#b9f27c]">
                ECONOMIC HISTORY
              </p>
              <h2 className="text-2xl font-bold md:text-3xl">
                مسیر تاریخی ثروت | Wealth Journey
              </h2>
            </div>
            <span className="rounded-full border border-[#b9f27c]/30 px-4 py-2 text-xs text-[#b9f27c]">
              Historical Milestones
            </span>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142017] via-[#0d120e] to-[#080b09] p-5 md:p-8">
            <div className="relative mb-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <p className="text-xs text-gray-500">Career Begins</p>
                <p className="mt-2 text-2xl font-bold text-[#b9f27c]">
                  1950s
                </p>
                <p dir="rtl" className="mt-2 text-sm text-gray-400">
                  آغاز مسیر حرفه‌ای سرمایه‌گذاری
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <p className="text-xs text-gray-500">Berkshire Era</p>
                <p className="mt-2 text-2xl font-bold text-[#b9f27c]">
                  1965
                </p>
                <p dir="rtl" className="mt-2 text-sm text-gray-400">
                  آغاز دوران برکشایر هاتاوی
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <p className="text-xs text-gray-500">Global Legacy</p>
                <p className="mt-2 text-2xl font-bold text-[#b9f27c]">
                  2020s
                                  </p>
                <p dir="rtl" className="mt-2 text-sm text-gray-400">
                  تثبیت میراث جهانی سرمایه‌گذاری
                </p>
              </div>
            </div>

            <div className="mb-7 border-t border-white/10 pt-6">
              <h3 className="text-lg font-bold text-white">
                Key Wealth Milestones
              </h3>
              <p dir="rtl" className="mt-2 text-sm leading-7 text-gray-400">
                نقاط عطف مهم در مسیر شکل‌گیری و توسعه ثروت وارن بافت
              </p>
            </div>

            <div className="relative space-y-5">
              <div className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-[#b9f27c] via-[#b9f27c]/40 to-transparent" />

              {person.wealthJourney.map((item, index) => (
                <article
                  key={`${item.year}-${index}`}
                  className="relative rounded-2xl border border-white/10 bg-[#080d09]/80 p-5 transition hover:border-[#b9f27c]/40 md:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#b9f27c]/50 bg-[#17251a] text-xs font-bold text-[#b9f27c]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="rounded-lg bg-[#b9f27c]/10 px-3 py-1 text-sm font-bold text-[#b9f27c]">
                        {item.year}
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <h4 dir="rtl" className="mt-2 text-base font-semibold text-[#b9f27c]">
                        {item.titleFa}
                      </h4>
                      <p dir="rtl" className="mt-4 text-sm leading-8 text-gray-300">
                        {item.descriptionFa}
                      </p>
                      <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-7 text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* New numerical wealth chart */}
        <section className="mb-14">
          <div className="mb-6">
            <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-[#b9f27c]">
              HISTORICAL WEALTH ANALYSIS
            </p>
            <h2 className="text-2xl font-bold md:text-3xl">
              نمودار ثروت تاریخی | Historical Wealth Chart
            </h2>
            <p dir="rtl" className="mt-3 text-sm leading-8 text-gray-400">
              برآوردهای سالانه ارزش خالص دارایی وارن بافت به میلیارد دلار آمریکا.
            </p>
          </div>

          <EconovaWealthHistoryChart data={econovaWealthHistory} />

          <WealthChart data={person.wealthHistory} />
          
          <div className="mt-8">
  <EconovaRankHistory data={person.econovaRankHistory} />
</div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            خط زمانی زندگی | Historical Timeline
          </h2>

          <div className="space-y-5">
            {person.timeline.map((event, index) => (
              <div
                key={`${event.date}-${index}`}
                className="rounded-2xl border border-white/10 bg-[#0d120e] p-6"
              >
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span className="rounded-lg bg-[#b9f27c]/10 px-3 py-1 text-sm font-bold text-[#b9f27c]">
                    {event.date}
                  </span>
                  <h3 className="text-lg font-semibold">
                    {event.title}
                  </h3>
                </div>
                <h4 dir="rtl" className="mb-3 text-lg font-semibold text-[#b9f27c]">
                  {event.titleFa}
                </h4>
                <p dir="rtl" className="text-sm leading-8 text-gray-300">
                  {event.descriptionFa}
                </p>
                <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-7 text-gray-500">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-5 text-2xl font-bold">
            منابع تاریخی | Historical Sources
          </h2>

          <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-6">
            <div className="space-y-4">
              {person.sources.map((source, index) => (
                <a
                  key={index}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 text-sm text-gray-300 transition last:border-0 last:pb-0 hover:text-[#b9f27c]"
                >
                  <span dir="rtl">{source.labelFa}</span>
                  <span className="text-[#b9f27c]">↗</span>
                </a>
              ))}
            </div>

            <p dir="rtl" className="mt-6 text-xs leading-7 text-gray-500">
              اطلاعات تاریخی این صفحه با هدف آگاهی و پژوهش ارائه شده‌اند.
              برآورد ثروت و ارزش دارایی‌های نهایی باید بر اساس اسناد مستقل و
              تاریخ‌دار بررسی شوند.
            </p>

            <p className="mt-3 text-xs leading-6 text-gray-600">
              Historical information is presented for educational and
              research purposes. Wealth estimates and estate valuations
              require separate dated documentation.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
           
