"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다
  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Counts) => setCounts((prev) => mergeMax(prev, data)))
      .catch(() => {}); // 실패해도 링크는 그대로 쓸 수 있게 0회 유지
  }, []);

  function handleClick(id: string) {
    // 화면은 바로 +1, 서버에도 +1 요청 (새 탭/메일 앱으로 넘어가도 요청이 끊기지 않도록 keepalive)
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch(`/api/clicks/${id}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { count: number }) => setCounts((prev) => mergeMax(prev, { [id]: data.count })))
      .catch(() => {});
  }

  return (
    <ul className="mt-16 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            icon={link.icon}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}

// 클릭 수는 늘어나기만 하므로, 응답이 어떤 순서로 도착해도 링크마다 더 큰 값을 남긴다
function mergeMax(prev: Counts, next: Counts): Counts {
  const out = { ...prev };
  for (const [id, n] of Object.entries(next)) out[id] = Math.max(out[id] ?? 0, n);
  return out;
}
