import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { companionStops } from "@/data/companion";
import myImgWebp from "@/assets/foto-personal.webp";

export function ScrollCompanion() {
  const [activeId, setActiveId] = useState(companionStops[0].id);
  const [visible, setVisible] = useState(true);
  const [mobileHidden, setMobileHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    let previousActiveId = companionStops[0].id;

    const update = () => {
      frame = 0;

      const marker = window.innerHeight * 0.4;
      let nextId = companionStops[0].id;

      for (const stop of companionStops) {
        const element = document.getElementById(stop.id);
        if (element && element.getBoundingClientRect().top <= marker) {
          nextId = stop.id;
        }
      }

      if (nextId !== previousActiveId) {
        previousActiveId = nextId;
        setActiveId(nextId);
      }

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;

      document.documentElement.style.setProperty(
        "--companion-progress",
        `${(progress * 360).toFixed(1)}deg`,
      );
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
    if (!visible) return undefined;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setMobileHidden(false);

    if (!mobile) return undefined;

    const timer = window.setTimeout(() => setMobileHidden(true), 3200);
    return () => window.clearTimeout(timer);
  }, [activeId, visible]);

  const stop = companionStops.find((item) => item.id === activeId);
  const hidden =
    !visible || mobileHidden || activeId === "top" || activeId === "contact";

  if (hidden) return null;

  return (
    <aside
      aria-label="Portfolio companion"
      className="fixed bottom-[calc(0.75rem+var(--safe-bottom))] right-[max(0.75rem,var(--safe-right))] z-40 flex items-end gap-2 md:bottom-6 md:right-6"
    >
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Hide companion"
        className="absolute -right-1 -top-1 z-10 grid size-6 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:-top-2 md:size-7"
      >
        <X aria-hidden="true" className="size-3.5" />
      </button>

      <div
        aria-hidden="true"
        key={activeId}
        className="animate-bubble hidden max-w-60 rounded-2xl border border-border bg-card/95 px-4 py-3 text-sm font-medium leading-5 text-foreground shadow-xl backdrop-blur md:block"
      >
        {stop?.message}
      </div>

      <div className="animate-companion-in">
        <div className="animate-float companion-ring relative size-11 rounded-full p-[3px] md:size-16">
          <div className="size-full rounded-full bg-background p-[2px]">
            <img
              src={myImgWebp}
              alt=""
              aria-hidden="true"
              className="size-full rounded-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-background bg-primary"
          />
        </div>
      </div>
    </aside>
  );
}

export default ScrollCompanion;
