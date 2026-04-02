export function FormMessage({ error, success }: { error?: string; success?: string }) {
  if (!error && !success) {
    return null;
  }

  return (
    <div className={`rounded-2xl px-4 py-3 text-sm ${error ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
      {error ?? success}
    </div>
  );
}

