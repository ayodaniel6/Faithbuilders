import { requireAdmin } from "@/lib/supabase";
import { AdminNav } from "../admin-nav";
import { GroupRow } from "./group-row";

export default async function Topics() {
  const db = await requireAdmin();
  const [categories, series] = await Promise.all([
    db.from("categories").select("slug, name").order("name"),
    db.from("series").select("slug, title").order("title"),
  ]);
  const error = categories.error ?? series.error;
  if (error) throw new Error(error.message);

  return (
    <>
      <AdminNav />
      <h1>Topics and series</h1>
      <div className="two-columns">
        <section>
          <h2>Topics</h2>
          {categories.data!.map((c) => (
            <GroupRow
              key={c.slug}
              kind="categories"
              slug={c.slug}
              label={c.name}
            />
          ))}
          <GroupRow kind="categories" />
        </section>
        <section>
          <h2>Series</h2>
          {series.data!.map((s) => (
            <GroupRow key={s.slug} kind="series" slug={s.slug} label={s.title} />
          ))}
          <GroupRow kind="series" />
        </section>
      </div>
    </>
  );
}
