import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavItems } from "./NavItems";
import { StickyNav } from "./StickyNav";

export function Header() {
  return (
    <>
      <div id="home" />
      <MobileNav />
      <header
        id="page-header"
        className="relative hidden px-6 pt-10 text-center md:block lg:pt-[min(2.725vw,47px)]"
      >
        <LanguageSwitch className="absolute right-[3.5vw] top-5" />
        <a href="#home" className="mx-auto block w-fit">
          <Logo className="h-auto w-[64px]" />
        </a>
        <nav aria-label="Main" className="mt-4 lg:mt-5">
          <ul className="flex items-center justify-center gap-x-10 xl:gap-x-14">
            <NavItems itemClass="whitespace-nowrap text-[15px] font-medium leading-[34px] tracking-[0.08em] text-nav" />
          </ul>
        </nav>
      </header>
      <StickyNav watchId="page-header" />
    </>
  );
}
