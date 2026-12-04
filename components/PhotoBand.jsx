import Photo from "@/components/Photo";

// A full-width panorama between sections. It deliberately sits outside
// page-container so it runs edge to edge; only the caption is contained.

export default function PhotoBand() {
  return (
    <figure>
      {/* Shorter on phones, where a tall box would crop a wide shot to a sliver */}
      <Photo
        className="h-64 sm:h-96 lg:h-130"
        alt="Panoramic landscape photo placeholder"
        label="[FULL-WIDTH PANORAMA — A WIDE, CALM SHOT]"
        sizes="100vw"
      />
      <figcaption className="page-container pt-2.5 text-caption text-muted">
        [Location] · Photo by Curren
      </figcaption>
    </figure>
  );
}
