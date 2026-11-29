import { Mail } from "lucide-react";
import { site } from "@/data/site";
import SectionHeading from "@/components/ui/section-heading";

const focusAreas = [
  {
    title: "Backend systems",
    description:
      "REST APIs, Spring Security, and data models that survive real use.",
  },
  {
    title: "Frontend range",
    description:
      "React screens and jQuery views when the interface needs a hand.",
  },
  {
    title: "Delivery",
    description:
      "Clear boundaries, reviewed changes, and releases the team can reason about.",
  },
];

export function About() {
  return (
    <section id="about" className="mt-24 sm:mt-32" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        title="About"
        description="Java and Spring at work. React and jQuery when the product asks."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="space-y-5 text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-8">
          <p>
            I work on backend product teams, mostly in Java and Spring. My
            day-to-day is REST APIs, Spring Security, data modelling, and the
            unglamorous decisions that stop systems from becoming fragile.
          </p>
          <p>
            I started on the backend and stayed there. When a feature needs a
            React screen or a jQuery fix, I can take it, but I prefer to get the
            backend boundaries right first.
          </p>
          <p>
            I studied Computer Engineering at the University of A Coruña and
            spent a year on a research grant translating algorithms from Python
            to C for high-performance computing. I also use AI tools
            pragmatically for implementation, testing, and review, but the
            engineering judgment stays mine.
          </p>
          <p>
            Outside of work, I play video games and train at the gym. They keep
            my head clear for the next problem.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Mail aria-hidden="true" className="size-4" />
            {site.email}
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">How I work</h3>
          <ul className="mt-4">
            {focusAreas.map((area) => (
              <li
                key={area.title}
                className="border-t border-border py-5 first:border-t-0 first:pt-0"
              >
                <p className="font-medium text-foreground">{area.title}</p>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {area.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
