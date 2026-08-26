import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import Section from "./Section";
import { achievements } from "../data/content";

const isWin = (title) => title.toLowerCase().includes("winner");

export default function Achievements() {
  return (
    <Section
      id="achievements"
      index="04"
      title="Achievements"
      aside={
        <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
          ( hackathons & contests )
        </span>
      }
    >
      <div className="grid grid-cols-1 overflow-hidden border-y border-dashed border-[var(--line)] sm:grid-cols-2">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="flex items-start gap-3 border-b border-dashed border-[var(--line)] p-4 sm:border-r sm:[&:nth-child(2n)]:border-r-0 [&:nth-last-child(-n+2)]:sm:border-b-0 last:border-b-0"
          >
            <Trophy
              size={14}
              className={`mt-1 shrink-0 ${isWin(a.title) ? "text-amber-400" : "text-[var(--soft)]"}`}
            />
            <div className="min-w-0">
              <h3 className="text-[13px] font-semibold leading-snug">{a.title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">{a.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
