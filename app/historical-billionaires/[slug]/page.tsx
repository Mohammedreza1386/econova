
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHistoricalBillionaire } from "../data";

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

export default async function HistoricalBillionaireProfile({
  params,
}: PageProps) {
  const { slug } = await params;
  const person = getHistoricalBillionaire(slug);

  if (!person) notFound();

  const canonical =
    `${SITE_URL}/historical-billionaires/${person.slug}`;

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

        {/* Profile hero */}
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

        {/* Biography */}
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

        {/* Life overview */}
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

        {/* Economic legacy */}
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

        
        {/* Investment Highlights */}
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

        {/* Philanthropy */}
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

        {/* Wealth Journey */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            مسیر تاریخی ثروت | Wealth Journey
          </h2>

          <div className="relative space-y-5">
            {person.wealthJourney.map((item, index) => (
              <article
                key={`${item.year}-${index}`}
                className="rounded-2xl border border-white/10 bg-[#0d120e] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b9f27c]/10 text-sm font-bold text-[#b9f27c]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-bold text-[#b9f27c]">
                    {item.year}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold">
                  {item.title}
                </h3>
                <h4 dir="rtl" className="mt-2 text-base font-semibold text-[#b9f27c]">
                  {item.titleFa}
                </h4>
                <p dir="rtl" className="mt-4 text-sm leading-8 text-gray-300">
                  {item.descriptionFa}
                </p>
                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>
        

        {/* Timeline */}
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

        {/* Sources */}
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

        <div className="border-t border-white/10 pt-8">
          <Link
            href="/historical-billionaires"
            className="inline-flex rounded-xl border border-[#b9f27c]/40 px-5 py-3 text-sm text-[#b9f27c] transition hover:bg-[#b9f27c]/10"
          >
            ← بازگشت به آرشیو تاریخی
          </Link>
        </div>

        <footer className="mt-16 border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          Econova · Historical Billionaires Archive
          <p className="mt-2">آرشیو تاریخی میلیاردرهای اکونوا</p>
        </footer>
      </div>
    </main>
  );
}
