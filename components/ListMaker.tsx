"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import OurList, { type ListRow, type ListSoFar } from "@/components/OurList";
import type { ListMaker as Maker } from "@/data/listMakers";
import { makeList, season, type Answers, type MadeList } from "@/lib/listMaker";

/**
 * The questions, then the list. Each answer is one tap and moves on by itself.
 * The list comes straight after the last one: the email is only asked for at the
 * end, to print it (PrintMyList.tsx).
 *
 * The answers live in this component and nowhere else. They are not in the
 * address, not stored and not counted in analytics. The list they make does go in
 * the address, as it does on an edit, so a refresh keeps it. The one exception is
 * the month, which is kept on their own device with a list they ask to print.
 */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const COLOURS: { value: Answers["tone"]; name: string; dots: string[] }[] = [
  { value: "n", name: "Soft neutrals", dots: ["#efe5d3", "#d8c3a5", "#a98467"] },
  { value: "s", name: "Sage green", dots: ["#e1e8dc", "#a9b89c", "#7c9070"] },
  { value: "p", name: "Blush pink", dots: ["#f8e4e0", "#e9bdb5", "#cf8f88"] },
  { value: "any", name: "I don't mind", dots: ["#d8c3a5", "#a9b89c", "#e9bdb5"] },
];
const TONE_NAME = { n: "neutral", s: "sage", p: "pink", any: "" };
const SEASON_NOTE = { cold: "long sleeved", mild: "short sleeved", warm: "sleeveless" };
const LAST = 4;

const tap =
  "rounded-[18px] border-2 px-4 py-3.5 text-left font-display text-base font-semibold text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const picked = (on: boolean) => (on ? "border-terracotta bg-white" : "border-line bg-card hover:border-terracotta");

const joined = (names: string[]) => {
  const low = names.map((n) => (n.startsWith("Moses") ? n : n.charAt(0).toLowerCase() + n.slice(1)));
  return low.length < 2 ? low.join("") : `${low.slice(0, -1).join(", ")} and ${low[low.length - 1]}`;
};

