import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { timeline } from "@/data/timeline";
import { cn } from "@/lib/utils";
import SectionHeading from "@/components/ui/section-heading";

const typeMeta = {
  work: { Icon: Briefcase, label: "Work" },
  education: { Icon: GraduationCap, label: "Education" },
};

export function Timeline() {
  const treeRef = useRef(null);
  const [visibleIds, setVisibleIds] = useState(() => new Set());

  useEffect(() => {
    const root = treeRef.current;
    if (!root) return undefined;

    let frame = 0;

    const update = () => {
      frame = 0;

      const rect = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.78;
      const end = viewport * 0.15;
      const total = rect.height + start - end;
      const progress =
        total > 0 ? Math.min(1, Math.max(0, (start - rect.top) / total)) : 0;
      const current = Number.parseFloat(
        root.style.getPropertyValue("--timeline-progress"),
      );
      const next = Math.max(Number.isFinite(current) ? current : 0, progress);

      root.style.setProperty("--timeline-progress", next.toFixed(4));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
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
  }, []);

  return (
    <section
      id="experience"
      className="mt-24 sm:mt-32"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        id="experience-title"
        title="Experience"
        description="A research grant at UDC, then product teams at Denodo."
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
      </div>
    </section>
  );
}

export default Timeline;
