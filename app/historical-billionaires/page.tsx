
import Link from "next/link";
import { historicalBillionaires } from "./data";

export const metadata = {
  title: "Historical Billionaires | Econova",
  description:
    "Explore the lives, achievements and economic legacies of history's most influential billionaires.",
};

export default function HistoricalBillionairesPage() {
  return (
    <main className="min-h-screen bg-[#070a08] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/billionaires"
            className="text-sm text-[#b9f27c] transition hover:text-white"
          >
            ← Live Billionaires
          </Link>

          <span className="rounded-full border border-[#b9f27c]/30 px-4 py-2 text-xs tracking-wider text-[#b9f27c]">
            ECONOVA ARCHIVE
          </span>
        </div>

        <section className="mb-14 max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#b9f27c]">
            Preserving Economic History
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Historical
            <span className="block text-[#b9f27c]">
              Billionaires
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            An independent archive documenting the lives, business
            achievements, wealth journeys and lasting legacies of
            influential figures in financial history.
          </p>
        </section>

        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <h2 className="text-xl font-semibold">
              Historical Profiles
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Documented lives and economic legacies
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {historicalBillionaires.length} Profiles
          </span>
        </div>

        {historicalBillionaires.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
            <p className="text-gray-400">
              Historical profiles will be added soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {historicalBillionaires.map((person) => (
              <Link
                key={person.slug}
                href={`/historical-billionaires/${person.slug}`}
                className="group rounded-2xl border border-white/10 bg-[#0d120e] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b9f27c]/50 hover:bg-[#111a12]"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#b9f27c]/30 bg-[#b9f27c]/10 text-xl font-bold text-[#b9f27c]">
                    {person.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-gray-400">
                    Historical
                  </span>
                </div>

                <h3 className="mb-2 text-xl font-bold transition group-hover:text-[#b9f27c]">
                  {person.name}
                </h3>

                <p className="mb-4 text-sm text-gray-500">
                  {person.nativeName}
                </p>

                <p className="mb-5 text-sm leading-7 text-gray-400">
                  {person.epithet}
                </p>

                <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-gray-500">
                  <div className="flex justify-between gap-3">
                    <span>Born</span>
                    <span className="text-gray-300">
                      {person.born.slice(0, 4)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span>Died</span>
                    <span className="text-gray-300">
                      {person.died.slice(0, 4)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span>Known for</span>
                    <span className="max-w-[60%] text-right text-gray-300">
                      {person.company}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-sm font-medium text-[#b9f27c]">
                  <span>Explore Profile</span>
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <footer className="mt-20 border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          Econova Historical Billionaires Archive
        </footer>
      </div>
    </main>
  );
}
