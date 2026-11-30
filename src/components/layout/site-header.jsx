import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Lock, Menu } from "lucide-react";
import { toast } from "sonner";
import { FaGithub } from "react-icons/fa";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { useExperienceGate } from "@/providers/experience-gate-context";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import ThemeToggle from "@/components/ui/theme-toggle";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const linkBase =
  "relative px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function isActive(item, location) {
  if (item.match === "hash") return location.hash === "#contact";
  if (item.match === "prefix") return location.pathname.startsWith(item.to);
  return location.pathname === item.to;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { contactUnlocked } = useExperienceGate();
  const contactLocked = location.pathname === "/" && !contactUnlocked;

  const handleContactClick = (event) => {
    if (!contactLocked) return;

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    document.getElementById("experience")?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    toast("Scroll through Experience to unlock Contact.");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b pt-[var(--safe-top)] transition-colors duration-300",
        scrolled
          ? "border-border bg-background"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span className="grid size-8 place-items-center rounded-full bg-foreground font-display text-[13px] font-semibold text-background">
            f1
          </span>
          <span className="font-display text-lg font-semibold tracking-[-0.03em] text-foreground">
            {site.shortName}
          </span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          <span className="sr-only">, go to home</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => {
            const active = isActive(item, location);
            const locked = item.match === "hash" && contactLocked;

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={
                  item.match === "hash" ? handleContactClick : undefined
                }
                aria-current={
                  active
                    ? item.match === "hash"
                      ? "location"
                      : "page"
                    : undefined
                }
                aria-disabled={locked || undefined}
                title={
                  locked
                    ? "Scroll through Experience to unlock Contact"
                    : undefined
                }
                className={cn(
                  linkBase,
                  "inline-flex items-center gap-1.5",
                  active && "text-foreground after:scale-x-100",
                  locked &&
                    "cursor-not-allowed opacity-60 after:hidden hover:text-muted-foreground",
                )}
              >
                {item.label}
                {locked && <Lock aria-hidden="true" className="size-3" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
          >
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <FaGithub aria-hidden="true" />
              GitHub
            </a>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-full sm:max-w-sm">
              <SheetHeader className="border-b border-border p-5 pr-16">
                <SheetTitle className="font-display text-lg">
                  {site.shortName}
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile primary"
                className="flex flex-1 flex-col px-5"
              >
                {navigation.map((item) => {
                  const active = isActive(item, location);
                  const locked = item.match === "hash" && contactLocked;

                  return (
                    <SheetClose asChild key={item.to}>
                      <Link
                        to={item.to}
                        onClick={
                          item.match === "hash"
                            ? handleContactClick
                            : undefined
                        }
                        aria-current={
                          active
                            ? item.match === "hash"
                              ? "location"
                              : "page"
                            : undefined
                        }
                        aria-disabled={locked || undefined}
                        title={
                          locked
                            ? "Scroll through Experience to unlock Contact"
                            : undefined
                        }
                        className={cn(
                          "inline-flex items-center gap-2 border-b border-border py-4 font-display text-2xl font-medium tracking-tight transition-colors last:border-b-0 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          active
                            ? "text-primary"
                            : "text-foreground hover:text-primary",
                          locked && "cursor-not-allowed opacity-60",
                        )}
                      >
                        {item.label}
                        {locked && (
                          <Lock aria-hidden="true" className="size-4" />
                        )}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>

              <SheetFooter className="border-t border-border p-5">
                <Button asChild variant="outline" className="w-full">
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile (opens in a new tab)"
                  >
                    <FaGithub aria-hidden="true" />
                    GitHub profile
                  </a>
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}

export default SiteHeader;
