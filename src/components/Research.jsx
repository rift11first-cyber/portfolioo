import { motion } from "framer-motion";
import Section from "./Section";

export default function Research() {
  return (
    <Section
      id="research"
      index="04"
      title="Research"
      aside={
        <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
          ( in progress )
        </span>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="rounded-xl border border-dashed border-[var(--line)] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-[14px] font-semibold leading-snug">
            Dual-Channel ADSR-Aware Framework for Audio Deepfake Detection
          </h3>
          <span className="shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-amber-400">
            Under Construction
          </span>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-[var(--muted)]">
          This research proposes a dual-channel ADSR-aware framework for audio deepfake detection that combines temporal envelope analysis, reverberation characteristics, and deep learning techniques to identify AI-generated speech. By integrating acoustic and temporal features, the study aims to improve detection accuracy and robustness against sophisticated and previously unseen deepfake audio attacks, contributing to more reliable voice authentication and digital security systems.
        </p>
      </motion.div>
    </Section>
  );
}
