import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";
import { historicalBillionaires } from "../historical-billionaires/data";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Warren Buffett | The Life & Legacy — Econova",
  description:
    "Explore Warren Buffett's life, investments, wealth history and economic legacy in the Econova special archive.",
  alternates: {
    canonical: "https://econova-nine.vercel.app/warren-buffett",
  },
  openGraph: {
    title: "Warren Buffett | Econova Special Archive",
    description:
      "A special independent archive documenting the life and legacy of Warren Buffett.",
    images: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Warren_Buffett_in_2010.jpg",
    ],
  },
};

const person = historicalBillionaires.find(
  (item) => item.slug === "warren-buffett"
);

function money(value: number) {
  return `$${value.toFixed(2)}B`;
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-7">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#b9f27c]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold text-white md:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-3xl text-sm leading-7 text-white/55">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function WealthChart({
  values,
}: {
  values: { date: string; value: number }[];
}) {
  if (!values.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-black/20 p-8 text-center text-sm text-white/45">
        داده‌ای برای نمایش نمودار در دسترس نیست.
      </div>
    );
  }

  const width = 900;
  const height = 280;
  const padding = 28;
  const numbers = values.map((item) => item.value);
  const min = Math.min(...numbers) - 2;
  const max = Math.max(...numbers) + 2;
  const range = Math.max(max - min, 1);

  const points = values
    .map((item, index) => {
      const x =
        padding +
        (index / Math.max(values.length - 1, 1)) *
          (width - padding * 2);

      const y =
        height -
        padding -
        ((item.value - min) / range) *
          (height - padding * 2);

      return `${x},${y}`;
    })
    .join(" ");

  const first = values[0];
  const last = values[values.length - 1];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-white/45">
            آخرین ثبت در Econova
          </p>
          <p className="mt-1 text-2xl font-bold text-[#b9f27c]">
            {money(last.value)}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-white/45">تعداد ثبت‌ها</p>
          <p className="mt-1 text-xl font-semibold text-white">
            {values.length.toLocaleString("en-US")}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/25 p-3 md:p-5">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label="Warren Buffett wealth history chart in Econova"
        >
          {[0, 1, 2, 3].map((line) => {
            const y =
              padding +
              (line / 3) * (height - padding * 2);

            return (
              <line
                key={line}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="rgba(255,255,255,0.09)"
                strokeDasharray="5 7"
              />
            );
          })}

          <polyline
            points={points}
            fill="none"
            stroke="#b9f27c"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx={width - padding}
            cy={
              height -
              padding -
              ((last.value - min) / range) *
                (height - padding * 2)
            }
            r="6"
            fill="#b9f27c"
          />
        </svg>

        <div className="mt-2 flex justify-between text-[10px] text-white/40">
          <span>
            {new Date(first.date).toLocaleDateString("en-US")}
          </span>
          <span>
            {new Date(last.date).toLocaleDateString("en-US")}
          </span>
        </div>
      </div>

      <p className="mt-3 text-xs leading-6 text-white/40">
        این نمودار بر اساس سوابق ثبت‌شده در پایگاه داده Econova تهیه شده است.
        ارقام، برآوردهای تاریخی پلتفرم هستند و لزوماً ارزش نقدی یا دارایی
        قابل‌تصفیه شخص را نشان نمی‌دهند.
      </p>
    </div>
  );
}

