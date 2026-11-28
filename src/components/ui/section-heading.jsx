import { cn } from "@/lib/utils";

export function SectionHeading({ id, title, description, action, className }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <h2
          id={id}
          className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className="flex shrink-0 flex-wrap items-center gap-3">{action}</div>
      )}
    </div>
  );
}

export default SectionHeading;
