import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative isolate flex flex-1 justify-center overflow-hidden px-6 pt-20 pb-24 sm:pt-24">
      {/* 화면 가장자리의 은은한 색 번짐 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-amber-200/45 blur-3xl" />
        <div className="absolute top-1/4 -right-32 h-[28rem] w-[28rem] rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-sm flex-col">
        {/* 프로필 사진 뒤의 연한 색: 유리 링 너머로 비쳐 보이도록 */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-4 -z-10 h-80">
          <div className="absolute left-1/3 top-0 h-60 w-60 rounded-full bg-rose-300/50 blur-3xl" />
          <div className="absolute right-1/3 top-24 h-56 w-56 rounded-full bg-amber-300/50 blur-3xl" />
        </div>

        {/* 카드 바로 뒤의 진한 살구·코랄 색: 유리 너머로 색 변화가 비쳐 보이게 하는 핵심 */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[480px] -z-10 h-96">
          <div className="absolute -left-16 top-0 h-60 w-60 rounded-full bg-orange-300/45 blur-3xl" />
          <div className="absolute -right-16 top-24 h-64 w-64 rounded-full bg-rose-300/40 blur-3xl" />
          <div className="absolute left-1/4 top-52 h-52 w-52 rounded-full bg-amber-200/55 blur-3xl" />
        </div>

        {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />

        {/* 하단: 링크 카드 목록 (세로 배치) */}
        <ul className="mt-16 flex flex-col gap-5">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard title={link.title} url={link.url} icon={link.icon} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
