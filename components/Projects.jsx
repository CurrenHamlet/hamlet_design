import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";

// To add a real project: fill in `name`, and add `image` (an imported photo)
// and `alt`. Placeholder `id`s just need to stay unique.
const projects = [
  { id: "project-1", category: "Web design", name: "[PROJECT NAME]" },
  { id: "project-2", category: "Tech support", name: "[PROJECT NAME]" },
  { id: "project-3", category: "Web design", name: "[PROJECT NAME]" },
];

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-heading" className="bg-sand">
      <div className="page-container py-18 lg:py-28">
        <SectionHeading id="work-heading" className="mb-10">
          Selected work
        </SectionHeading>

        {/* One column on phones, three from md */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {projects.map((project) => (
            <article key={project.id} className="flex flex-col gap-3">
              <Photo
                src={project.image}
                className="aspect-4/3 rounded-2xl"
                tone="dashedLight"
                alt={project.alt ?? "Project image placeholder"}
                label="[PROJECT IMAGE]"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <p className="text-caption font-bold tracking-eyebrow text-green uppercase">
                {project.category}
              </p>
              <h3 className="text-xl font-bold text-heading">{project.name}</h3>
            </article>
          ))}
        </div>

        {/* Client quote */}
        <figure className="mx-auto mt-18 max-w-205 text-center lg:mt-24">
          <blockquote>
            <p className="text-2xl/snug font-semibold text-heading md:text-3xl/snug">
              “[A short quote from a client about working with you goes here.]”
            </p>
          </blockquote>
          <figcaption className="mt-5 text-small font-semibold">
            [CLIENT NAME], [COMPANY]
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