export default async function WarrenBuffettPage() {
  if (!person) {
    return (
      <main className="min-h-screen bg-[#080b09] p-8 text-white">
        اطلاعات آرشیو در دسترس نیست.
      </main>
    );
  }

  let econovaHistory: { date: string; value: number }[] = [];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseAnonKey) {
    const supabase = createClient(
      supabaseUrl,
      supabaseAnonKey
    );

    const { data, error } = await supabase
      .from("billionaire_wealth_history")
      .select("recorded_at, net_worth_billions")
      .ilike("billionaire_name", "%Warren%Buffett%")
      .order("recorded_at", { ascending: true })
      .limit(500);

    if (error) {
      console.error(
        "Warren Buffett Econova history:",
        error.message
      );
    } else {
      econovaHistory = (data ?? [])
        .map((row) => ({
          date: row.recorded_at,
          value: Number(row.net_worth_billions),
        }))
        .filter(
          (item) =>
            item.date && Number.isFinite(item.value)
        );
    }
  }

  const latestWealth =
    econovaHistory.length > 0
      ? econovaHistory[econovaHistory.length - 1].value
      : 159.48;

  const latestDate =
    econovaHistory.length > 0
      ? econovaHistory[econovaHistory.length - 1].date
      : "2026-12-01T21:15:00Z";

  
  const firstHistory =
    econovaHistory.length > 0 ? econovaHistory[0] : null;

  const peakHistory =
    econovaHistory.length > 0
      ? econovaHistory.reduce((peak, item) =>
          item.value > peak.value ? item : peak
        )
      : null;

  const historyChange =
    firstHistory && econovaHistory.length > 0
      ? econovaHistory[econovaHistory.length - 1].value -
        firstHistory.value
      : null;

  const historyChangePercent =
    firstHistory && firstHistory.value !== 0 && historyChange !== null
      ? (historyChange / firstHistory.value) * 100
      : null;
  

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    alternateName: person.nativeName,
    birthDate: person.born,
    deathDate: person.died,
    image: person.imageUrl,
    description: person.summary,
    nationality: person.nationality,
    affiliation: {
      "@type": "Organization",
      name: person.company,
    },
    url: "https://econova-nine.vercel.app/warren-buffett",
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b09] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(185,242,124,0.08),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-5 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <a
            href="/"
            className="text-sm font-bold tracking-wider text-[#b9f27c]"
          >
            ECONOVA
          </a>

          <a
  href="/historical-billionaires/warren-buffett"
  className="text-xs text-white/55 transition hover:text-[#b9f27c]"
>
  پرونده تاریخی وارن بافت در آرشیو Econova ↗
