import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowLeftRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./icons";
import { profile, socials } from "../data/content";

export default function Hero() {
  const [showNicky, setShowNicky] = useState(false);
  return (
    <section id="top" className="pt-6 pb-14 sm:pt-10 sm:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <div className="relative -mx-4 h-48 overflow-hidden sm:-mx-6 sm:h-64 md:h-72">
          <img
            src="/logo1.jpg"
            alt="Banner"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/20 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[var(--bg)]/70 to-transparent" />
        </div>

        <div className="relative -mt-12 sm:-mt-14">
        <h1 className="font-serif text-5xl font-bold leading-tight sm:text-6xl">
          {showNicky ? (
            <span className="inline-flex flex-wrap items-baseline gap-0">
              <span className="relative pr-6">
                Nicky
                <button
                  onClick={() => setShowNicky((v) => !v)}
                  aria-label="Swap name"
                  className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full border border-dashed border-[var(--line)] bg-[#2a2a2a] text-[#39FF14] transition-colors hover:border-[#39FF14]/50 hover:text-[#39FF14]"
                >
                  <ArrowLeftRight size={11} />
                </button>
              </span>
              <span className="whitespace-nowrap font-mono text-[10px] font-normal tracking-wide text-[#00BFFF]">
                Nikil and Nicky seemed like two people. The truth was, one was just everything the other wished he could be.
              </span>
            </span>
          ) : (
            <span className="relative pr-6">
              {profile.name.split(" ")[0]}{" "}
              <span className="italic text-[var(--muted)]">{profile.name.split(" ")[1]}</span>
              <button
                onClick={() => setShowNicky((v) => !v)}
                aria-label="Swap name"
                className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full border border-dashed border-[var(--line)] bg-[#2a2a2a] text-[#39FF14] transition-colors hover:border-[#39FF14]/50 hover:text-[#39FF14]"
              >
                <ArrowLeftRight size={11} />
              </button>
            </span>
          )}
        </h1>

        {!showNicky && (
          <p className="mt-1 font-mono text-[10px] font-normal tracking-wide text-[#00BFFF]">
            Your friendly neighborhood Spidey
          </p>
        )}

        <p className="mt-3 font-mono text-[13px] uppercase tracking-widest text-[var(--soft)]">
          {profile.role}
        </p>

        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">
          Passionate about <span className="font-semibold text-[#39FF14]">LLMs</span>, pretraining, efficient fine-tuning, and inference. Enjoy building practical AI systems.
        </p>

        <p className="mt-4 flex items-center gap-1.5 font-mono text-[12px] text-[var(--soft)]">
          <MapPin size={13} />
          {profile.location}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group flex items-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2.5 text-[13px] font-semibold text-[var(--bg)] transition-transform hover:-translate-y-0.5"
          >
            View my work
            <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
          </a>
          <div className="flex items-center gap-1">
            {[
              { Icon: GithubIcon, href: socials.github, label: "GitHub" },
              { Icon: LinkedinIcon, href: socials.linkedin, label: "LinkedIn" },
              { Icon: XIcon, href: socials.twitter, label: "X" },
              { Icon: Mail, href: socials.email, label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--soft)] hover:text-[var(--fg)]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        </div>
      </motion.div>
    </section>
  );
}
