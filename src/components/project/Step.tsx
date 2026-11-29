import { heading } from "./styles";

type Props = {
  number: string;
  /** A line break in the title is kept. */
  title: string;
  /** Color and title width differ between projects. */
  numberClass?: string;
  titleClass?: string;
};

/** Large step number with its title beside it. */
export function Step({
  number,
  title,
  numberClass = "text-primary",
  titleClass = "max-w-[6em]",
}: Props) {
  return (
    <div className="flex items-center gap-4">
      <span
        aria-hidden
        className={`font-condensed text-[72px] font-semibold leading-none lg:text-[length:clamp(72px,6.4vw,96px)] ${numberClass}`}
      >
        {number}
      </span>
      <h2 className={`${heading} whitespace-pre-line !leading-none ${titleClass}`}>{title}</h2>
    </div>
  );
}
