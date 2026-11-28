import { stackTicker } from "@/data/stack";

export function StackMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-fade mt-14 overflow-hidden border-y border-border bg-night py-4 text-paper sm:mt-20 sm:py-5"
    >
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {stackTicker.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
              >
                <span className="font-display text-xl font-medium tracking-[-0.03em] text-paper/80 sm:text-2xl">
                  {item}
                </span>
                <span className="text-xs text-brand-light">//</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default StackMarquee;
