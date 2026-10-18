import React from "react";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { LIVE_PROJECTS } from "../data";
import { Project } from "../types";
import { motion } from "motion/react";

const statusStyles = {
  live: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/30 dark:text-emerald-300",
  "in-development": "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-300",
  "coming-soon": "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
};

function ProjectPreviewCard({ project }: { project: Project; key?: React.Key }) {
  const previewValue =
    project.projectImage && project.projectImage.trim()
      ? project.projectImage
      : "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="relative overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <img
          src={previewValue}
          alt={`${project.projectTitle} preview by OKB INFOTECH`}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          {project.status === "live" ? "LIVE" : project.status === "in-development" ? "IN DEVELOPMENT" : "COMING SOON"}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="inline-flex rounded-full border border-white/20 bg-slate-900/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            {project.category}
          </div>
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">{project.clientName || "Project"}</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {project.projectTitle}
            </h3>
          </div>
          <span className={`inline-flex rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] ${statusStyles[project.status]}`}>
            {project.status === "live" ? "Live" : project.status === "in-development" ? "In Development" : "Coming Soon"}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.projectDescription || "Project details will be added as the scope is finalised."}</p>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">What OKB delivered</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(project.servicesProvided.length ? project.servicesProvided : ["Business solution", "Digital delivery"]).map((service, idx) => (
              <span
                key={`${project.id}-service-${idx}`}
                className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Client testimonial</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {project.testimonial || "Client testimonial coming soon."}
          </p>
          {project.testimonialAuthor && (
            <p className="mt-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
              — {project.testimonialAuthor}
              {project.testimonialRole ? `, ${project.testimonialRole}` : ""}
            </p>
          )}
        </div>

        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-sky-600/15 transition hover:bg-sky-500"
          >
            Visit Website
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  return (
    <section
      id="work"
      className="border-t border-slate-200/80 bg-slate-50 py-24 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-sky-600">
            Our Work
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Real Projects. Real Businesses. Real Results.
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" />
          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Explore digital solutions delivered by OKB INFOTECH for businesses across different industries.
          </p>
        </div>

        <div className="mb-16">
          <div className="mb-8 flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-sky-600">
                Live projects
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Completed / Live Projects
              </h3>
            </div>
          </div>

          <div className="grid gap-8 xl:grid-cols-3">
            {LIVE_PROJECTS.map((project) => (
              <ProjectPreviewCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.22em] text-sky-600">Have a project in mind?</p>
          <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
            Let’s discuss how OKB INFOTECH can build the right digital solution for your business.
          </h3>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-sky-600/15 transition hover:bg-sky-500"
          >
            Book a Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
