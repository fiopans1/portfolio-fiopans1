import { useRef, useState } from "react";
import { toast } from "sonner";
import { Lock, Send } from "lucide-react";
import { emailjsConfig } from "@/config/emailjs";
import { site } from "@/data/site";
import { useExperienceGate } from "@/providers/experience-gate-context";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import Field from "@/components/ui/field";
import SocialLinks from "@/components/ui/social-links";

export function Contact() {
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const { contactUnlocked } = useExperienceGate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formRef.current || isSending) return;

    setIsSending(true);

    try {
      const { default: emailjs } = await import("@emailjs/browser");
      const result = await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey,
      );

      if (result.status !== 200) {
        throw new Error(`Email service responded with status ${result.status}`);
      }

      toast.success("Message sent. I'll get back to you soon.");
      formRef.current.reset();
    } catch (error) {
      console.error("Contact form submission failed", error);
      toast.error(
        "The message could not be sent. Please try again or email me directly.",
      );
    } finally {
      setIsSending(false);
    }
  };

  if (!contactUnlocked) {
    return (
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="mt-24 bg-night py-20 text-paper sm:mt-32 sm:py-24"
      >
        <Container className="flex min-h-[52vh] flex-col items-center justify-center text-center">
          <span className="grid size-12 place-items-center rounded-full border border-white/15 bg-white/5 text-brand-light">
            <Lock aria-hidden="true" className="size-5" />
          </span>
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-brand-light">
            Contact locked
          </p>
          <h2
            id="contact-title"
            className="mt-3 max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl"
          >
            Finish the experience first.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-paper/60">
            Scroll through the work tree to unlock the contact form. The last
            node opens the way.
          </p>
          <Button
            type="button"
            variant="inverse"
            size="lg"
            className="mt-8"
            onClick={() => {
              const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;

              document.getElementById("experience")?.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start",
              });
            }}
          >
            Go to experience
          </Button>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mt-24 bg-night py-20 text-paper sm:mt-32 sm:py-24"
    >
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <h2
            id="contact-title"
            className="max-w-md font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl"
          >
            Let&apos;s build the part that has to last.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-paper/60">
            Have a Spring service to untangle, a product to get over the line,
            or a frontend gap beside the backend? Send a message or write
            directly to{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-brand-light underline decoration-brand-light/30 underline-offset-4 transition-colors hover:decoration-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
            >
              {site.email}
            </a>
            .
          </p>
          <SocialLinks tone="dark" showLabels className="mt-8" />
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-5 border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
        >
          <Field
            id="contact-name"
            label="Name"
            name="user_name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            tone="dark"
          />
          <Field
            id="contact-email"
            label="Email"
            name="user_email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            tone="dark"
          />
          <Field
            as="textarea"
            id="contact-message"
            label="Message"
            name="message"
            rows={4}
            placeholder="Tell me about your project or opportunity…"
            required
            tone="dark"
          />

          <Button
            type="submit"
            variant="inverse"
            size="lg"
            className="w-full"
            disabled={isSending}
            aria-busy={isSending}
          >
            <Send aria-hidden="true" />
            {isSending ? "Sending…" : "Send message"}
          </Button>

          <p className="text-xs leading-5 text-paper/60">
            Your details are only used to reply to your message.
          </p>
        </form>
      </Container>
    </section>
  );
}

export default Contact;
