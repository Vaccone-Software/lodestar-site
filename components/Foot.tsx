// The tile every page ends on, the door for researchers, who arrive by a
// link someone sent them rather than from the bar, and the privacy page.
// A phone's row of tiles has no room for the guide, so it is here.
export default function Foot({ className = "" }: { className?: string }) {
  return (
    <footer
      className={`tile caps text-dim flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 md:px-6 ${className}`.trim()}
    >
      <span>No account · A passion project by Vaccone</span>
      <span className="flex gap-6">
        <a href="/guide" className="hover:text-ink transition-colors sm:hidden">
          Guide
        </a>
        <a href="/research" className="hover:text-ink transition-colors">
          Research
        </a>
        <a href="/privacy" className="hover:text-ink transition-colors">
          Privacy
        </a>
      </span>
    </footer>
  );
}
