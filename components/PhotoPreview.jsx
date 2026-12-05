import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";

// Layout by screen size:
//   phones: everything stacked
//   sm:     feature on top, the two small photos side by side below it
//   lg:     feature spans 2 of 3 columns; small photos stacked on the right

export default function PhotoPreview() {
  return (
    <section id="photography" aria-labelledby="photography-heading">
      <div className="page-container py-18 lg:py-28">
        <div className="mb-10">
          <SectionHeading id="photography-heading">Through my lens</SectionHeading>
          <p className="mt-2 max-w-130">
            Mostly landscapes from the Pacific Northwest and wherever the trail
            goes next.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Photo
            className="aspect-4/3 rounded-card lg:col-span-2 lg:aspect-auto lg:min-h-115"
            alt="Landscape photo placeholder"
            label="[FEATURE PHOTO — WIDE]"
            sizes="(min-width: 1024px) 66vw, 100vw"
          />

          {/* Two equal rows at lg, so together they match the feature's height */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            <Photo
              className="aspect-4/3 rounded-card lg:aspect-auto lg:min-h-55"
              alt="Landscape photo placeholder"
              label="[PHOTO]"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            <Photo
              className="aspect-4/3 rounded-card lg:aspect-auto lg:min-h-55"
              alt="Landscape photo placeholder"
              label="[PHOTO]"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