</a>
        </div>

        {/* HERO */}
        <section className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#172219] via-[#101611] to-[#090c0a]">
          <div className="grid items-center gap-8 p-6 md:grid-cols-[1.05fr_0.95fr] md:p-10 lg:p-14">
            <div className="order-2 md:order-1">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#b9f27c]">
                ECONOVA EXCLUSIVE ARCHIVE
              </p>

              <h1 className="text-4xl font-black leading-tight md:text-6xl">
                Warren
                <span className="block text-[#b9f27c]">
                  Buffett
                </span>
              </h1>

              <h2 className="mt-3 text-xl font-semibold text-white/80">
                وارن بافت
              </h2>

              <p className="mt-5 text-sm font-medium text-[#b9f27c]">
                The Oracle of Omaha | پیشگوی اوماها
              </p>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/65">
                {person.summaryFa}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#econova-history"
                  className="rounded-xl bg-[#b9f27c] px-5 py-3 text-sm font-bold text-[#10170d] transition hover:bg-[#d0ff9a]"
                >
                  تاریخچه ثروت در Econova
                </a>

                <a
                  href="#legacy"
                  className="rounded-xl border border-white/15 px-5 py-3 text-sm text-white/80 transition hover:border-[#b9f27c]/60"
                >
                  میراث اقتصادی
                </a>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-[26px] border border-[#b9f27c]/20 bg-black/30 p-2">
                <img
                  src={person.imageUrl}
                  alt={person.imageAlt}
                  className="h-[320px] w-full rounded-[20px] object-cover object-top md:h-[430px]"
                />

                <div className="absolute inset-x-2 bottom-2 rounded-b-[20px] bg-gradient-to-t from-black/90 to-transparent p-5 pt-16">
                  <p className="text-sm font-bold text-white">
                    Warren E. Buffett
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    1930 – 2026
                  </p>
                </div>
              </div>

              <p className="mt-3 text-center text-[10px] text-white/35">
                {person.imageCredit} ·{" "}
                <a
                  href={person.imageCreditUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-[#b9f27c]"
                >
                  Image details
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* KEY FACTS */}
        <section className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            {
              label: "سال تولد",
              value: "۱۹۳۰",
              english: "Born",
            },
            {
              label: "سال درگذشت",
              value: "۲۰۲۶",
              english: "Passed away",
            },
            {
              label: "شرکت اصلی",
              value: "Berkshire",
              english: "Berkshire Hathaway",
            },
            {
              label: "ملیت",
              value: "آمریکایی",
              english: "American",
            },
          ].map((item) => (
            <div
              key={item.english}
              className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"
            >
              <p className="text-[10px] text-white/40">
                {item.english}
              </p>
              <p className="mt-2 text-lg font-bold text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-white/45">
                {item.label}
              </p>
            </div>
          ))}
        </section>
                {/* ECONOVA RECORD */}
        <section className="mt-12" id="econova-history">
          <SectionTitle
            eyebrow="ECONOVA RECORD"
            title="جایگاه وارن بافت در Econova"
            subtitle="سوابق ثروت و رتبه او بر اساس داده‌های ثبت‌شده در پلتفرم Econova."
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#b9f27c]/20 bg-[#b9f27c]/[0.07] p-6">
              <p className="text-xs text-white/50">
                آخرین ثروت ثبت‌شده
              </p>
              <p className="mt-3 text-3xl font-black text-[#b9f27c]">
                {money(latestWealth)}
              </p>
              <p className="mt-2 text-xs text-white/40">
                USD · Billion
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <p className="text-xs text-white/50">
                آخرین رتبه در Econova
              </p>
              <p className="mt-3 text-4xl font-black text-white">
                #8
              </p>
              <p className="mt-2 text-xs text-white/40">
                رتبه در آخرین مقایسه هم‌زمان
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <p className="text-xs text-white/50">
                تاریخ آخرین ثبت
              </p>
              <p className="mt-3 text-xl font-bold text-white">
                {new Date(latestDate).toLocaleDateString("fa-IR")}
              </p>
              <p className="mt-2 text-xs text-white/40">
                آخرین داده موجود در تاریخچه
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#b9f27c]/15 bg-[#b9f27c]/[0.04] p-4">
  <p className="text-xs leading-7 text-white/55">
    این رقم، آخرین برآورد ثبت‌شده در پایگاه Econova است
    و با ارزش رسمی ترکه یا ارزیابی حقوقی نهایی دارایی‌های
    وارن بافت یکسان نیست. ارقام منابع دیگر ممکن است به
    دلیل تفاوت تاریخ و روش محاسبه متفاوت باشند.
  </p>
