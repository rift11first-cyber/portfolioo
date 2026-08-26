import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full flex-col justify-between rounded-xl border border-dashed border-[var(--line)] bg-transparent p-5 transition-colors duration-200 hover:border-[var(--soft)]"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col items-start gap-1">
            <span
              className={`font-mono text-[9px] font-semibold uppercase tracking-wider ${
                project.status === "Completed"
                  ? "text-emerald-400"
                  : project.status === "In Progress"
                    ? "text-sky-400"
                    : "text-amber-400"
              }`}
            >
              {project.status}
            </span>
            {project.tag && (
              <span className="font-mono text-[9px] lowercase tracking-wide text-[var(--muted)]">
                {project.tag}
              </span>
            )}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--soft)]">
            {project.categories[0]}
          </span>
        </div>

        <h3 className="mt-3 text-[16px] font-semibold leading-snug">{project.title}</h3>
        {project.blurb && (
          <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted)]">{project.blurb}</p>
        )}
        {project.detail && (
          <p className="mt-2 border-l-2 border-dashed border-[var(--line)] pl-3 font-mono text-[11px] leading-relaxed text-[var(--soft)]">
            {project.detail}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-[var(--line)] pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded border border-dashed border-[var(--line)] bg-[var(--chip)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2.5 text-[var(--soft)]">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              className="transition-all hover:-translate-y-0.5 hover:text-[var(--fg)]"
            >
              <ExternalLink size={16} />
            </a>
          )}
          {project.links.source && (
            <a
              href={project.links.source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} repository`}
              className="transition-all hover:-translate-y-0.5 hover:text-[var(--fg)]"
            >
              <GithubIcon size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
