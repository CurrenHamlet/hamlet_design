import ButtonLink from "@/components/ButtonLink";
import Photo from "@/components/Photo";
// import ridge from "@/public/photos/ridge.jpg"; <- Uncomment this line and the `src` prop in the <Photo> component below to use a real photo instead of a placeholder.

export default function Hero() {
  return (
    <section id="top">
      <div className="page-container flex flex-col gap-12 pt-10 pb-18 lg:flex-row lg:items-center lg:gap-16 lg:pt-18 lg:pb-24">
        {/* Text column: takes all the space the photo doesn't */}
        <div className="flex min-w-0 flex-col gap-5 lg:flex-1">
          <p className="text-small font-bold tracking-eyebrow text-green uppercase">
            Web design · Tech support
          </p>

          <h1 className="font-display text-display text-heading">
            Curren
            <br />
            Hamlet
          </h1>

          <p className="mt-2 text-tagline font-bold text-heading">
            Tech that works <span className="text-accent">with you.</span>
          </p>

          <p className="max-w-130 text-lead">
            Websites and tech support for small teams who&apos;d rather be doing
            their real work.
          </p>

          <div className="mt-3 flex flex-wrap gap-3">
            <ButtonLink href="#contact">Let&apos;s talk</ButtonLink>
            <ButtonLink href="#work" variant="outline">
              See my work
            </ButtonLink>
          </div>
        </div>

        {/* Photo column: full width on phones, capped at 420px */}
        <figure className="flex w-full max-w-105 flex-col gap-2.5">
          <Photo
            className="aspect-4/5 rounded-3xl"
            alt="Landscape photo placeholder"
            label="[YOUR BEST LANDSCAPE — TALL CROP]"
            sizes="(min-width: 460px) 420px, 100vw"
            loading="eager"
          />
          <figcaption className="text-caption text-muted">
            [Location] · Photo by Curren
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
