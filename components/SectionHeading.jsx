// A section title with the short orange bar above it.
// Pass `id` so the <section> can point to it with aria-labelledby.

export default function SectionHeading({ id, className = "", children }) {
  return (
    <div className={className}>
      <div aria-hidden="true" className="mb-5 h-1 w-16 rounded-full bg-accent" />
      <h2 id={id} className="font-display text-h2 text-heading">
        {children}
      </h2>
    </div>
  );
}
