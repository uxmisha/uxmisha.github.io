import Image from "next/image";

/**
 * White brush stroke that straddles the top edge of a section.
 * `offset` is how much of its height sits above that edge (from the Figma frame).
 */
export function BrushDivider({ offset, flipped = false }: { offset: string; flipped?: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(56px,10vw,150px)]"
      style={{ translate: `0 -${offset}` }}
    >
      <Image
        src="/images/brush-divider.png"
        alt=""
        fill
        sizes="(max-width: 500px) 750px, (max-width: 1500px) 150vw, 100vw"
        className={`object-cover ${flipped ? "rotate-180" : ""}`}
      />
    </div>
  );
}
