import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-full border px-3 py-1 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:ring-3 focus-visible:ring-ring/70 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-primary/15 bg-primary text-primary-foreground",
        outline: "border-border bg-card text-foreground/75",
        secondary: "border-border bg-secondary text-secondary-foreground",
        accent: "border-primary/15 bg-accent text-accent-foreground",
        dark: "border-paper/15 bg-white/5 text-paper/80",
        destructive:
          "border-destructive/15 bg-destructive/10 text-destructive",
        ghost: "border-transparent text-muted-foreground hover:bg-muted",
        link: "border-transparent text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({ className, variant = "default", asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge };
