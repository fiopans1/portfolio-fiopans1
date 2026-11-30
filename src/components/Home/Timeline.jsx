import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap, Lock } from "lucide-react";
import { timeline } from "@/data/timeline";
import { cn } from "@/lib/utils";
import { setActiveExperienceNode } from "@/lib/experience-store";
import SectionHeading from "@/components/ui/section-heading";
import { useExperienceGate } from "@/providers/experience-gate-context";

const typeMeta = {
  work: { Icon: Briefcase, label: "Work" },
  education: { Icon: GraduationCap, label: "Education" },
};

const DESKTOP_QUERY = "(min-width: 1024px)";
const numberLabel = (value) => String(value).padStart(2, "0");
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function Timeline() {
  const sectionRef = useRef(null);
  const treeRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(DESKTOP_QUERY).matches,
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleIds, setVisibleIds] = useState(() => new Set());
  const { contactUnlocked, setContactUnlocked } = useExperienceGate();
  const initializedRef = useRef(false);
  const lastProgressRef = useRef(0);
  const hasProgressedRef = useRef(false);
  const contactHashAtMountRef = useRef(
    typeof window !== "undefined" && window.location.hash === "#contact",
  );
  const hasScrolledUpRef = useRef(!contactHashAtMountRef.current);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setIsDesktop(media.matches);

    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setContactUnlocked(false);
    return () => setContactUnlocked(false);
  }, [setContactUnlocked]);

  useEffect(() => {
    initializedRef.current = false;
    lastProgressRef.current = 0;
    hasProgressedRef.current = false;
    setActiveIndex(0);
  }, [isDesktop]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let frame = 0;

    const update = () => {
      frame = 0;

      const rect = section.getBoundingClientRect();
      const distance = Math.max(0, section.offsetHeight - window.innerHeight);
      const progress =
        distance > 0 ? clamp(-rect.top / distance, 0, 1) : 0;
      const nextIndex = Math.min(
        timeline.length - 1,
        Math.max(0, Math.floor(progress * timeline.length)),
      );

      section.style.setProperty(
        "--experience-progress",
        progress.toFixed(4),
      );
      section.style.setProperty("--timeline-progress", progress.toFixed(4));
      setActiveIndex((current) =>
        current === nextIndex ? current : nextIndex,
      );

      if (!initializedRef.current) {
        initializedRef.current = true;
        lastProgressRef.current = progress;
      } else {
        if (progress > lastProgressRef.current + 0.001) {
          hasProgressedRef.current = true;
        }
        lastProgressRef.current = progress;
      }

      if (
        contactHashAtMountRef.current &&
        !hasScrolledUpRef.current &&
        progress < 0.5
      ) {
        hasScrolledUpRef.current = true;
      }

      if (
        hasScrolledUpRef.current &&
        hasProgressedRef.current &&
        progress >= 0.995
      ) {
        setContactUnlocked(true);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onResize)
        : null;
    observer?.observe(section);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, [isDesktop, setContactUnlocked]);

  useEffect(() => {
    if (isDesktop) return undefined;

    const root = treeRef.current;
    if (!root) return undefined;

    if (!("IntersectionObserver" in window)) {
      setVisibleIds(new Set(timeline.map((item) => item.id)));
      return undefined;
    }

    const items = root.querySelectorAll("[data-timeline-item]");
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleIds((current) => {
          const next = new Set(current);
          let changed = false;

          for (const entry of entries) {
            const id = entry.target.dataset.timelineItem;
            if (entry.isIntersecting && id && !next.has(id)) {
              next.add(id);
              changed = true;
            }
          }

          return changed ? next : current;
        });
      },
      { rootMargin: "0px 0px -22% 0px", threshold: 0.2 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [isDesktop]);

  const scrollToStep = (index) => {
    const section = sectionRef.current;
    if (!section) return;

    const distance = Math.max(0, section.offsetHeight - window.innerHeight);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: section.offsetTop + distance * (index / timeline.length),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    setActiveExperienceNode(timeline[activeIndex]);
  }, [activeIndex]);

  useEffect(() => () => setActiveExperienceNode(null), []);

  const activeItem = timeline[activeIndex];
  const activeMeta = typeMeta[activeItem.type];
  const ActiveIcon = activeMeta.Icon;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={cn(
        "relative mt-24 sm:mt-32",
        isDesktop && "experience-section",
      )}
      aria-labelledby="experience-title"
    >
      {isDesktop ? (
        <div className="experience-sticky">
          <SectionHeading
            id="experience-title"
            title="Experience"
            description="A research grant at UDC, then product teams at Denodo. Scroll through the tree to unlock the contact section."
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-[19px] top-3 w-px bg-border"
              />
              <div
                aria-hidden="true"
                className="experience-rail-progress absolute bottom-3 left-[19px] top-3 w-px bg-primary"
              />

              <ol className="space-y-1">
                {timeline.map((item, index) => {
                  const meta = typeMeta[item.type];
                  const Icon = meta.Icon;
                  const unlocked = index <= activeIndex;
                  const active = index === activeIndex;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToStep(index)}
                        disabled={!unlocked}
                        aria-current={active ? "step" : undefined}
                        className={cn(
                          "group relative flex w-full items-start gap-4 rounded-xl py-3 pr-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          active && "bg-secondary/70",
                          unlocked ? "cursor-pointer" : "cursor-not-allowed",
                        )}
                      >
                        <span
                          className={cn(
                            "relative z-10 mt-0.5 grid size-10 shrink-0 place-items-center rounded-full border bg-card transition-all duration-300",
                            active
                              ? "border-primary bg-primary/10 text-primary"
                              : unlocked
                                ? "border-primary/30 text-primary"
                                : "border-border text-muted-foreground",
                          )}
                        >
                          <Icon aria-hidden="true" className="size-4" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.08em]">
                            <span className="text-primary">{meta.label}</span>
                            <span className="normal-case tracking-normal text-muted-foreground">
                              {item.period}
                            </span>
                          </span>
                          <span className="mt-1 block font-display text-lg font-semibold tracking-[-0.02em] text-foreground">
                            {item.organization}
                          </span>
                          <span className="block text-sm font-medium text-primary">
                            {item.role}
                          </span>
                        </span>

                        {!unlocked && (
                          <Lock
                            aria-hidden="true"
                            className="mt-2 size-3.5 shrink-0 text-muted-foreground"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="self-start rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div
                key={activeItem.id}
                className="animate-in fade-in slide-in-from-bottom-2 duration-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <p className="text-xs font-medium text-primary">
                    {activeMeta.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activeItem.period}
                  </p>
                </div>

                <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-foreground">
                  {activeItem.organization}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {activeItem.role}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {activeItem.details}
                </p>

                {activeItem.current && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60 motion-reduce:hidden" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                    </span>
                    Current
                  </p>
                )}
              </div>

              <div className="mt-8 border-t border-border pt-4">
                <div className="flex items-center justify-between gap-4 text-xs font-medium">
                  <span className="text-muted-foreground">
                    {numberLabel(activeIndex + 1)} /{" "}
                    {numberLabel(timeline.length)}
                  </span>
                  <span
                    aria-live="polite"
                    className={cn(
                      contactUnlocked
                        ? "text-primary"
                        : "text-muted-foreground",
                    )}
                  >
                    {contactUnlocked
                      ? "Contact unlocked"
                      : "Scroll to unlock"}
                  </span>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-border">
                  <div className="experience-progress-bar h-full rounded-full bg-primary" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
            <ActiveIcon aria-hidden="true" className="size-3.5 text-primary" />
            <span>
              {contactUnlocked
                ? "All experience unlocked. Contact is now available."
                : "Keep scrolling to unlock the next role and the contact form."}
            </span>
          </div>
        </div>
      ) : (
        <>
          <SectionHeading
            id="experience-title"
            title="Experience"
            description="A research grant at UDC, then product teams at Denodo. Reach the end of the tree to unlock the contact section."
          />

          <div ref={treeRef} className="timeline-tree relative mt-12">
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-[17.5px] top-2 w-px bg-border"
            />
            <div
              aria-hidden="true"
              className="timeline-tree__progress absolute bottom-5 left-[17.5px] top-2 w-px origin-top bg-primary"
            />

            <ol>
              {timeline.map((item) => {
                const meta = typeMeta[item.type];
                const Icon = meta.Icon;
                const visible = visibleIds.has(item.id);

                return (
                  <li
                    key={item.id}
                    data-timeline-item={item.id}
                    className="relative pb-12 pl-14 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-9 top-[17.5px] h-px w-5 transition-colors duration-500",
                        visible ? "bg-primary/50" : "bg-border",
                      )}
                    />

                    <span
                      className={cn(
                        "absolute left-0 top-0 z-10 grid size-9 place-items-center rounded-full border bg-card transition-all duration-500",
                        visible
                          ? "animate-node-pop border-primary bg-primary/10 text-primary"
                          : "scale-90 border-border text-muted-foreground",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-3.5" />
                    </span>

                    <div
                      className={cn(
                        "transition-all duration-700",
                        visible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-3 opacity-0",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <p className="text-xs font-medium text-primary">
                          {meta.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.period}
                        </p>
                      </div>

                      <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                        {item.organization}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-primary">
                        {item.role}
                      </p>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                        {item.details}
                      </p>

                      {item.current && (
                        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                          <span className="relative flex size-1.5">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60 motion-reduce:hidden" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                          </span>
                          Current
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex items-center gap-3 border-t border-border pt-5 text-xs text-muted-foreground">
              <Lock aria-hidden="true" className="size-3.5 text-primary" />
              <span>
                {contactUnlocked
                  ? "Experience complete. Contact is now available."
                  : "Keep scrolling to the end of the tree to unlock Contact."}
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Timeline;
