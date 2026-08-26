import { motion } from "framer-motion";

export default function Section({ id, index, title, aside, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="mb-4 flex items-baseline justify-between gap-3"
      >
        <h2 className="flex items-baseline gap-3 font-serif text-2xl">
          <span className="font-mono text-[12px] font-normal tracking-widest text-[var(--soft)]">
            {index}
          </span>
          {title}
        </h2>
        {aside}
      </motion.div>
      {children}
    </section>
  );
}
