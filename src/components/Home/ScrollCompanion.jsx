import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { companionStops } from "@/data/companion";
import {
  getActiveExperienceNode,
  subscribeToExperienceNode,
} from "@/lib/experience-store";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTypewriter } from "@/hooks/useTypewriter";
import myImgWebp from "@/assets/foto-personal.webp";

function CompanionBubble({ title, message, reducedMotion }) {
  const typedMessage = useTypewriter(message, {
    enabled: !reducedMotion,
    speed: 24,
    chunk: 2,
  });
  const isTyping = typedMessage.length < message.length;

  return (
    <div
      aria-hidden="true"
      className="animate-bubble relative max-w-[13.5rem] rounded-2xl border border-border bg-card px-4 py-3 shadow-xl md:max-w-72"
    >
      <p className="text-[11px] font-medium text-primary">{title}</p>
      <p className="mt-1 min-h-[3.75rem] text-xs leading-5 text-foreground md:min-h-[3.5rem] md:text-sm md:leading-6">
        {typedMessage}
        <span
          aria-hidden="true"
          className={`ml-0.5 inline-block h-3 w-px bg-primary align-[-2px] ${
            isTyping ? "animate-pulse" : "opacity-0"
          }`}
        />
      </p>
      <span
        aria-hidden="true"
        className="absolute -right-1.5 bottom-4 size-3 rotate-45 border-b border-r border-border bg-card"
      />
    </div>
  );
}

export function ScrollCompanion() {
  const [activeId, setActiveId] = useState(companionStops[0].id);
  const [visible, setVisible] = useState(true);
  const [mobileHidden, setMobileHidden] = useState(false);
  const [bubbleHidden, setBubbleHidden] = useState(false);
  const anchorRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const activeExperienceNode = useSyncExternalStore(
    subscribeToExperienceNode,
    getActiveExperienceNode,
    () => null,
  );

  useEffect(() => {
    if (!visible) return undefined;

    const desktop = window.matchMedia("(min-width: 768px)");
    let frame = 0;
    let lastRingUpdate = 0;
    let lastShift = -1;
    let sectionTops = [];
    let scrollableHeight = 1;
    let viewportHeight = window.innerHeight;
    let rootFontSize = 16;
    let previousActiveId = companionStops[0].id;

    const measure = () => {
      viewportHeight = window.innerHeight;
      rootFontSize =
        Number.parseFloat(
          window.getComputedStyle(document.documentElement).fontSize,
        ) || 16;
      scrollableHeight = Math.max(
        1,
        document.documentElement.scrollHeight - viewportHeight,
      );
      sectionTops = companionStops.map((stop) => {
        const element = document.getElementById(stop.id);
        return element
          ? element.getBoundingClientRect().top + window.scrollY
          : Number.POSITIVE_INFINITY;
      });
    };

    const update = (now) => {
      frame = 0;

      const marker = window.scrollY + viewportHeight * 0.4;
      let nextId = companionStops[0].id;

      for (let index = 0; index < sectionTops.length; index += 1) {
        if (sectionTops[index] <= marker) {
          nextId = companionStops[index].id;
        }
      }

      if (nextId !== previousActiveId) {
        previousActiveId = nextId;
        setActiveId(nextId);
      }

      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / scrollableHeight),
      );
      const anchor = anchorRef.current;

      if (!anchor) return;

      if (desktop.matches) {
        const baseTop = Math.max(viewportHeight * 0.18, 8.5 * rootFontSize);
        const desiredTop = viewportHeight * (0.18 + progress * 0.54);
        const shift = Math.round(Math.max(0, desiredTop - baseTop));

        if (shift !== lastShift) {
          anchor.style.transform = `translate3d(0, ${shift}px, 0)`;
          lastShift = shift;
        }
      } else if (lastShift !== 0) {
        anchor.style.transform = "";
        lastShift = 0;
      }

      if (now - lastRingUpdate >= 100) {
        anchor.style.setProperty(
          "--companion-progress",
          `${(progress * 360).toFixed(1)}deg`,
        );
        lastRingUpdate = now;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    measure();
    update(performance.now());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", onResize);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onResize)
        : null;
    observer?.observe(document.body);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      desktop.removeEventListener("change", onResize);
      observer?.disconnect();
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return undefined;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setMobileHidden(false);
    setBubbleHidden(false);

    const timer = window.setTimeout(() => {
      setBubbleHidden(true);
      if (mobile) setMobileHidden(true);
    }, 5200);

    return () => window.clearTimeout(timer);
  }, [activeId, activeExperienceNode?.id, visible]);

  const stop = companionStops.find((item) => item.id === activeId);
  const hidden = !visible || mobileHidden || activeId === "top";
  const experienceMessage =
    activeId === "experience" ? activeExperienceNode?.companion : null;
  const bubbleKey =
    activeId === "experience"
      ? `experience-${activeExperienceNode?.id ?? "start"}`
      : activeId;
  const bubbleTitle = experienceMessage?.title ?? stop?.title;
  const bubbleMessage = experienceMessage?.message ?? stop?.message ?? "";

  return (
    <aside
      ref={anchorRef}
      aria-label="Portfolio companion"
      aria-hidden={hidden || undefined}
      style={hidden ? { display: "none" } : undefined}
      className={`companion-anchor fixed bottom-[calc(0.75rem+var(--safe-bottom))] right-[max(0.75rem,var(--safe-right))] z-40 flex items-end gap-2 md:bottom-auto md:right-6 ${
        activeId === "contact" ? "companion-anchor--contact" : ""
      } ${activeId === "experience" ? "companion-anchor--experience" : ""}`}
    >
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Hide companion"
        className="absolute -right-1 -top-1 z-10 grid size-6 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:-top-2 md:size-7"
      >
        <X aria-hidden="true" className="size-3.5" />
      </button>

      {!hidden && !bubbleHidden && (
        <CompanionBubble
          key={bubbleKey}
          title={bubbleTitle}
          message={bubbleMessage}
          reducedMotion={reducedMotion}
        />
      )}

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
              width="64"
              height="64"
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
