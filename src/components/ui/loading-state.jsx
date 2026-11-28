import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export function LoadingState({ label = "Loading…", className }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex items-center justify-center gap-3 py-16", className)}
    >
      <Spinner aria-hidden="true" className="size-5 text-primary" />
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
}

export default LoadingState;
