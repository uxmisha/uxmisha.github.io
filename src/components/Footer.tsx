import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="flex h-16 items-center justify-between bg-lavender pl-2.5 pr-5 md:pl-[34px] md:pr-[58px]">
      <SocialLinks className="gap-1" />
      <img
        src="/images/logo.png"
        alt="Misha"
        width={143}
        height={128}
        className="h-auto w-9"
      />
    </footer>
  );
}
