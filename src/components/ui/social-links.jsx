import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
};

const tones = {
  light: {
    link: "border-border bg-card text-foreground/70 hover:border-primary/30 hover:text-primary focus-visible:outline-ring",
  },
  dark: {
    link: "border-paper/15 bg-white/[0.03] text-paper/70 hover:border-paper/30 hover:text-paper focus-visible:outline-paper",
  },
};

export function SocialLinks({ tone = "light", showLabels = false, className }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map((social) => {
        const Icon = icons[social.id];
        if (!Icon) return null;

        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} (opens in a new tab)`}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                tones[tone].link,
                showLabels ? "h-10 px-4 text-xs font-medium" : "size-11",
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
              {showLabels && <span>{social.label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default SocialLinks;
