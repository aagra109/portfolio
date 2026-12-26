import { ArrowUpRight } from "lucide-react";
import { resume } from "@/content/introduction";
import { seoConfig } from "@/lib/seo";
import { externalLinkProps } from "@/lib/utils";

const navigation = ["About", "Skills", "Experience"];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-10">
        <a
          href="#about"
          aria-label={`${seoConfig.authorName}, home`}
          className="hidden sm:inline-flex font-space-grotesk text-2xl font-bold tracking-[-0.08em]"
        >
          AA
        </a>
        <nav
          className="flex items-center gap-3 min-[375px]:gap-5 sm:gap-8"
          aria-label="Main"
        >
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="underline-link py-3 text-[13px] min-[375px]:text-sm font-semibold"
            >
              <span>{item}</span>
            </a>
          ))}
        </nav>
        <a
          href={resume.href}
          {...externalLinkProps(resume.href)}
          className="outbound-link flex items-center gap-1.5 rounded-lg bg-foreground px-2.5 py-2.5 text-xs min-[375px]:text-sm font-semibold text-background transition-colors hover:bg-stone-700 focus-visible:bg-stone-700 focus-visible:outline-foreground active:bg-stone-800 sm:px-4"
        >
          {resume.label} <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </header>
  );
}
