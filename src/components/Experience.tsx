import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/content/experience";
import { externalLinkProps } from "@/lib/utils";
import RevealGroup from "./ui/RevealGroup";

const firstDetailedRole = experiences.find(
  (exp) => exp.points.length > 0 || exp.skills.length > 0,
);

export default function Experience() {
  return (
    <section
      id="experience"
      className="mt-14 scroll-mt-16 bg-foreground text-background sm:mt-20 sm:scroll-mt-[72px]"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-20">
        <h2 className="flex items-center gap-3 text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="h-6 w-1.5 bg-primary sm:h-7" />
          Experience
        </h2>
        <RevealGroup className="mt-9 border-y border-white/25 divide-y divide-white/15">
          {experiences.map((exp, index) => {
            const role = (
              <span className="grid flex-1 items-baseline gap-1 lg:grid-cols-[1fr_auto] lg:gap-4">
                <span className="font-space-grotesk text-base leading-7 font-medium tracking-tight sm:text-lg">
                  {exp.role}
                </span>
                <span className="text-sm tabular-nums text-stone-300">
                  {exp.duration}
                </span>
              </span>
            );
            return (
              <article
                key={`${exp.company}-${exp.duration}`}
                style={{ animationDelay: `${Math.min(index, 3) * 35}ms` }}
                className="experience-card grid items-start gap-3 py-6 md:grid-cols-[32%_1fr] md:gap-6 md:py-7"
              >
                <div>
                  <h3 className="text-xl leading-7 font-semibold tracking-tight sm:text-[1.375rem]">
                    <a
                      href={exp.companyUrl}
                      {...externalLinkProps(exp.companyUrl)}
                      className="underline-link outbound-link inline-flex items-center gap-1.5 text-primary transition-colors hover:text-terracotta-bright focus-visible:text-terracotta-bright active:text-terracotta-bright"
                    >
                      <span>{exp.company}</span>
                      <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-stone-300">{exp.location}</p>
                </div>
                {exp.points.length > 0 || exp.skills.length > 0 ? (
                  <details open={exp === firstDetailedRole} className="group">
                    <summary className="-my-2 flex cursor-pointer list-none items-start gap-3 py-2 transition-colors hover:text-terracotta-bright focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-4 [&::-webkit-details-marker]:hidden">
                      {role}
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        className="mt-1 size-5 shrink-0 group-open:text-primary"
                      >
                        <path d="M5 12h14" />
                        <path
                          d="M12 5v14"
                          className="origin-center group-open:rotate-90 motion-safe:transition-transform motion-safe:duration-200"
                        />
                      </svg>
                    </summary>
                    {exp.points.length > 0 && (
                      <ul className="mt-5 space-y-3 pl-4 list-disc marker:text-primary">
                        {exp.points.map((point, pointIndex) => (
                          <li
                            key={point}
                            style={{ animationDelay: `${pointIndex * 40}ms` }}
                            className="pl-1 text-[0.95rem] leading-relaxed text-stone-200"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.skills.length > 0 && (
                      <p className="mt-5 text-sm font-medium leading-6 text-stone-300">
                        {exp.skills.join(" · ")}
                      </p>
                    )}
                  </details>
                ) : (
                  <div className="lg:pr-9">{role}</div>
                )}
              </article>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
