import { connection } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// GET /api/clicks → 모든 링크의 클릭 수를 한 번에 { github: 42, blog: 7, ... }
export async function GET() {
  await connection(); // 빌드 때 고정되지 않고 요청마다 DB에서 읽도록

  const ids = profile.links.map((link) => link.id);
  const docs = await (await getClicksCollection()).find({ _id: { $in: ids } }).toArray();

  const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
  for (const doc of docs) counts[doc._id] = doc.count;

  return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
}
