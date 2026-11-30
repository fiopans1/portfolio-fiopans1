import { Link } from "react-router-dom";
import { site } from "@/data/site";
import Container from "@/components/ui/container";
import SocialLinks from "@/components/ui/social-links";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-white/10 bg-night text-paper">
      <Container className="flex flex-col gap-8 pb-[calc(2.5rem+var(--safe-bottom))] pt-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/"
            className="font-display text-base font-semibold tracking-[-0.02em] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            {site.shortName}
          </Link>
          <p className="mt-1.5 text-sm text-paper/55">
            Backend by trade. Frontend when needed. Based in Galicia.
          </p>
        </div>

        <SocialLinks tone="dark" />

        <p className="text-xs leading-5 text-paper/60 sm:text-right">
          © {new Date().getFullYear()} {site.name}.
          <br className="hidden sm:block" /> Designed and coded by{" "}
          {site.shortName}.
        </p>
      </Container>
    </footer>
  );
}

export default SiteFooter;
