import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="02"
      title="Projects"
      aside={
        <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
          ( things i've built )
        </span>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </Section>
  );
}
