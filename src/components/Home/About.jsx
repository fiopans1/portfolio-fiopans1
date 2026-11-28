import { Mail } from "lucide-react";
import { site } from "@/data/site";
import SectionHeading from "@/components/ui/section-heading";

const focusAreas = [
  {
    title: "Backend architecture",
    description:
      "Java and Spring services designed for clarity, security, and production constraints.",
  },
  {
    title: "Frontend when it matters",
    description:
      "React and jQuery skills to keep the product usable without losing the backend focus.",
  },
  {
    title: "AI-assisted delivery",
    description:
      "LLMs used to explore, test, and review, with human judgment in the loop.",
  },
];

export function About() {
  return (
    <section id="about" className="mt-24 sm:mt-32" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        title="About"
        description="Backend developer with frontend range."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="space-y-5 text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-8">
          <p>
            I am a backend developer. Java and Spring are where I do my
            strongest work: APIs, security, data modelling, and the unglamorous
            decisions that keep systems maintainable.
          </p>
          <p>
            I also have frontend skills. I can build a React interface or work
            on a jQuery view when the product needs it, but my default is to
            make the backend solid first.
          </p>
          <p>
            I studied Computer Engineering at the University of A Coruña. I use
            advanced AI workflows to explore architecture, accelerate
            implementation, and harden the result—always with human review and
            production constraints in mind.
          </p>
          <p>
            Outside of work, I balance things with video games and the gym. They
            keep my mind fresh and give me energy for the next problem.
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
          <h3 className="text-sm font-semibold text-foreground">
            Where I add value
          </h3>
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
