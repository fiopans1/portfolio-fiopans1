import { ShieldCheck, Sparkles } from "lucide-react";
import { aiWorkflow } from "@/data/ai-workflow";
import Tag from "@/components/ui/tag";

export function AiSection() {
  return (
    <section id="ai" className="mt-24 sm:mt-32" aria-labelledby="ai-title">
      <div className="ai-ghost relative overflow-hidden rounded-[24px] border border-white/10 bg-night px-6 py-12 text-paper sm:px-10 sm:py-16">
        <div className="relative max-w-2xl">
          <Tag tone="dark" className="gap-2">
            <Sparkles aria-hidden="true" className="size-3" />
            AI engineering
          </Tag>
          <h2
            id="ai-title"
            className="mt-6 font-display text-3xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-4xl lg:text-5xl"
          >
            AI accelerates.
            <br />
            Engineering decides.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-paper/60">
            Advanced AI is part of my backend workflow. It helps me explore more
            options, test more edge cases, and ship with fewer blind spots. It
            does not replace review, ownership, or production judgment.
          </p>
        </div>

        <ol className="relative mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3 md:gap-10">
          {aiWorkflow.map((step) => (
            <li
              key={step.id}
              className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0 md:border-t-0 md:pt-0"
            >
              <p className="font-display text-sm font-semibold text-brand-light">
                {step.step}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-paper/60">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="relative mt-8 inline-flex items-center gap-2 text-xs text-paper/60">
          <ShieldCheck aria-hidden="true" className="size-4" />
          Every AI-assisted change is reviewed, tested, and owned.
        </p>
      </div>
    </section>
  );
}

export default AiSection;
