import { motion } from "framer-motion";

export default function Navbar() {
  const links = ["About", "Open Source", "Projects", "Research", "Achievements", "Skills", "Contact"];

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 sm:px-6">
        <span aria-hidden className="w-8" />

        <div className="hidden items-center gap-3 sm:flex md:gap-5">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replaceAll(" ", "-")}`}
              className="text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {l}
            </a>
          ))}
        </div>

        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--chip)] font-serif text-[15px] font-bold">
          N
        </span>
      </nav>
    </motion.header>
  );
}
