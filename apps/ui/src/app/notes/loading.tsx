// Skeleton: แสดงระหว่างรอข้อมูล ให้คนรู้ว่ากำลังโหลด และหน้าไม่กระตุก
export default function NotesLoading() {
  return (
    <section className="wrap subpage space-y-8" aria-busy="true">
      <div className="h-24 w-64 animate-pulse rounded bg-slate-200" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <li key={i} className="h-32 animate-pulse rounded-lg bg-slate-200" />
        ))}
      </ul>
    </section>
  );
}
