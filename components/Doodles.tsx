/**
 * Little hand-drawn doodles for the Journal: stars, moons, hearts, squiggles.
 *
 * Drawn as plain SVG paths with slightly uneven lines and rounded ends, so they
 * read as pen rather than clip-art, and they take their colour from the brand
 * palette. They are decoration only: hidden from screen readers, never
 * clickable, and they sit beside the text rather than over it.
 */

type Kind = "star" | "sparkle" | "moon" | "heart" | "swirl" | "cross" | "dots";

const PATHS: Record<Kind, string[]> = {
  star: ["M12.2 2.6 L14.7 9 L21.6 9.7 L16.3 14.2 L18 21 L11.9 17.5 L6 21.3 L7.7 14.5 L2.4 9.8 L9.4 9.2 Z"],
  sparkle: ["M12.4 3 C12.1 8.8 12.2 15 11.7 21", "M3.2 12.4 C9 12 15.2 11.7 20.9 11.8", "M6.6 6.4 L17.4 17.6", "M17.6 6.5 L6.5 17.4"],
  moon: ["M17.6 3.4 C11 4.1 6.9 9.6 8.4 15.6 C10 21.1 17.2 22.2 21 18.4 C14.6 18.6 12.1 11.2 17.6 3.4 Z"],
  heart: ["M12 20.6 C3.8 14.6 2.4 9.2 5.9 6.1 C8.4 4 11 5.5 12 7.6 C13.1 5.4 15.6 4 18.1 6.1 C21.7 9.2 20.2 14.6 12 20.6 Z"],
  swirl: ["M12 12.2 C11.8 10 14.2 9.4 15.2 11.2 C16.6 13.8 13.4 16.3 10.4 14.7 C6.8 12.6 8 7.1 12.6 6.6 C17.6 6.1 20.2 11.2 18 15.6"],
  cross: ["M5.2 5.4 C9 9.4 14.8 14.8 18.8 18.6", "M18.6 5.2 C14.8 9.2 9.4 14.6 5.4 18.8"],
  dots: [],
};

export type DoodleColour = "terracotta" | "gold" | "sage" | "sky" | "berry" | "ink";

const COLOURS: Record<DoodleColour, string> = {
  terracotta: "var(--color-terracotta)",
  gold: "var(--color-gold)",
  sage: "var(--color-sage)",
  sky: "var(--color-pop-sky)",
  berry: "var(--color-pop-berry)",
  ink: "var(--color-ink-faint)",
};

export function Doodle({
  kind,
  colour = "terracotta",
  size = 28,
  rotate = 0,
  filled = false,
  className = "",
}: {
  kind: Kind;
  colour?: DoodleColour;
  size?: number;
  rotate?: number;
  /** A light wash of the colour inside the outline, like a pen drawing coloured in. */
  filled?: boolean;
  className?: string;
}) {
  const c = COLOURS[colour];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none shrink-0 ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {kind === "dots" ? (
        <>
          <circle cx="6" cy="8" r="1.3" fill={c} />
          <circle cx="13" cy="5.5" r="1.1" fill={c} />
          <circle cx="17.5" cy="12" r="1.4" fill={c} />
          <circle cx="9" cy="16.5" r="1.2" fill={c} />
        </>
      ) : (
        PATHS[kind].map((d, i) => (
          <path key={i} d={d} fill={filled && i === 0 ? c : "none"} fillOpacity={filled && i === 0 ? 0.22 : 0} />
        ))
      )}
    </svg>
  );
}

/** A wobbly pen underline for a heading. */
export function DoodleUnderline({
  colour = "gold",
  width = 150,
  className = "",
}: {
  colour?: DoodleColour;
  width?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={width}
      height={width * 0.1}
      viewBox="0 0 150 15"
      fill="none"
      stroke={COLOURS[colour]}
      strokeWidth={3}
      strokeLinecap="round"
      className={`pointer-events-none block ${className}`}
    >
      <path d="M3 8 C13 2.5 22 13 33 7.5 C44 2 52 12.5 63 7.8 C74 3 83 12.8 94 7.6 C105 2.8 114 12 125 7.7 C132 5 140 8.5 147 6.6" />
    </svg>
  );
}

/** A row of mixed doodles to break up the page between sections. */
export function DoodleDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 sm:gap-4 my-10 max-w-[640px] ${className}`}>
      <Doodle kind="star" colour="gold" size={30} rotate={-12} filled />
      <svg width="64" height="14" viewBox="0 0 64 14" fill="none" stroke="var(--color-sage)" strokeWidth="2.4" strokeLinecap="round" className="pointer-events-none">
        <path d="M2 8 C8 1.5 14 13 20 7 C26 1.5 32 13 38 7 C44 1.5 50 13 56 7.5 C58.5 5 61 6.5 62 7.5" />
      </svg>
      <Doodle kind="heart" colour="terracotta" size={28} rotate={8} filled />
      <svg width="64" height="14" viewBox="0 0 64 14" fill="none" stroke="var(--color-pop-sky)" strokeWidth="2.4" strokeLinecap="round" className="pointer-events-none">
        <path d="M2 7 C8 12.5 14 1.5 20 7.5 C26 12.5 32 1.5 38 7.5 C44 12.5 50 1.5 56 7 C58.5 9 61 8 62 7" />
      </svg>
      <Doodle kind="sparkle" colour="berry" size={28} rotate={10} />
    </div>
  );
}

/** A hand-drawn curly arrow, for a handwritten note to point at something. */
export function DoodleArrow({ colour = "terracotta", className = "" }: { colour?: DoodleColour; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="64"
      height="44"
      viewBox="0 0 64 44"
      fill="none"
      stroke={COLOURS[colour]}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none ${className}`}
    >
      <path d="M3 6 C16 2 30 10 34 22 C37 31 33 39 26 40" />
      <path d="M31 33 L25.5 40.5 L34.5 41.5" />
    </svg>
  );
}
