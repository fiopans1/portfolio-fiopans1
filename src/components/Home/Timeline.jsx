import { Briefcase, GraduationCap } from "lucide-react";
import { timeline } from "@/data/timeline";
import SectionHeading from "@/components/ui/section-heading";

const typeMeta = {
  work: { Icon: Briefcase, label: "Work" },
  education: { Icon: GraduationCap, label: "Education" },
};

export function Timeline() {
  return (
    <section
      id="experience"
      className="mt-24 sm:mt-32"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        id="experience-title"
        title="Experience"
        description="Where I have worked and what I studied."
      />

      <ol className="mt-10">
        {timeline.map((item) => {
          const meta = typeMeta[item.type];
          const Icon = meta.Icon;

          return (
            <li
              key={item.id}
              className="grid gap-3 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8"
            >
              <div className="text-sm text-muted-foreground">
                <p>{item.period}</p>
                {item.current && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-primary"
                    />
                    Current
                  </p>
                )}
              </div>

              <div className="flex gap-4">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-border bg-card text-primary">
                  <Icon aria-hidden="true" className="size-3.5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {meta.label}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                    {item.organization}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-primary">
                    {item.role}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    {item.details}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default Timeline;
