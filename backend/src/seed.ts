import { initialContent } from "./catalog.js";
import { Item, connect, content } from "./db.js";
const db = await connect();
async function add(
  kind: string,
  slug: string,
  title: string,
  excerpt = "",
  data = {},
) {
  const row = content.parse({
    slug,
    title,
    excerpt,
    status: "published",
    ...data,
  });
  return (
    await Item.findOneAndUpdate(
      { kind, slug },
      { $setOnInsert: { ...row, publishedAt: new Date() } },
      { upsert: true, returnDocument: "after" },
    )
  ).id;
}
try {
  await initialContent(add);
} finally {
  await db.disconnect();
}
