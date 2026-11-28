import { Link } from "react-router-dom";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import SocialLinks from "@/components/ui/social-links";
import pdf from "@/assets/CV.pdf";
import myImg from "@/assets/foto-personal.jpg";
import myImgWebp from "@/assets/foto-personal.webp";

const quickFacts = [
  { value: "Backend", label: "Core discipline" },
  { value: "Java + Spring", label: "Daily stack" },
  { value: "AI-assisted", label: "Delivery workflow" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-10 sm:pt-16"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]"
      />

      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
        <div>
          <p className="animate-rise flex items-center gap-2.5 text-sm text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            {site.name}, {site.role.toLowerCase()}, based in {site.location}.
          </p>

          <h1
            id="hero-title"
            className="animate-rise mt-5 max-w-3xl font-display text-[clamp(2.8rem,7vw,5.4rem)] font-semibold leading-[0.93] tracking-[-0.045em] text-foreground [animation-delay:80ms]"
          >
            <span className="sr-only">{site.name}: </span>
            Backend first.
            <br />
            Built to hold up.
          </h1>

          <p className="animate-rise mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 [animation-delay:160ms]">
            I design and build backend systems with Java and Spring, bring
            frontend skills when the product needs them, and use AI
            deliberately to ship more robust software.
          </p>

          <div className="animate-rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 [animation-delay:240ms]">
            <Button asChild size="lg">
              <Link to="/projects">
                View backend work
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={pdf} target="_blank" rel="noopener noreferrer">
                <Download aria-hidden="true" />
                Download CV
              </a>
            </Button>
            <a
              href="#ai"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Sparkles aria-hidden="true" className="size-3.5" />
              How I use AI
            </a>
          </div>

          <dl className="animate-rise mt-12 grid gap-x-8 gap-y-6 border-t border-border pt-6 sm:grid-cols-3 [animation-delay:320ms]">
            {quickFacts.map((fact, index) => (
              <div
                key={fact.label}
                className={index === 0 ? "" : "sm:border-l sm:border-border sm:pl-8"}
              >
                <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="animate-rise lg:mt-14 [animation-delay:160ms]">
          <div className="overflow-hidden rounded-[18px] border border-border bg-card p-2 shadow-[0_30px_80px_-60px_rgba(20,32,27,0.55)]">
            <picture>
              <source srcSet={myImgWebp} type="image/webp" />
              <img
                src={myImg}
                alt="Portrait of Diego Suárez Ramos, backend developer"
                className="aspect-[4/5] w-full rounded-[12px] object-cover object-center"
                width="800"
                height="1000"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4">
            <div>
              <p className="text-xs text-muted-foreground">Currently</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">
                Product Developer at Denodo
              </p>
            </div>
            <SocialLinks />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Hero;
