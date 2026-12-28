import React from "react";
import { ArrowRight, ArrowUpRight, BarChart3, Gift, Handshake } from "lucide-react";

interface LOBProps {
  scrollToSection: (id: string) => void;
}

const highlights = [
  {
    icon: Gift,
    title: "Digital gifting",
    description: "A simple way for guests to send Shagun without a paper envelope.",
  },
  {
    icon: BarChart3,
    title: "Clear reconciliation",
    description: "Hosts can keep track of gifts and contributions in one place.",
  },
  {
    icon: Handshake,
    title: "Made for event teams",
    description: "A digital layer for hosts, venues, and celebration partners.",
  },
];

export default function LOB({ scrollToSection }: LOBProps) {
  return (
    <section
      id="lob"
      className="border-y border-slate-200 bg-[#f7f6f2] py-12 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/50 sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
            Line of business
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
            MyShagun
          </h2>
          <p className="mt-2 text-lg font-medium text-amber-700 dark:text-amber-400">
            E-gifting solutions for celebrations.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">
            A thoughtful digital way to give and receive Shagun. MyShagun helps event hosts keep gifts organized and makes reconciliation easier after the celebration.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://www.myshagun.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100"
            >
              Explore MyShagun <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-white/70 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900"
            >
              Build a solution like this <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl bg-[#10264b] p-5 text-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200">
                  MyShagun · E-gifting
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  A more considered way to give.
                </h3>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300 text-[#10264b]">
                <Gift className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-2 divide-y divide-white/10">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4 py-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <h4 className="text-sm font-semibold">{title}</h4>
                    <p className="mt-1 text-xs leading-5 text-slate-300">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
