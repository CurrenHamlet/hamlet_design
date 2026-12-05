import Photo from "@/components/Photo";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="page-container flex flex-col gap-10 py-18 lg:flex-row lg:items-center lg:gap-14 lg:py-28">
        {/* Portrait: full width on phones, capped at 340px */}
        <Photo
          className="aspect-4/5 w-full max-w-85 rounded-3xl"
          tone="dashed"
          alt="Photo of Curren placeholder"
          label="[PHOTO OF CURREN — OUTDOORS]"
          sizes="(min-width: 380px) 340px, 100vw"
        />

        <div className="flex min-w-0 flex-col gap-4 lg:flex-1">
          <h2 id="about-heading" className="font-display text-h2 text-heading">
            Hi, I&apos;m Curren.
          </h2>
          {/* Same size as the next paragraph on phones; larger intro from lg */}
          <p className="lg:text-lead">
            I was the operations manager at a small travel company, which mostly
            meant being the person who made the tech work. Now I do that on
            purpose.
          </p>
          <p>
            I build websites and keep small teams&apos; tech running, so they can
            get back to the work they actually care about. When I&apos;m not at a
            screen, I&apos;m usually outside with a camera. I&apos;m based in the
            Seattle area and work with clients anywhere.
          </p>
        </div>
      </div>
    </section>
  );
}
