import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// POST /api/clicks/github → 해당 링크 클릭 수 +1, 바뀐 값을 돌려줌
export async function POST(_req: Request, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // 등록된 링크만 허용 (아무 id로나 문서가 생기지 않도록)
  if (!profile.links.some((link) => link.id === id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  const doc = await (await getClicksCollection()).findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );

  return Response.json({ id, count: doc?.count ?? 1 });
}
