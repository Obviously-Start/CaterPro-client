export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div role="status" aria-label="Loading" className="size-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-700" />
    </div>
  );
}