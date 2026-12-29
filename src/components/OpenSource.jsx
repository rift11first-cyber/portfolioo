import Section from "./Section";
import { contribution } from "../data/content";

export default function OpenSource() {
  return (
    <Section id="open-source" index="02" title="Open Source">
      <article className="rounded-xl border border-dashed border-[var(--line)] p-5">
        <header className="flex items-center gap-3">
          <img src="/t3-code.png" alt="" width="44" height="44" className="rounded-xl" />
          <div className="flex-1">
            <h3 className="font-semibold">T3 Code</h3>
            <p className="text-xs text-[var(--muted)]">AI coding agent platform · 116K+ GitHub stars</p>
          </div>
          <span className="font-mono text-xs text-emerald-400">Merged</span>
        </header>
        <h4 className="mt-5 font-medium">OpenCode usage-limit handling</h4>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{contribution.blurb}</p>
        <footer className="mt-4 flex flex-wrap gap-x-5 gap-y-3 border-t border-dashed border-[var(--line)] pt-4 text-xs">
          {contribution.links.map(({ label, url }) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {label} <span aria-hidden>↗</span>
            </a>
          ))}
        </footer>
      </article>
    </Section>
  );
}
