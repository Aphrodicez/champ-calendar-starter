// Skeleton: แสดงระหว่างรอข้อมูล ให้คนรู้ว่ากำลังโหลด และหน้าไม่กระตุก
export default function NotesLoading() {
  return (
    <section className="space-y-4" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <li key={i} className="h-20 animate-pulse rounded-lg bg-slate-200" />
        ))}
      </ul>
    </section>
  );
}
