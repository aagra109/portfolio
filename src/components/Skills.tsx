import {
  CloudCog,
  Code2,
  Database,
  Layers3,
  type LucideIcon,
} from "lucide-react";
import { skillGroups, type SkillGroupIcon } from "@/content/skills";
import RevealGroup from "./ui/RevealGroup";

const skillGroupIconMap = {
  code: Code2,
  layers: Layers3,
  cloud: CloudCog,
  database: Database,
} satisfies Record<SkillGroupIcon, LucideIcon>;

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-28 px-5 sm:px-10"
    >
      <h2 className="flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="h-6 w-1.5 bg-primary sm:h-7" />
        Skills
      </h2>
      <RevealGroup className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {skillGroups.map((group, index) => {
          const Icon = skillGroupIconMap[group.icon];
          return (
            <div
              key={group.title}
              style={{ animationDelay: `${index * 45}ms` }}
              className="skill-card group rounded-xl bg-foreground p-3 pt-4 text-background shadow-sm motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1 sm:p-6"
            >
              <div className="flex flex-col gap-3 border-b border-white/15 pb-4 sm:flex-row sm:items-center">
                <Icon
                  aria-hidden
                  className="size-6 shrink-0 text-primary motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:scale-105"
                />
                <h3 className="text-sm font-semibold tracking-tight min-[370px]:text-base sm:text-lg lg:text-base xl:text-lg">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm font-medium text-stone-200 sm:text-base">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </RevealGroup>
    </section>
  );
}
