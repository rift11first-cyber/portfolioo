import { motion } from "framer-motion";
import Section from "./Section";
import { profile } from "../data/content";

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      title="About"
      aside={
        <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
          ( who am i )
        </span>
      }
    >
      <div className="space-y-4">
        {profile.bio.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--muted)]"
          >
            <span className="mr-2 font-mono text-[var(--soft)]">&gt;</span>
            {p}
          </motion.p>
        ))}
      </div>



      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="mt-6 font-mono text-[11px] text-[var(--soft)]"
      >
        B.Tech Computer Science — Amrita Vishwa Vidyapeetham · Aug 2023 – May 2027
      </motion.p>
    </Section>
  );
}
