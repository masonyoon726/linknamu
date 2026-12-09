import type { LinkIconName } from "@/components/LinkIcon";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon: LinkIconName;
};

export type ProfileData = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 보여 주기용 더미 값입니다. 나중에 실제 내용으로 바꿔 주세요.
export const profile: ProfileData = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.png",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/masonyoon726", icon: "github" },
    { id: "blog", title: "블로그", url: "https://section.blog.naver.com/", icon: "naverBlog" },
    { id: "email", title: "이메일", url: "mailto:masonyoon726@gmail.com", icon: "gmail" },
  ],
};
