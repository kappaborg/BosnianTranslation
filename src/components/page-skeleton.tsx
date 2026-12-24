/** Placeholder shown for the instant between clicking a link and the page content arriving. */
export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 pt-10 sm:px-6 lg:pt-14" aria-busy aria-label="Loading">
      <div className="h-4 w-40 rounded bg-sunken" />
      <div className="mt-6 h-12 w-2/3 max-w-xl rounded-lg bg-sunken" />
      <div className="mt-4 h-6 w-full max-w-2xl rounded bg-sunken" />
      <div className="mt-10 h-72 rounded-2xl bg-sunken" />
    </div>
  );
}
