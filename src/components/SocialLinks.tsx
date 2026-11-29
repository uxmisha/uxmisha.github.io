import { site } from "@/lib/site";

const links = [
  { name: "LinkedIn", href: site.linkedinUrl, icon: "/images/linkedin.svg" },
  { name: "Behance", href: site.behanceUrl, icon: "/images/behance.svg" },
];

type Props = { className?: string; linkClass?: string };

/** The social profile icons, shown in "About me" and in the footer. */
export function SocialLinks({ className = "", linkClass = "" }: Props) {
  return (
    <ul className={`flex items-center ${className}`}>
      {links.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.name}
            className={`flex size-11 items-center justify-center rounded-full transition hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${linkClass}`}
          >
            <img src={link.icon} alt="" width={24} height={24} />
          </a>
        </li>
      ))}
    </ul>
  );
}
