import ButtonLink from "@/components/ButtonLink";
import { EMAIL } from "@/lib/site";

export default function Contact() {
  return (
    // Dark band: text-bg/90 is the page's cream at 90%, softer than the heading
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-heading text-bg/90"
    >
      <div className="page-container flex flex-col gap-8 py-18 lg:flex-row lg:items-center lg:justify-between lg:py-24">
        <div className="min-w-0 lg:flex-1">
          <h2 id="contact-heading" className="font-display text-h2 text-bg">
            Let&apos;s make your tech <span className="text-accent">work.</span>
          </h2>
          <p className="mt-4 text-lead">
            A website to build, or tech that&apos;s getting in the way? Tell me
            what&apos;s going on.
          </p>
        </div>

        <ButtonLink
          href={`mailto:${EMAIL}`}
          variant="light"
          size="lg"
          className="self-start lg:self-auto"
        >
          Get in touch
        </ButtonLink>
      </div>
    </section>
  );
}
