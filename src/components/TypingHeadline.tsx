"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/lib/i18n";

const headlines = {
  es: { lead: "Una diseñadora UX con mente de ", accent: "cohete" },
  en: { lead: "A UX designer with a rocket-powered ", accent: "mind" },
};

const START_DELAY = 400;
const CHARACTER_DELAY = 60;
/** How long the cursor keeps blinking after the last character. */
const CURSOR_LINGER = 1800;

function Cursor() {
  return (
    <span className="relative motion-reduce:hidden">
      <span className="absolute bottom-[0.08em] left-0 h-[0.82em] w-[0.06em] animate-caret bg-accent" />
    </span>
  );
}

/** Untyped characters stay in the layout, so lines never jump while typing. */
function Segment({ text, typed, cursor }: { text: string; typed: number; cursor: boolean }) {
  return (
    <>
      {text.slice(0, typed)}
      {cursor && <Cursor />}
      <span className="type-rest invisible motion-reduce:visible">{text.slice(typed)}</span>
    </>
  );
}

type Props = {
  className?: string;
  /** Dissolves in once the headline has been typed. */
  children?: ReactNode;
};

/** Changing the language types the headline again from the start. */
export function TypingHeadline(props: Props) {
  const language = useLanguage();
  return <Typing key={language} {...headlines[language]} {...props} />;
}

function Typing({ lead, accent, className, children }: Props & (typeof headlines)["en"]) {
  const total = lead.length + accent.length;
  const [typed, setTyped] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const done = typed >= total;
    const delay = done ? CURSOR_LINGER : typed === 0 ? START_DELAY : CHARACTER_DELAY;
    const timer = setTimeout(() => {
      if (done) setShowCursor(false);
      else setTyped(typed + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [typed, total]);

  const inLead = typed < lead.length;

  return (
    <>
      <h1 className={className}>
        {/* Screen readers and search engines get the whole sentence at once. */}
        <span className="sr-only">{lead + accent}</span>
        <span aria-hidden>
          <Segment text={lead} typed={typed} cursor={showCursor && inLead} />
          <span className="text-accent">
            <Segment
              text={accent}
              typed={Math.max(0, typed - lead.length)}
              cursor={showCursor && !inLead}
            />
          </span>
        </span>
        <noscript>
          <style>{".type-rest{visibility:visible}.type-after{opacity:1}"}</style>
        </noscript>
      </h1>
      <div
        className={`type-after transition-opacity duration-[1500ms] ease-in-out motion-reduce:opacity-100 motion-reduce:transition-none ${
          typed >= total ? "opacity-100" : "opacity-0"
        }`}
      >
        {children}
      </div>
    </>
  );
}
