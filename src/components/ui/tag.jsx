import { Badge } from "@/components/ui/badge";

const tones = {
  light: "outline",
  accent: "accent",
  dark: "dark",
};

export function Tag({ tone = "light", className, children }) {
  return (
    <Badge variant={tones[tone]} className={className}>
      {children}
    </Badge>
  );
}

export default Tag;
