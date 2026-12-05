import { cacheLife } from "next/cache";
import { EMAIL } from "@/lib/site";

// With cacheComponents on, reading the current time during render would stop
// this page from being prebuilt. Caching the year (the pattern from the
// Next.js docs) keeps the page static; the year refreshes when the cache does.
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="page-container flex flex-col gap-3 py-7 text-small sm:flex-row sm:justify-between">
      <p>© {await getCurrentYear()} Curren Hamlet</p>
      <a
        href={`mailto:${EMAIL}`}
        className="underline-offset-4 transition-colors hover:text-heading hover:underline"
      >
        {EMAIL}
      </a>
    </footer>
  );
}
