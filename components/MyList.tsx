"use client";

import { useEffect, useState } from "react";
import { readList, type SavedList } from "@/lib/myList";

const PLAIN = "/printables/newborn-essentials-tick-list.pdf";
const NURSERY = "/edits/starting-nursery-board-7.png";
const field =
  "mt-1 w-full rounded-pill border border-line bg-card px-5 py-3 text-base text-ink placeholder:text-ink-faint focus:border-terracotta focus:outline-none";
const box = "inline-block h-[3.8mm] w-[3.8mm] shrink-0 rounded-[1mm] border-[0.4mm] border-[#526966]";

/** The printable: a name, what is left to get, and the total. Fits one A4 page. */
export default function MyList() {
  const [list, setList] = useState<SavedList | null | undefined>(undefined);
  const [name, setName] = useState("");
  const [due, setDue] = useState("");

  useEffect(() => {
    const saved = readList();
    setList(saved);
    if (saved?.due) setDue(saved.due);
  }, []);

  if (list === undefined) return <main className="min-h-[60vh]" />;

  if (!list) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-2xl px-5 py-12 sm:px-8">
        <h1 className="font-display text-3xl font-semibold text-ink">Thank you, you&apos;re on the list</h1>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Here&apos;s the newborn tick list to print, with room for your own bits.
        </p>
        <a
          href={PLAIN}
          className="mt-5 inline-block rounded-pill bg-ink px-6 py-3 font-display font-semibold text-cream"
        >
          Open the tick list
        </a>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Came from the nursery one?{" "}
          <a href={NURSERY} className="font-semibold text-ink underline underline-offset-4">
            Open the starting nursery tick list
          </a>
        </p>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          Made your own list with your picks on? It&apos;s kept on the phone or computer you made it on,
          so open your email there and it will be waiting.
        </p>
      </main>
    );
  }

  const total = list.rows.reduce((s, r) => s + r.price, 0);
  const sized = list.rows.some((r) => r.sized);
  const groups = [...new Set(list.rows.map((r) => r.group))];
  const who = name.trim();

  return (
    <main className="mx-auto max-w-[230mm] px-5 py-10 sm:px-8 print:m-0 print:max-w-none print:p-0">
      <style>{`@media print{@page{size:A4;margin:11mm 12mm}html,body{background:#fff!important}body::before,body::after{display:none!important}}`}</style>
      <div className="max-w-2xl print:hidden">
        <h1 className="font-display text-3xl font-semibold text-ink">Your list is ready</h1>
        <p className="mt-2 leading-relaxed text-ink-soft">
          Add a name if you like, then download it or print it. What you type stays on this page. It
          isn&apos;t sent to me or saved.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold text-ink">
            Whose list is it?
            <input className={field} value={name} maxLength={22} onChange={(e) => setName(e.target.value)} placeholder={list.forChild ? "Taylor" : "Baby Taylor"} />
          </label>
          <label className="text-sm font-bold text-ink">
            {list.forChild ? "When's their first day?" : "When is baby due?"}
            <input className={field} value={due} maxLength={24} onChange={(e) => setDue(e.target.value)} placeholder={list.forChild ? "Monday 4 January" : "March"} />
          </label>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="mt-5 rounded-pill bg-ink px-7 py-3 font-display font-semibold text-cream"
        >
          Download or print my list
        </button>
      </div>

      <article className="mt-8 bg-white p-5 text-[#4a372a] shadow-sm sm:p-8 print:m-0 print:p-[0.6mm] print:shadow-none">
        <p className="font-display text-sm font-semibold">the <span className="text-coral">&middot;</span> arch</p>
        <h2 className="mt-1 font-display text-3xl font-semibold leading-tight text-[#526966] break-words">
          {who ? `${who}${/s$/i.test(who) ? "’" : "’s"} list` : "Our list"}
        </h2>
        <p className="font-display text-[15px] font-medium">
          {list.title}
          {due.trim() && `, ${list.forChild ? "first day" : "due"} ${due.trim()}`}
        </p>

        <table className="mt-3 w-full border-collapse text-left text-[13px] leading-tight print:text-[9pt]">
          <thead className="bg-[#e1e8e5] font-display">
            <tr>
              <th className="p-1.5 font-semibold">Still to get</th>
              <th className="p-1.5 font-semibold">Shop</th>
              <th className="p-1.5 font-semibold">Price</th>
              {!list.forChild && <th className="w-[22%] p-1.5 font-semibold">Who&apos;s buying it</th>}
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g}>
              <tr className="bg-[#f7f1e3]">
                <th colSpan={list.forChild ? 3 : 4} className="border border-[#d8cbb9] px-1.5 py-0.5 font-display text-xs font-semibold text-[#526966]">{g}</th>
              </tr>
              {list.rows.filter((r) => r.group === g).map((r) => (
                <tr key={r.name} className="break-inside-avoid">
                  <td className="border border-[#d8cbb9] px-1.5 py-1">
                    <span className="flex items-center gap-2"><i className={box} />{r.name}</span>
                  </td>
                  <td className="border border-[#d8cbb9] px-1.5 py-1">{r.retailer}</td>
                  <td className="border border-[#d8cbb9] px-1.5 py-1 whitespace-nowrap">{r.sized && "from "}£{r.price.toFixed(2)}</td>
                  {!list.forChild && <td className="border border-[#d8cbb9]" />}
                </tr>
              ))}
            </tbody>
          ))}
        </table>

        <div className="mt-3 flex items-baseline justify-between gap-3 rounded-2xl border-2 border-[#526966] px-4 py-2 font-display break-inside-avoid">
          <span className="text-sm font-medium">{list.rows.length} piece{list.rows.length === 1 ? "" : "s"} still to get, all in</span>
          <span className="text-2xl font-semibold text-[#526966]">{sized && "from "}£{total.toFixed(2)}</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 text-[13px] break-inside-avoid print:text-[9pt]">
          {list.got.length > 0 && (
            <section className="rounded-2xl border border-[#526966] px-4 py-2.5">
              <h3 className="font-display text-sm font-semibold text-[#526966]">Already got</h3>
              <ul className="mt-1 leading-snug">
                {list.got.map((g) => (
                  <li key={g.thing} className="break-words">{g.thing}: {g.what}</li>
                ))}
              </ul>
            </section>
          )}
          {list.extras.length > 0 && (
            <section className={`rounded-2xl border border-[#526966] px-4 py-2.5 ${list.off.length + list.got.length ? "" : "col-span-2"}`}>
              <h3 className="font-display text-sm font-semibold text-[#526966]">Other bits to tick off</h3>
              <ul className="mt-1 grid grid-cols-1 gap-x-3 gap-y-1 sm:grid-cols-2 print:grid-cols-2">
                {list.extras.map((x) => (
                  <li key={x} className="flex items-center gap-2"><i className={box} />{x}</li>
                ))}
              </ul>
            </section>
          )}
          {list.off.length > 0 && (
            <section className={`rounded-2xl border border-[#526966] px-4 py-2.5 ${list.got.length && list.extras.length ? "col-span-2" : ""}`}>
              <h3 className="font-display text-sm font-semibold text-[#526966]">{list.offTitle ?? "Not needed"}</h3>
              <p className="mt-1 leading-snug">{list.off.join(", ")}</p>
            </section>
          )}
          {list.ask && list.ask.length > 0 && (
            <section className="col-span-2 rounded-2xl border border-[#526966] px-4 py-2.5">
              <h3 className="font-display text-sm font-semibold text-[#526966]">Ask the nursery</h3>
              <ul className="mt-1 grid grid-cols-1 gap-x-3 gap-y-1 sm:grid-cols-2 print:grid-cols-2">
                {list.ask.map((x) => (
                  <li key={x} className="flex items-center gap-2"><i className={box} />{x}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <p className="mt-3 text-[11px] text-[#6b5a47] print:text-[8pt]">
          Made at thearchedits.co.uk on {list.date}. Prices change, so check with the shop before you buy.
        </p>
      </article>
    </main>
  );
}
