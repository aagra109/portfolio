import {
  BrainCircuit,
  FlaskConical,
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
  brain: BrainCircuit,
  testing: FlaskConical,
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
      <RevealGroup className="mt-6 grid gap-px overflow-hidden rounded-xl bg-stone-700 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = skillGroupIconMap[group.icon];
          return (
            <div
              key={group.title}
              style={{ animationDelay: `${index * 45}ms` }}
              className="skill-card group bg-foreground p-5 text-background transition-colors hover:bg-stone-800 lg:p-6"
            >
              <div className="flex items-center gap-3">
                <Icon
                  aria-hidden
                  className="size-6 shrink-0 text-primary motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:scale-105"
                />
                <h3 className="text-base font-semibold tracking-tight xl:text-lg">
                  {group.title}
                </h3>
              </div>
              <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-stone-200">
                {group.skills.join(", ")}
              </p>
            </div>
          );
        })}
      </RevealGroup>
    </section>
  );
}
