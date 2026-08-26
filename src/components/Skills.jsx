import { motion } from "framer-motion";
import Section from "./Section";
import { skillGroups } from "../data/content";

function initials(skill) {
  if (skill === "C++") return "C++";
  const parts = skill.split(/[\s/]+/);
  if (parts.length === 1) return skill.slice(0, 2).toUpperCase();
  return parts.map((w) => w[0]).join("").slice(0, 3).toUpperCase();
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="05"
      title="Tech Stack"
      aside={
        <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
          ( what i work with )
        </span>
      }
    >
      <div className="space-y-5 rounded-xl border border-dashed border-[var(--line)] p-6">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: gi * 0.08 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-start"
          >
            <span className="w-40 shrink-0 pt-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--soft)]">
              {group.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex cursor-default items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-2.5 py-1.5 font-mono text-[12px] text-[var(--muted)] transition-colors hover:border-[var(--soft)] hover:text-[var(--fg)]"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-[4px] border border-[var(--line)] bg-[var(--chip)] font-mono text-[8px] font-bold leading-none text-[var(--soft)]">
                    {initials(skill)}
                  </span>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
