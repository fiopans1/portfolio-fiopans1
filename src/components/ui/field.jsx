import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const tones = {
  light: {
    label: "text-foreground",
    control: "",
  },
  dark: {
    label: "text-paper",
    control:
      "border-paper/15 bg-white/[0.04] text-paper placeholder:text-paper/50 focus-visible:border-brand-light focus-visible:ring-brand-light/60",
  },
};

export function Field({
  id,
  label,
  as = "input",
  tone = "light",
  className,
  ...props
}) {
  const Control = as === "textarea" ? Textarea : Input;
  const styles = tones[tone];

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={cn("text-sm font-medium", styles.label)}>
        {label}
      </Label>
      <Control
        id={id}
        className={cn(styles.control, className)}
        {...props}
      />
    </div>
  );
}

export default Field;
