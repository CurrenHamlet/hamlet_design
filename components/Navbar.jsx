import ButtonLink from "@/components/ButtonLink";
import MobileMenu from "@/components/MobileMenu";

const links = [
  { label: "Design", href: "#design" },
  { label: "Support", href: "#support" },
  { label: "Photography", href: "#photography" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur-sm">
      <div className="page-container flex items-center justify-between gap-4 py-4 md:py-6">
        <a
          href="#top"
          className="font-display text-2xl tracking-wide text-heading md:text-3xl"
        >
          Curren Hamlet
        </a>

        <nav aria-label="Main" className="flex items-center gap-3 md:gap-7">
          {/* Desktop links: hidden on phones, shown in a row from md up */}
          <ul className="hidden items-center gap-7 md:flex">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-small font-semibold text-heading transition-colors hover:text-green"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <ButtonLink href="#contact" size="sm">
            Let&apos;s talk
          </ButtonLink>

          {/* Phone menu: a client component, hidden from md up */}
          <MobileMenu links={links} />
        </nav>
      </div>
    </header>
  );
}
