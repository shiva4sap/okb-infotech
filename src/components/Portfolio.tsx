import React from "react";
import { ExternalLink } from "lucide-react";
import { LIVE_PROJECTS } from "../data";
import type { Project } from "../types";
import { motion } from "motion/react";

function ProjectCard({ project }: { project: Project; key?: React.Key }) {
  const projectLogo = project.clientLogo || project.projectImage;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.09)] dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-700"
    >
      <div className="relative flex h-28 items-center justify-center bg-[#f7f6f2] p-5 dark:bg-slate-900 sm:h-36 sm:p-6">
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-slate-600 shadow-sm dark:bg-slate-950/90 dark:text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Live
        </span>
        <span className="absolute right-4 top-4 max-w-[55%] truncate rounded-full border border-slate-200/80 bg-white/75 px-2.5 py-1 text-[9px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-400">
          {project.industry}
        </span>
        {projectLogo ? (
          <img
            src={projectLogo}
            alt={`${project.clientName} logo`}
            className="max-h-24 max-w-[82%] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <span className="font-display text-2xl font-semibold text-slate-700 dark:text-slate-200">
            {project.clientName}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-slate-950 dark:text-white">
            {project.projectTitle}
          </h3>
          <span className="mt-1 shrink-0 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
            {project.category.split("/")[0].trim()}
          </span>
        </div>
        <p className="mt-3 line-clamp-3 min-h-[3.75rem] text-sm leading-5 text-slate-600 dark:text-slate-300">
          {project.projectDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.servicesProvided.slice(0, 2).map((service) => (
            <span
              key={`${project.id}-${service}`}
              className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-300"
            >
              {service}
            </span>
          ))}
        </div>

        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-sky-700 transition hover:text-sky-900 dark:border-slate-800 dark:text-sky-400 dark:hover:text-sky-300"
          >
            View live project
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
      className="border-t border-slate-200 bg-white py-12 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
              Selected work
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl dark:text-white">
              Built around the people who use it.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-300">
            A handful of websites and digital products made for different kinds of businesses.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {LIVE_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