export default function ListMaker({
  maker,
  pieces,
  pays,
  url,
  offer,
  extras,
}: {
  maker: Maker;
  pieces: ListRow[];
  /** Shops whose links earn, to settle a tie between two sets of shops. */
  pays: string[];
  url: string;
  offer?: string;
  extras?: string[];
}) {
  // -1 until the address has been read: it may already hold a list.
  const [step, setStep] = useState(-1);
  const [thisMonth, setThisMonth] = useState(1);
  const [due, setDue] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [got, setGot] = useState<string[]>([]);
  const [made, setMade] = useState<MadeList | null>(null);
  const [showing, setShowing] = useState(false);
  // Which part of the list, when it comes in parts: mum's bag, baby's or both.
  const [partName, setPartName] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const part = maker.parts?.find((p) => p.name === partName);
  // The same array until the answer changes, because OurList reads the address
  // again whenever its pieces do.
  const mine = useMemo(() => (part ? pieces.filter((p) => part.groups.includes(p.group)) : pieces), [part, pieces]);

  useEffect(() => {
    setThisMonth(new Date().getMonth() + 1);
    // Their own list after a refresh, or one that somebody sent them.
    const read = () => {
      const list = /^#(?:list|my)=(.*)$/.exec(window.location.hash);
      if (!list) return;
      // Baby's list alone shouldn't come back with mum's crossed out under it.
      const keys = list[1].split(".");
      const groups = pieces
        .filter((row) => [row, ...(row.others ?? []), ...(row.more ?? [])].some((o) => keys.includes(o.key)))
        .map((row) => row.group);
      const fits = maker.parts?.filter((p) => groups.every((g) => p.groups.includes(g))) ?? [];
      if (groups.length) setPartName(fits.sort((a, b) => a.groups.length - b.groups.length)[0]?.name ?? null);
      setShowing(true);
    };
    read();
    setStep(0);
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [maker, pieces]);

  // The next question, or the list, starts where they can see it and is read out.
  useEffect(() => {
    if (!moved.current) return;
    box.current?.scrollIntoView({ block: "start" });
    heading.current?.focus({ preventScroll: true });
  }, [step, showing]);

  function go(to: number) {
    moved.current = true;
    setStep(to);
  }

  function answer(more: Partial<Answers>) {
    const now = { ...answers, ...more };
    setAnswers(now);
    if (step < LAST) return go(step + 1);
    const list = makeList(
      mine,
      maker,
      {
        month: now.month ?? null,
        tone: now.tone ?? "any",
        budget: now.budget ?? null,
        got,
        fewer: now.fewer ?? false,
      },
      pays
    );
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", `${pathname}${search}#my=${list.keys.join(".")}`);
    moved.current = true;
    setMade(list);
    setShowing(true);
  }

  function again() {
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", pathname + search);
    moved.current = true;
    setMade(null);
    setShowing(false);
    setStep(0);
  }

  const inSeason = maker.seasonal;
  const notes: string[] = [];
  if (made) {
    if (made.leftOff.length)
      notes.push(`To keep it under £${answers.budget} I've left off the ${joined(made.leftOff)}. They're crossed out below if you want any of them back.`);
    if (made.neutral && answers.tone) notes.push(`Some bits are neutral, to go with the ${TONE_NAME[answers.tone]}.`);
    if (made.otherColour) notes.push("A few are in other colours, to keep it to fewer shops.");
    if (inSeason && answers.month && !got.includes(inSeason.id) && !made.leftOff.some((n) => n.toLowerCase() === inSeason.name))
      notes.push(`The ${inSeason.name} are ${SEASON_NOTE[season(answers.month)]}, for ${/^[AO]/.test(MONTHS[answers.month - 1]) ? "an" : "a"} ${MONTHS[answers.month - 1]} baby.`);
  }

  const top = (list: ListSoFar) => (
    <>
      <h2 ref={heading} tabIndex={-1} className="font-display text-2xl sm:text-3xl font-semibold text-ink outline-none">
        {list.shops.length ? `Your list, ${list.money} all in` : "You've got the lot"}
      </h2>
      {list.shops.length > 0 && (
        <>
          <p className="mt-1 text-ink">
            {list.count} from {list.shops.length} shop{list.shops.length === 1 ? "" : "s"}
          </p>
          <ul className="mt-4 rounded-[20px] bg-card px-4 py-2 text-[15px] text-ink">
            {list.shops.map((s) => (
              <li key={s.name} className="flex justify-between gap-3 py-1">
                <span>
                  {s.name} <span className="text-ink-soft">({s.count})</span>
                </span>
                <span className="font-semibold">{s.money}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {notes.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2 leading-relaxed text-ink">
          {notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
      <p className="mt-4 leading-relaxed text-ink">
        Swap anything you like, take things off, then send it to family or print it.
      </p>
      <button
        type="button"
        onClick={again}
        className="mt-1 py-2 text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-terracotta"
      >
        {made ? "Change my answers" : "Answer the questions again"}
      </button>
    </>
  );

  if (showing) {
    return (
      <div ref={box} className="scroll-mt-20">
        <OurList
          pieces={mine}
          title={maker.title}
          url={url}
          slug={`${maker.slug}-maker`}
          offer={offer}
          extras={part?.extras ?? extras}
          top={top}
          due={due ?? undefined}
          onStartAgain={again}
        />
      </div>
    );
  }

  const months = Array.from({ length: 10 }, (_, i) => ((thisMonth - 1 + i) % 12) + 1);
  const questions = [
    maker.parts ? "Who are we packing for?" : "When's baby due?",
    "Which colours do you like?",
    "What's your rough budget?",
    "What have you already got?",
    "Fewer shops, or happy to mix?",
  ];
  const budgets = part?.budgets ?? maker.budgets;
  const things = mine.flatMap((p) => maker.things.filter((t) => t.id === p.id));

  return (
    <section ref={box} aria-labelledby="question" className="scroll-mt-20 px-5 pt-6 pb-12 sm:px-8 md:px-14">
      <div className="max-w-2xl min-h-[460px] rounded-[28px] bg-pop-sun/45 p-5 sm:p-8">
        {step >= 0 && (
          <>
            <div className="flex min-h-10 items-center justify-between text-sm font-semibold text-ink">
              <span>
                {step + 1} of {questions.length}
              </span>
              {step > 0 && (
                <button type="button" onClick={() => go(step - 1)} className="px-2 py-2 underline underline-offset-4 hover:text-terracotta">
                  Back
                </button>
              )}
            </div>
            <div aria-hidden="true" className="mt-1 flex gap-1.5">
              {questions.map((q, i) => (
                <span key={q} className={`h-1.5 flex-1 rounded-pill ${i <= step ? "bg-terracotta" : "bg-card"}`} />
              ))}
            </div>
            <h2 id="question" ref={heading} tabIndex={-1} className="mt-6 font-display text-2xl sm:text-3xl font-semibold text-ink outline-none">
              {questions[step]}
            </h2>

            {step === 0 && maker.parts && (
              <div className="mt-5 grid gap-2.5">
                {maker.parts.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    aria-pressed={partName === p.name}
                    onClick={() => {
                      // Something ticked for the other bag no longer counts.
                      if (p.name !== partName) setGot([]);
                      setPartName(p.name);
                      answer({ month: null });
                    }}
                    className={`${tap} ${picked(partName === p.name)}`}
                  >
                    {p.name}
                    <span className="block font-body text-sm font-normal text-ink-soft">{p.why}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 0 && !maker.parts && (
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {months.map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={due === MONTHS[m - 1]}
                    onClick={() => {
                      setDue(MONTHS[m - 1]);
                      answer({ month: m });
                    }}
                    className={`${tap} ${picked(due === MONTHS[m - 1])}`}
                  >
                    {MONTHS[m - 1]}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDue(null);
                    answer({ month: thisMonth });
                  }}
                  className={`${tap} ${picked(false)}`}
                >
                  Baby&apos;s here
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDue(null);
                    answer({ month: null });
                  }}
                  className={`${tap} ${picked(false)}`}
                >
                  Skip this one
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {COLOURS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    aria-pressed={answers.tone === c.value}
                    onClick={() => answer({ tone: c.value })}
                    className={`${tap} flex items-center justify-between gap-3 ${picked(answers.tone === c.value)}`}
                  >
                    {c.name}
                    <span aria-hidden="true" className="flex -space-x-2">
                      {c.dots.map((d) => (
                        <span key={d} className="h-8 w-8 rounded-full border-2 border-white" style={{ background: d }} />
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {[...budgets, null].map((b) => (
                  <button
                    key={b ?? "none"}
                    type="button"
                    aria-pressed={answers.budget === b}
                    onClick={() => answer({ budget: b })}
                    className={`${tap} ${picked(answers.budget === b)}`}
                  >
                    {b === null ? "Show me everything" : `Up to £${b}`}
                  </button>
                ))}
              </div>
            )}

            {step === 3 && (
              <>
                <p className="mt-1.5 text-ink">Tap anything you don&apos;t need to buy.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {things.map((t) => {
                    const on = got.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setGot(on ? got.filter((g) => g !== t.id) : [...got, t.id])}
                        className={`rounded-pill border-2 px-4 py-2.5 text-[15px] font-semibold transition-colors ${
                          on ? "border-ink bg-ink text-cream" : "border-line bg-card text-ink hover:border-terracotta"
                        }`}
                      >
                        {t.name}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => go(4)}
                  className="mt-6 w-full rounded-pill bg-ink px-7 py-3.5 font-display text-base font-semibold text-cream sm:w-auto"
                >
                  {got.length ? `Next, I've got ${got.length}` : "Nothing yet"}
                </button>
              </>
            )}

            {step === 4 && (
              <div className="mt-5 grid gap-2.5">
                {[
                  { fewer: true, name: "Fewer shops", why: "To save on delivery" },
                  { fewer: false, name: "Happy to mix", why: "Closest to the colours I picked" },
                ].map((o) => (
                  <button
                    key={o.name}
                    type="button"
                    aria-pressed={answers.fewer === o.fewer}
                    onClick={() => answer({ fewer: o.fewer })}
                    className={`${tap} ${picked(answers.fewer === o.fewer)}`}
                  >
                    {o.name}
                    <span className="block font-body text-sm font-normal text-ink-soft">{o.why}</span>
                  </button>
                ))}
              </div>
            )}
            <p className="mt-6 text-sm text-ink">Your answers stay on this page. They&apos;re not sent to me.</p>
          </>
        )}
      </div>
    </section>
  );
}
