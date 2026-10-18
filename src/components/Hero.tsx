import React from "react";
import { ArrowRight, Sparkles, CheckCircle, Rocket, MessageSquareText } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  scrollToSection: (id: string) => void;
}

export default function Hero({ scrollToSection }: HeroProps) {
  const features = [
    "Custom websites",
    "Business automation",
    "CRM and ERP support",
    "AI integrations",
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 pt-28 pb-20 transition-colors duration-300 dark:bg-slate-950"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute -right-16 bottom-8 h-96 w-96 rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7" id="hero-text-block">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-sky-700"
            >
              <Sparkles className="h-3.5 w-3.5" />
              OKB INFOTECH
            </motion.div>

            <div className="mt-6 space-y-5">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
              >
                Custom digital solutions for businesses that need to work smarter.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300"
              >
                We help startups, SMEs, and growing organizations turn business requirements and manual work into practical websites, applications, automations, and digital systems that are easier to manage.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mt-6 flex flex-wrap gap-2"
              id="hero-value-props"
            >
              {features.map((feature, index) => (
                <span
                  key={index}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {feature}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
              id="hero-ctas"
            >
              <button
                onClick={() => scrollToSection("contact")}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-sky-600/15 transition hover:bg-sky-500"
              >
                Book a Free Consultation
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                View Our Work
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
            id="hero-board-graphic"
          >
            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_30px_80px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  project brief
                </span>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      Business requirement
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      active
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    Customer enquiry flow, website clarity, and business automation without unnecessary complexity.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80">
                    <Rocket className="mb-3 h-5 w-5 text-sky-600" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Strategy
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">Requirements mapping</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80">
                    <MessageSquareText className="mb-3 h-5 w-5 text-sky-600" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Engagement
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">Lead capture + WhatsApp</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/80">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Delivery scope
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">
                      tailored
                    </span>
                  </div>
                  <div className="space-y-2">
                    {[
                      "Website development",
                      "CRM and ERP support",
                      "Automation workflows",
                      "Long-term support",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
