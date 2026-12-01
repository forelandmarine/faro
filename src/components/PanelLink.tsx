import Link from "next/link";

/**
 * A way further in, from a landing panel to the page that covers the same
 * ground properly.
 *
 * The landing nav scrolls between panels, so until now /work, /services,
 * /about, /process and /contact could not be reached from the homepage at all.
 * They were in the sitemap and indexed, and nothing on the front page pointed
 * at them. These are the doors.
 */
export function PanelLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex mt-8 text-accent text-xs font-semibold border-b border-accent/30 hover:border-accent pb-1 transition-colors"
    >
      {children}
    </Link>
  );
}
