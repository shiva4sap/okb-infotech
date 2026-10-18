import React from "react";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../data";
import { motion } from "motion/react";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-t border-slate-200/80 bg-white py-24 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-sky-600">
            Client feedback
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Verified client feedback, when it is publicly available
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" />
          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            We do not publish testimonials without consent or without clear business context. If a client prefers to remain private, we keep their information confidential.
          </p>
        </div>

        {TESTIMONIALS.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">No public testimonial is currently published.</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              We will add client feedback only when it is verified and approved for public use.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3" id="testimonials-cards-grid">
            {TESTIMONIALS.map((test) => (
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                key={test.id}
                className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: test.rating ?? 5 }).map((_, index) => (
                      <Star key={`${test.id}-star-${index}`} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-base leading-relaxed text-slate-700 italic dark:text-slate-200">
                    “{test.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    {test.avatar ? (
                      <img
                        src={test.avatar}
                        alt={test.author}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-700 dark:bg-sky-900 dark:text-sky-200">
                        {test.author.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{test.author}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {test.role} · {test.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
