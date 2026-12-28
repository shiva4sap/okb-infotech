import React, { useState } from "react";
import { ChevronDown, ChevronUp, MessageSquare } from "lucide-react";
import { FAQS } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-slate-50 py-14 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/40 sm:py-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
            A few quick answers
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl dark:text-white">
            Before we get started
          </h2>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
            A few things clients usually ask us.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-2 text-left" id="faq-accordions">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-205/60 dark:border-slate-800 bg-white dark:bg-slate-950/60 overflow-hidden shadow-sm"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors cursor-pointer"
                  id={`faq-toggle-${idx}`}
                >
                  <span className="font-display font-bold text-slate-900 dark:text-slate-100 pr-5 text-sm sm:text-base">
                    {faq.question}
                  </span>
                  <div className="shrink-0 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-905 text-slate-500 dark:text-slate-400">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated Answer Box */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-slate-600 dark:text-slate-350 leading-relaxed border-t border-slate-100 dark:border-slate-900 font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
