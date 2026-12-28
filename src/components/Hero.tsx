import React from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { LIVE_PROJECTS } from "../data";

interface HeroProps {
  scrollToSection: (id: string) => void;
}

export default function Hero({ scrollToSection }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#f7f6f2] pb-16 pt-28 transition-colors duration-300 dark:bg-slate-950 sm:pb-20"
    >
      <div className="pointer-events-none absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full border border-sky-900/5 dark:border-white/5" />
      <div className="pointer-events-none absolute -right-20 -top-16 h-80 w-80 rounded-full border border-sky-900/5 dark:border-white/5" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
            Independent digital studio · India
          </p>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-[3.6rem] dark:text-white">
            Digital tools that make business simpler.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
            We build thoughtful websites, online stores, and custom systems around the way your team works — then stay close through launch and beyond.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => scrollToSection("contact")}
              className="group inline-flex items-center gap-3 rounded-lg bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-100"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection("work")}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-white/70 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900"
            >
              Explore our work
              <ArrowDownRight className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-8 text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
            Websites <span className="px-1.5 text-sky-600">/</span> E-commerce{" "}
            <span className="px-1.5 text-sky-600">/</span> Business software{" "}
            <span className="px-1.5 text-sky-600">/</span> Automation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900 sm:p-7">
            <div className="flex items-end justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  A selection of recent work
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  Made for real businesses.
                </h2>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {LIVE_PROJECTS.map((project) => (
                <button
                  type="button"
                  key={project.id}
                  onClick={() => scrollToSection("work")}
                  className="group flex h-28 flex-col items-center justify-center gap-2 rounded-xl border border-slate-100 bg-[#fafaf8] p-3 transition hover:border-sky-200 hover:bg-sky-50/50 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-sky-900 dark:hover:bg-slate-900"
                >
                  {project.clientLogo && (
                    <img
                      src={project.clientLogo}
                      alt=""
                      className="max-h-12 w-full max-w-[9rem] object-contain transition-transform group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {project.clientName}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollToSection("work")}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition hover:text-sky-900 dark:text-sky-400 dark:hover:text-sky-300"
            >
              See all selected work <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
