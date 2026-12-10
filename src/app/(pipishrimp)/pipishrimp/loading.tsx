export default function PipishrimpLoading() {
  return (
    <div className="ps-container" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="h-8 w-2/5 rounded bg-white/5" />
      <div className="mt-4 h-4 w-4/5 rounded bg-white/5" />
      <div className="mt-2 h-4 w-3/5 rounded bg-white/5" />
      <div className="mt-8 h-40 w-full rounded bg-white/5" />
    </div>
  );
}
