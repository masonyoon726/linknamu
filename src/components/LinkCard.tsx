import LinkIcon, { type LinkIconName } from "@/components/LinkIcon";

type LinkCardProps = {
  title: string;
  url: string;
  icon: LinkIconName;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ title, url, icon, count, onClick }: LinkCardProps) {
  // mailto: 링크는 새 탭 없이 메일 앱을 바로 연다
  const isWeb = url.startsWith("http");

  return (
    <a
      href={url}
      onClick={onClick}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      className="glass relative flex w-full items-center justify-center rounded-3xl px-16 py-5 font-semibold text-stone-800 transition duration-300 ease-out hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:hover:-translate-y-0.5"
    >
      {/* 아이콘은 왼쪽 고정, 제목은 카드 정중앙, 클릭 수는 오른쪽 */}
      <LinkIcon name={icon} className="absolute left-5 h-5.5 w-5.5" />
      {title}
      <span className="absolute right-5 text-xs font-medium tabular-nums text-stone-500">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
