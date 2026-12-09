import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-zinc-100 px-6 py-12 sm:py-16">
      <div className="flex w-full max-w-md flex-col">
        {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />

        {/* 하단: 링크 카드 목록 (세로 배치) */}
        <ul className="mt-12 flex flex-col gap-5">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard title={link.title} url={link.url} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
