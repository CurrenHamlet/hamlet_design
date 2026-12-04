// The site's pill-shaped button. It's a link (<a>), not a <button>,
// because clicking it goes somewhere rather than doing something on the page.

const variants = {
  solid: "bg-heading text-bg hover:bg-green", // primary action
  outline:
    "border-2 border-heading text-heading hover:bg-heading hover:text-bg", // secondary
  light: "bg-bg text-heading hover:bg-sand", // on dark backgrounds
};

const sizes = {
  sm: "min-h-11 px-5 font-semibold", // 44px tall: navbar
  md: "min-h-13 px-7 font-semibold", // 52px tall: hero
  lg: "min-h-14 px-8 font-bold", // 56px tall: contact band
};

export default function ButtonLink({
  href,
  variant = "solid",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
