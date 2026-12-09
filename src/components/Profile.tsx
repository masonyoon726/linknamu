import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={224}
        height={224}
        loading="eager"
        className="h-44 w-44 rounded-full object-cover ring-4 ring-white shadow-md sm:h-56 sm:w-56"
      />
      <h1 className="mt-8 text-2xl font-bold text-zinc-900">{name}</h1>
      <p className="mt-2 text-base text-zinc-600">{bio}</p>
    </section>
  );
}
