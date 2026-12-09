import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 사진 테두리: 반투명 유리 링 (뒤 배경이 흐릿하게 비침) */}
      <div className="glass rounded-full p-1">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={300}
          height={300}
          loading="eager"
          // 기본 300px, 아주 좁은 화면에서는 좌우 여백(24px×2)+링(4px×2)을 뺀 만큼만
          className="aspect-square w-[min(300px,calc(100vw-3.5rem))] rounded-full object-cover"
        />
      </div>
      <h1 className="mt-10 text-2xl font-bold tracking-tight text-stone-800">{name}</h1>
      <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-stone-600">{bio}</p>
    </section>
  );
}