</div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:p-7">
            <h3 className="mb-5 text-lg font-bold">
              نمودار تاریخچه ثروت در Econova
            </h3>
            <WealthChart values={econovaHistory} />
          </div>

          
          {/* ECONOVA WEALTH PERFORMANCE */}
          <div className="mt-5">
            <SectionTitle
              eyebrow="ECONOVA WEALTH ANALYSIS"
              title="تحلیل عملکرد ثروت"
              subtitle="محاسبات بر اساس اولین، آخرین و بیشترین رکورد ثبت‌شده در تاریخچه Econova."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <p className="text-xs text-white/45">
                  اولین رکورد موجود
                </p>
                <p className="mt-3 text-2xl font-black text-white">
                  {firstHistory
                    ? money(firstHistory.value)
                    : "—"}
                </p>
                <p className="mt-2 text-xs text-white/40">
                  {firstHistory
                    ? new Date(firstHistory.date).toLocaleDateString("fa-IR")
                    : "داده‌ای موجود نیست"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <p className="text-xs text-white/45">
                  بیشترین ثروت ثبت‌شده
                </p>
                <p className="mt-3 text-2xl font-black text-[#b9f27c]">
                  {peakHistory
                    ? money(peakHistory.value)
                    : "—"}
                </p>
                <p className="mt-2 text-xs text-white/40">
                  {peakHistory
                    ? new Date(peakHistory.date).toLocaleDateString("fa-IR")
                    : "داده‌ای موجود نیست"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                <p className="text-xs text-white/45">
                  تغییر از اولین تا آخرین رکورد
                </p>
                <p className="mt-3 text-2xl font-black text-white">
                  {historyChange !== null
                    ? `${historyChange > 0 ? "+" : ""}${money(historyChange)}`
                    : "—"}
                </p>
                <p className="mt-2 text-xs text-white/40">
                  {historyChangePercent !== null
                    ? `${historyChangePercent > 0 ? "+" : ""}${historyChangePercent.toFixed(2)}٪`
                    : "داده کافی نیست"}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-7 text-white/40">
              این محاسبات صرفاً تغییرات رکوردهای موجود در تاریخچه Econova
              را نشان می‌دهند و بیانگر بازده سرمایه‌گذاری یا تغییر قطعی
              ارزش کل دارایی‌های شخص نیستند.
            </p>
          </div>
          

          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:p-7">
            <h3 className="text-lg font-bold">
              سابقه رتبه تاریخی در Econova
            </h3>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {person.econovaRankHistory.map((item) => (
                <div
                  key={item.year}
                  className="rounded-xl border border-white/10 bg-black/20 p-4"
                >
                  <p className="text-xs text-white/45">
                    {item.year}
                  </p>

                  <p className="mt-2 text-2xl font-black text-[#b9f27c]">
                    {item.rank ? `#${item.rank}` : "—"}
                  </p>

                  <p className="mt-2 text-[10px] leading-5 text-white/40">
                    {item.rank
                      ? `${item.netWorthBillions} میلیارد دلار`
                      : item.noteFa}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-6 text-white/40">
              رتبه سال ۲۰۲۶ بر اساس آخرین داده‌های هم‌زمان موجود در زمان
              حیات وارن بافت محاسبه شده است. برای سال‌هایی که داده تاریخی
              کافی در Econova وجود ندارد، رتبه‌ای نمایش داده نشده است.
            </p>
          </div>
        </section>

        {/* BIOGRAPHY */}
        <section className="mt-14">
          <SectionTitle
            eyebrow="BIOGRAPHY"
            title="زندگی و مسیر حرفه‌ای"
            subtitle="نگاهی به مسیر زندگی یکی از شناخته‌شده‌ترین چهره‌های تاریخ سرمایه‌گذاری."
          />

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-8">
            <p className="text-sm leading-9 text-white/70">
              {person.summaryFa}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-black/20 p-4">
                <p className="text-xs text-white/40">زادگاه</p>
                <p className="mt-2 font-semibold">
                  اوماها، نبراسکا، آمریکا
                </p>
              </div>

              <div className="rounded-xl bg-black/20 p-4">
                <p className="text-xs text-white/40">
                  تحصیلات برجسته
                </p>
                <p className="mt-2 font-semibold">
                  دانشگاه کلمبیا
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INVESTMENTS */}
        <section className="mt-14">
          <SectionTitle
            eyebrow="INVESTMENT HISTORY"
            title="سرمایه‌گذاری‌های مهم"
            subtitle="برخی از تصمیم‌ها و سرمایه‌گذاری‌های شاخص در مسیر حرفه‌ای وارن بافت."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {person.investments.map((item) => (
              <article
                key={`${item.year}-${item.name}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-[#b9f27c]/30"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-lg bg-[#b9f27c]/10 px-3 py-1 text-xs font-bold text-[#b9f27c]">
                    {item.year}
                  </span>
                  <span className="text-[10px] text-white/35">
                    INVESTMENT
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold">
                  {item.nameFa}
                </h3>

                <p className="mt-1 text-xs text-white/45">
                  {item.name}
                </p>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  {item.descriptionFa}
                </p>
              </article>
            ))}
          </div>
        </section>

        
        {/* INVESTMENT PHILOSOPHY */}
        <section className="mt-14" id="investment-philosophy">
          <SectionTitle
            eyebrow="INVESTMENT PHILOSOPHY"
            title="فلسفه سرمایه‌گذاری وارن بافت"
            subtitle="اصولی که رویکرد او را در انتخاب شرکت‌ها، ارزیابی ارزش و مدیریت سرمایه شکل دادند."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                number: "01",
                title: "سرمایه‌گذاری ارزشی",
                description:
                  "تمرکز بر ارزش ذاتی کسب‌وکار و مقایسه آن با قیمتی که بازار برای سهام مطالبه می‌کند."
              },
              {
                number: "02",
                title: "حاشیه امنیت",
                description:
                  "توجه به فاصله میان ارزش برآوردشده یک شرکت و قیمت خرید، برای کاهش ریسک خطای تحلیل."
              },
              {
                number: "03",
                title: "مزیت رقابتی پایدار",
                description:
                  "جست‌وجوی شرکت‌هایی با برند قدرتمند، مزیت اقتصادی، وفاداری مشتریان یا موقعیت رقابتی ماندگار."
              },
              {
                number: "04",
                title: "مدیریت باکیفیت",
                description:
                  "ارزیابی صداقت، توانایی و تخصیص هوشمندانه سرمایه توسط مدیران شرکت."
              },
              {
                number: "05",
                title: "افق بلندمدت",
                description:
                  "ترجیح مالکیت بلندمدت کسب‌وکارهای باکیفیت به معامله‌گری کوتاه‌مدت و واکنش‌های هیجانی بازار."
              },
              {
                number: "06",
                title: "حوزه شایستگی",
                description:
                  "سرمایه‌گذاری در کسب‌وکارهایی که مدل اقتصادی و عوامل اصلی موفقیت آن‌ها قابل درک و ارزیابی باشند."
              }
            ].map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-[#b9f27c]/30"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-black text-[#b9f27c]">
                    {item.number}
                  </span>
                  <h3 className="font-bold text-white">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-8 text-white/60">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#b9f27c]/20 bg-[#b9f27c]/[0.04] p-5">
            <p className="text-sm font-bold text-[#b9f27c]">
              نگاه اکونوا
            </p>
            <p className="mt-3 text-sm leading-8 text-white/65">
              رویکرد بافت بر تحلیل کسب‌وکار، انضباط در قیمت خرید،
              کیفیت مدیریت و صبر در سرمایه‌گذاری استوار بود.
              این اصول چارچوبی برای مطالعه تصمیم‌های تاریخی او
              فراهم می‌کنند و به‌معنای تضمین سود در آینده نیستند.
            </p>
          </div>
        </section>


        {/* SHAREHOLDER LETTERS */}
        <section className="mt-14" id="shareholder-letters">
          <SectionTitle
            eyebrow="SHAREHOLDER LETTERS & THOUGHTS"
            title="نامه‌ها و دیدگاه‌های وارن بافت"
            subtitle="آرشیوی برای مطالعه مستقیم تفکرات، تصمیم‌ها و تجربه‌های مدیریتی وارن بافت."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <p className="text-xs font-bold text-[#b9f27c]">
                1977–2024 · ANNUAL LETTERS
              </p>

              <h3 className="mt-3 text-xl font-bold">
                نامه‌های سالانه سهام‌داران
              </h3>

              <p className="mt-3 text-sm leading-8 text-white/60">
                مجموعه‌ای از نامه‌های سالانه که در آن‌ها وارن بافت
                درباره عملکرد برکشایر، تصمیم‌های سرمایه‌گذاری،
                اشتباهات، مدیریت ریسک و شرایط اقتصادی توضیح می‌دهد.
              </p>

              <a
                href="https://www.berkshirehathaway.com/letters/letters.html"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block text-sm font-bold text-[#b9f27c] hover:underline"
              >
                مشاهده آرشیو رسمی نامه‌ها ↗
              </a>
            </article>

            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <p className="text-xs font-bold text-[#b9f27c]">
                ANNUAL & INTERIM REPORTS
              </p>

              <h3 className="mt-3 text-xl font-bold">
                گزارش‌های مالی برکشایر
              </h3>

              <p className="mt-3 text-sm leading-8 text-white/60">
                گزارش‌های سالانه و میان‌دوره‌ای برای بررسی عملکرد
                اقتصادی شرکت، ساختار کسب‌وکارها، دارایی‌ها،
                بدهی‌ها و تصمیم‌های تخصیص سرمایه.
              </p>

              <a
                href="https://www.berkshirehathaway.com/reports.html"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block text-sm font-bold text-[#b9f27c] hover:underline"
              >
                مشاهده گزارش‌های رسمی ↗
              </a>
            </article>
          </div>

          <div className="mt-5 rounded-2xl border border-[#b9f27c]/20 bg-[#b9f27c]/[0.04] p-5">
            <p className="text-sm font-bold text-[#b9f27c]">
              تحلیل آرشیوی Econova
            </p>

            <p className="mt-3 text-sm leading-8 text-white/65">
              نامه‌های سهام‌داران فرصتی برای بررسی سیر تحول
              تفکر اقتصادی بافت در طول چند دهه هستند؛ از نحوه
              ارزیابی کسب‌وکارها تا مدیریت سرمایه، مواجهه با
              بحران‌ها و پذیرش اشتباهات.
            </p>
          </div>
        </section>
        
        

        
        {/* BERKSHIRE HATHAWAY */}
        <section className="mt-14" id="berkshire-hathaway">
          <SectionTitle
            eyebrow="BERKSHIRE HATHAWAY"
            title="امپراتوری اقتصادی برکشایر هاتاوی"
            subtitle="بررسی شرکتی که تحت مدیریت وارن بافت به یکی از بزرگ‌ترین مجموعه‌های اقتصادی و سرمایه‌گذاری جهان تبدیل شد."
          />

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <p className="text-xs font-bold text-[#b9f27c]">
                1965 · TRANSFORMATION
              </p>
              <h3 className="mt-3 text-lg font-bold">
                تحول ساختار شرکت
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/60">
                وارن بافت کنترل برکشایر هاتاوی را به دست گرفت و مسیر
                تبدیل آن از یک شرکت نساجی به یک مجموعه سرمایه‌گذاری
                و کسب‌وکارهای متنوع را آغاز کرد.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <p className="text-xs font-bold text-[#b9f27c]">
                INSURANCE · FLOAT
              </p>
              <h3 className="mt-3 text-lg font-bold">
                مدل اقتصادی بیمه
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/60">
                فعالیت‌های بیمه‌ای و سرمایه حاصل از ذخایر بیمه،
                یکی از پایه‌های مهم قدرت مالی برکشایر و توسعه
                سرمایه‌گذاری‌های بلندمدت آن بود.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <p className="text-xs font-bold text-[#b9f27c]">
                LEADERSHIP · LEGACY
              </p>
              <h3 className="mt-3 text-lg font-bold">
                انتقال مدیریت و میراث
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/60">
                پس از کناره‌گیری بافت از مدیریت اجرایی، گرگ ایبل
                مسئولیت مدیرعاملی را بر عهده گرفت. ساختار مدیریتی
                شرکت وارد مرحله جدیدی شد.
              </p>
            </article>
          </div>

          <div className="mt-5 rounded-2xl border border-[#b9f27c]/20 bg-[#b9f27c]/[0.04] p-5">
            <h3 className="font-bold text-white">
              مطالعه اسناد رسمی شرکت
            </h3>
            <p className="mt-2 text-sm leading-7 text-white/55">
              برای بررسی عملکرد مالی، ساختار شرکت و تصمیم‌های
              مدیریتی، گزارش‌های سالانه برکشایر هاتاوی را مطالعه کنید.
            </p>
            <a
              href="https://www.berkshirehathaway.com/reports.html"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-[#b9f27c] hover:underline"
            >
              مشاهده گزارش‌های سالانه Berkshire Hathaway ↗
            </a>
          </div>
        </section>
        

        {/* WEALTH JOURNEY */}
        <section className="mt-14">
          <SectionTitle
            eyebrow="WEALTH JOURNEY"
            title="مسیر شکل‌گیری ثروت"
          />

          <div className="relative space-y-4 border-r border-[#b9f27c]/30 pr-6">
            {person.wealthJourney.map((item) => (
              <article
                key={item.year}
                className="relative rounded-2xl border border-white/10 bg-white/[0.025] p-5"
              >
                <span className="absolute -right-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#b9f27c] bg-[#080b09]" />

                <p className="text-xs font-bold text-[#b9f27c]">
                  {item.year}
                </p>

                <h3 className="mt-2 font-bold">
                  {item.titleFa}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  {item.descriptionFa}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* PHILANTHROPY */}
        <section className="mt-14">
          <SectionTitle
            eyebrow="PHILANTHROPY"
            title="فعالیت‌های بشردوستانه"
            subtitle="بخش مهمی از میراث وارن بافت به تعهدات خیریه و کمک‌های بشردوستانه مربوط می‌شود."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {person.philanthropy.map((item) => (
              <article
                key={`${item.year}-${item.title}`}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#142017] to-[#0c100d] p-5"
              >
                <p className="text-xs font-bold text-[#b9f27c]">
                  {item.year}
                </p>

                <h3 className="mt-3 font-bold">
                  {item.titleFa}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  {item.descriptionFa}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* TIMELINE */}
        <section className="mt-14">
          <SectionTitle
            eyebrow="LIFE TIMELINE"
            title="خط زمانی زندگی وارن بافت"
          />

          <div className="overflow-hidden rounded-2xl border border-white/10">
            {person.timeline.map((item, index) => (
              <div
                key={`${item.date}-${index}`}
                className="grid gap-3 border-b border-white/10 p-5 last:border-0 md:grid-cols-[150px_1fr]"
              >
                <p className="text-sm font-bold text-[#b9f27c]">
                  {item.date}
                </p>

                <div>
                  <h3 className="font-bold">
                    {item.titleFa}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-white/55">
                    {item.descriptionFa}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LEGACY */}
        <section className="mt-14" id="legacy">
          <SectionTitle
            eyebrow="ECONOMIC LEGACY"
            title="میراث اقتصادی وارن بافت"
          />

          <div className="rounded-3xl border border-[#b9f27c]/20 bg-gradient-to-br from-[#172219] to-[#0b0f0c] p-6 md:p-9">
            <div className="grid gap-4 md:grid-cols-2">
              {person.legacyFa.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-3 rounded-xl border border-white/10 bg-black/20 p-4"
                >
                  <span className="text-lg text-[#b9f27c]">
                    ✦
                  </span>

                  <p className="text-sm leading-7 text-white/75">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOURCES */}
        <section className="mt-14">
          <SectionTitle
            eyebrow="DOCUMENTS & SOURCES"
            title="اسناد و منابع"
            subtitle="منابعی برای مطالعه بیشتر درباره زندگی و میراث وارن بافت."
          />

          <div className="grid gap-3 md:grid-cols-2">
            {person.sources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-[#b9f27c]/40"
              >
                <span className="text-sm text-white/70 group-hover:text-white">
                  {source.labelFa}
                </span>

                <span className="shrink-0 text-[#b9f27c]">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 border-t border-white/10 pt-7 text-center">
          <p className="text-sm font-bold tracking-[0.25em] text-[#b9f27c]">
            ECONOVA
          </p>

          <p className="mt-3 text-xs text-white/40">
            Independent Wealth & Economic History Archive
          </p>

          <p className="mt-2 text-xs text-white/30">
            صفحه اختصاصی وارن بافت · آرشیو ویژه اکونوا
          </p>

          <a
            href="/historical-billionaires"
            className="mt-5 inline-block text-xs text-white/50 hover:text-[#b9f27c]"
          >
            بازگشت به آرشیو تاریخی میلیاردرها
          </a>
        </footer>
      </div>
    </main>
  );
}
