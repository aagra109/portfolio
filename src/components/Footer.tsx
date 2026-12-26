import { socialLinks } from "@/content/introduction";
import { externalLinkProps } from "@/lib/utils";
import { socialIconMap } from "./social-icons";

export default function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto flex w-full max-w-6xl px-5 sm:px-10 flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Let’s connect.</h2>
          <p className="mt-1 text-sm text-stone-700">
            Open to exploring new opportunities
          </p>
        </div>
        <nav
          className="flex items-center justify-center gap-3"
          aria-label="Social links"
        >
          {socialLinks.map((social) => {
            const Icon = socialIconMap[social.icon];

            return (
              <a
                key={social.label}
                href={social.href}
                {...externalLinkProps(social.href)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/60 transition-colors duration-200 hover:bg-foreground/5 hover:text-foreground"
                aria-label={social.label}
                title={social.label}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
