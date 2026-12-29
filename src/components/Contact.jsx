import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./icons";
import Section from "./Section";
import { profile, socials } from "../data/content";

const tiles = [
  {
    label: "GitHub",
    href: socials.github,
    Icon: GithubIcon,
    sub: `@${socials.github.split("/").pop()}`,
  },
  {
    label: "LinkedIn",
    href: socials.linkedin,
    Icon: LinkedinIcon,
    sub: "/in/nikilm",
  },
  {
    label: "X",
    href: socials.twitter,
    Icon: XIcon,
    sub: "@nicky_1020",
  },
  {
    label: "Email",
    href: socials.email,
    Icon: Mail,
    sub: profile.email,
  },

];

export default function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      title="Contact"
      aside={
        <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
          ( let's talk )
        </span>
      }
    >
      <div className="flex flex-col border-y border-dashed border-[var(--line)] divide-y divide-dashed divide-[var(--line)] sm:flex-row sm:divide-x sm:divide-y-0">
        {tiles.map(({ label, href, Icon, sub }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 items-center gap-3 px-4 py-4 transition-colors hover:bg-[var(--chip)] sm:justify-center sm:px-3"
          >
            <Icon size={15} className="shrink-0 text-[var(--soft)] transition-colors group-hover:text-[var(--fg)]" />
            <span className="min-w-0">
              <span className="flex items-center gap-1 text-[13px] font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--fg)]">
                {label}
                <ArrowUpRight
                  size={11}
                  className="shrink-0 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </span>
              <span className="block truncate font-mono text-[10px] text-[var(--soft)]">
                {sub}
              </span>
            </span>
          </a>
        ))}
      </div>

      <p className="mt-6 text-center font-mono text-[11px] text-[var(--soft)]">
        Prefer email? Reach me at{" "}
        <a href={socials.email} className="text-[var(--muted)] underline decoration-dashed decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--fg)]">
          {profile.email}
        </a>
      </p>
    </Section>
  );
}
