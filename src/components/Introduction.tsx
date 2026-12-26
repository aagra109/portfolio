import {
  aboutParagraphs,
  heroSubtitle,
  socialLinks,
} from "@/content/introduction";
import { seoConfig } from "@/lib/seo";
import { externalLinkProps } from "@/lib/utils";
import { socialIconMap } from "./social-icons";
import StackIllustration from "./StackIllustration";

export default function Introduction() {
  return (
    <section
      id="about"
      className="hero-grain relative mx-auto grid max-w-6xl grid-cols-[1fr_18%] items-center gap-x-2 px-5 pb-14 pt-24 sm:px-10 sm:pb-20 sm:pt-32 md:grid-cols-[1fr_31%] md:gap-x-8 md:pt-32"
    >
      <div className="contents md:block">
        <h1 className="hero-title -ml-[0.035em] text-[clamp(2rem,11.6vw,6rem)] font-bold leading-none tracking-[-0.065em] md:text-[clamp(3rem,8.1vw,6rem)]">
          {seoConfig.authorName}
        </h1>
        <p className="hero-subtitle col-span-full mt-4 md:mt-5 max-w-xl text-balance font-space-grotesk text-xl font-medium tracking-tight sm:text-2xl sm:leading-snug">
          {heroSubtitle.split(" ").map((word, index) => (
            <span
              key={index}
              style={{ animationDelay: `${180 + index * 95}ms` }}
            >
              {index > 0 && " "}
              {word}
            </span>
          ))}
        </p>
        <div className="col-span-full mt-6 max-w-[39rem] space-y-3 text-pretty text-base leading-relaxed text-stone-700">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="col-span-full mt-5 flex flex-wrap gap-2 sm:gap-3">
          {socialLinks.map((link) => {
            const Icon = socialIconMap[link.icon];
            return (
              <a
                key={link.label}
                href={link.href}
                {...externalLinkProps(link.href)}
                className="contact-link inline-flex items-center gap-1.5 rounded-lg px-2 py-3 text-xs min-[375px]:px-3 min-[375px]:text-sm font-semibold sm:gap-2 sm:px-4"
              >
                <Icon className="size-4" />
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
      <div className="col-start-2 row-start-1">
        <StackIllustration />
      </div>
    </section>
  );
}
