import { skillGroups } from "@/data/skills";
import SectionHeading from "@/components/ui/section-heading";

export function Toolkit() {
  return (
    <section
      id="toolkit"
      className="mt-24 sm:mt-32"
      aria-labelledby="toolkit-title"
    >
      <SectionHeading
        id="toolkit-title"
        title="Toolkit"
        description="The stack I actually use: Java and Spring at the centre, with jQuery and React when the interface needs them."
      />

      <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <h3 className="flex items-center justify-between gap-2 border-b border-border pb-3 text-sm font-semibold text-foreground">
              <span>{group.label}</span>
              {group.core && (
                <span className="text-[11px] font-medium text-primary">
                  core
                </span>
              )}
            </h3>
            <ul className="mt-4 space-y-3">
              {group.skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <li
                    key={skill.name}
                    className="group flex items-center gap-3 text-sm text-foreground/75"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-card text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    {skill.name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Toolkit;
