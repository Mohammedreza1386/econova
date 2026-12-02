
import Image from "next/image";
import Link from "next/link";
import { historicalBillionaires } from "./data";

export const metadata = {
  title: "میلیاردرهای تاریخی | Historical Billionaires | Econova",
  description:
    "آرشیو زندگی، دستاوردها و میراث اقتصادی تأثیرگذارترین میلیاردرهای تاریخ.",
};

export default function HistoricalBillionairesPage() {
  return (
    <main className="min-h-screen bg-[#070a08] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/billionaires"
            className="text-sm text-[#b9f27c] transition hover:text-white"
          >
            ← میلیاردرهای زنده | Live Billionaires
          </Link>
          <span className="text-xs tracking-[0.3em] text-[#b9f27c]">
            ECONOVA ARCHIVE
          </span>
        </div>

        <section className="mb-16 max-w-4xl">
          <p className="mb-4 text-sm tracking-widest text-[#b9f27c]">
            PRESERVING ECONOMIC HISTORY
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            میلیاردرهای{" "}
            <span className="text-[#b9f27c]">تاریخی</span>
          </h1>

          <p className="mt-3 text-xl font-light text-gray-400">
            Historical Billionaires
          </p>

          <p
            dir="rtl"
            className="mt-7 max-w-3xl text-base leading-9 text-gray-300"
          >
            آرشیوی مستقل برای ثبت زندگی، دستاوردهای تجاری، مسیر ثروت و میراث
            ماندگار چهره‌های تأثیرگذار تاریخ مالی و اقتصادی جهان.
          </p>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-500">
            An independent archive documenting the lives, business
            achievements, wealth journeys and lasting legacies of influential
            figures in economic history.
          </p>
        </section>

        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
          <h2 className="text-xl font-semibold">
            چهره‌های ثبت‌شده در آرشیو
          </h2>
          <span className="text-sm text-gray-500">
            {historicalBillionaires.length} Profiles
          </span>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {historicalBillionaires.map((person) => (
            <Link
              key={person.slug}
              href={`/historical-billionaires/${person.slug}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d130f] transition duration-300 hover:-translate-y-1 hover:border-[#b9f27c]/50"
            >
              <div className="relative h-72 w-full overflow-hidden bg-[#17251a]">
                <Image
                  src={person.imageUrl}
                  alt={person.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-xs text-[#b9f27c]">
                  HISTORICAL
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold transition group-hover:text-[#b9f27c]">
                  {person.name}
                </h3>

                <p dir="rtl" className="mt-2 text-lg text-gray-300">
                  {person.nativeName}
                </p>

                <p dir="rtl" className="mt-4 text-sm text-[#b9f27c]">
                  {person.epithetFa}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {person.epithet}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-gray-500">
                  <span dir="rtl">مشاهده زندگی‌نامه و میراث</span>
                  <span>VIEW PROFILE →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <footer className="mt-20 border-t border-white/10 pt-7 text-center text-xs text-gray-600">
          ECONOVA · HISTORICAL BILLIONAIRES ARCHIVE
        </footer>
      </div>
    </main>
  );
}
