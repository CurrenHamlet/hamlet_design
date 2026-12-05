import Image from "next/image";

// A photo slot. With no `src` it shows a placeholder box; once you pass
// a `src`, the same box shows the real photo, cropped to fill it.
//
// The box's shape comes from `className` (e.g. "aspect-4/5 rounded-3xl"
// or "h-64"), so the layout stays identical before and after the swap.
//
//   <Photo className="aspect-4/5 rounded-3xl" alt="…" label="[Tall landscape]" />
//   <Photo src={ridgeline} className="aspect-4/5 rounded-3xl" alt="…" sizes="420px" />

function MountainIcon() {
  return (
    <svg
      aria-hidden="true"
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 20l6-9 4 5 3-4 5 8z" />
      <circle cx="16" cy="6" r="2" />
    </svg>
  );
}

const placeholderTones = {
  solid: "bg-placeholder", // landscapes
  dashed: "border-2 border-dashed border-line-strong bg-sand", // portraits
  dashedLight: "border-2 border-dashed border-line-strong bg-bg", // on sand sections
};

export default function Photo({
  src,
  alt,
  label,
  sizes,
  className = "",
  tone = "solid",
  ...imageProps // anything else (e.g. loading="eager") goes to next/image
}) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center text-small font-bold tracking-wide text-muted ${placeholderTones[tone]} ${className}`}
      >
        {tone === "solid" && <MountainIcon />}
        {label}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        // Imported photos come with a tiny blurred preview; show it while loading.
        placeholder={typeof src === "object" ? "blur" : "empty"}
        className="object-cover"
        {...imageProps}
      />
    </div>
  );
}
