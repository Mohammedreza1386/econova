
import type { Metadata } from "next";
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

  const title = `${person.name} Biography & Legacy | Econova`;
  const description =
    `Explore ${person.name}'s life, business achievements, ` +
    `investment philosophy and historical economic legacy.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/historical-billionaires/${person.slug}`,
    },
    openGraph: {
      type: "profile",
      title,
      description,
      siteName: "Econova",
      url: `${SITE_URL}/historical-billionaires/${person.slug}`,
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

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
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

  if (!person) {
    notFound();
  }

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
    url: canonical,
    worksFor: {
      "@type": "Organization",
      name: person.company,
    },
  };

  const safeSchema = JSON.stringify(schema).replace(
    /</g,
    "\\u003c"
  );

  return (
    <main className="min-h-screen bg-[#070a08] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeSchema,
        }}
      />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/historical-billionaires"
            className="text-sm text-[#b9f27c] hover:text-white"
          >
            ← Historical Billionaires
          </Link>

          <span className="rounded-full border border-[#b9f27c]/30 px-4 py-2 text-xs tracking-wider text-[#b9f27c]">
            ECONOVA HISTORICAL ARCHIVE
          </span>
        </div>

        <section className="mb-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#17251a] via-[#0d120e] to-[#080b09] p-7 md:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-3xl border border-[#b9f27c]/40 bg-[#b9f27c]/10 text-4xl font-bold text-[#b9f27c] md:h-40 md:w-40 md:text-5xl">
              {person.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </div>

            <div className="min-w-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#b9f27c]">
                Historical Billionaire
              </p>

              <h1 className="mb-3 text-4xl font-bold md:text-6xl">
                {person.name}
              </h1>

              <p className="mb-5 text-lg text-gray-400">
                {person.nativeName}
              </p>

              <p className="text-sm leading-7 text-gray-300 md:text-base">
                {person.epithet}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-300">
                  {person.nationality}
                </span>

                <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-300">
                  {person.company}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-5 text-2xl font-bold">
            Biography
          </h2>

          <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-6 md:p-8">
            <p className="text-base leading-9 text-gray-300">
              {person.summary}
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-5 text-2xl font-bold">
            Life Overview
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-3 text-xs text-gray-500">
                Date of Birth
              </p>
              <p className="text-lg font-semibold text-[#b9f27c]">
                {formatDate(person.born)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-3 text-xs text-gray-500">
                Date of Passing
              </p>
              <p className="text-lg font-semibold text-[#b9f27c]">
                {formatDate(person.died)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-3 text-xs text-gray-500">
                Age
              </p>
              <p className="text-2xl font-bold text-white">
                {person.ageAtDeath}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d120e] p-5">
              <p className="mb-3 text-xs text-gray-500">
                Main Company
              </p>
              <p className="text-lg font-semibold text-white">
                {person.company}
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            Economic Legacy
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {person.legacy.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-white/10 bg-[#0d120e] p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#b9f27c]/10 text-sm font-bold text-[#b9f27c]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="text-sm leading-7 text-gray-300">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            Historical Timeline
          </h2>

          <div className="relative space-y-0 border-l border-[#b9f27c]/30 pl-6">
            {person.timeline.map((event, index) => (
              <div
                key={`${event.date}-${index}`}
                className="relative pb-9 last:pb-0"
              >
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-[#b9f27c] bg-[#070a08]" />

                <p className="mb-2 text-sm font-bold text-[#b9f27c]">
                  {event.date}
                </p>

                <h3 className="mb-2 text-lg font-semibold">
                  {event.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-5 text-2xl font-bold">
            Historical Sources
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
                  <span>{source.label}</span>
                  <span className="text-[#b9f27c]">↗</span>
                </a>
              ))}
            </div>

            <p className="mt-6 text-xs leading-6 text-gray-500">
              Historical information is presented for educational
              and research purposes. Wealth estimates and estate
              valuations require separate dated documentation.
            </p>
          </div>
        </section>

        <div className="border-t border-white/10 pt-8">
          <Link
            href="/historical-billionaires"
            className="inline-flex rounded-xl border border-[#b9f27c]/40 px-5 py-3 text-sm text-[#b9f27c] transition hover:bg-[#b9f27c]/10"
          >
            ← Back to Historical Archive
          </Link>
        </div>

        <footer className="mt-16 border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          Econova · Historical Billionaires Archive
        </footer>
      </div>
    </main>
  );
}
