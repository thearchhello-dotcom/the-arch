import type { ListMaker, Tone } from "@/data/listMakers";
import type { ListPiece, ListRow } from "@/components/OurList";

/**
 * Turns a parent's answers into a starting list. It only picks: the list itself,
 * its total and its links are OurList.tsx, so everything can still be changed.
 *
 * It runs in the browser and nothing it is told leaves the page.
 */
export interface Answers {
  /** 1 to 12, or null for "not sure". */
  month: number | null;
  /** "any" is "I don't mind". */
  tone: "n" | "s" | "p" | "any";
  budget: number | null;
  /** Row ids they already have. */
  got: string[];
  fewer: boolean;
}

export interface MadeList {
  /** The keys that go in the address, which is how OurList is told what to show. */
  keys: string[];
  /** Left off to keep to the budget, by name. */
  leftOff: string[];
  /** On the list, but not in the colour they asked for. */
  otherColour: number;
  neutral: number;
}

const BOARD: Record<string, number> = { n: 0, s: 1, p: 2, any: 0 };
// In pence, so that adding up never drifts over a budget by a rounding error.
const pence = (p: ListPiece) => Math.round(p.price * 100);

export function season(month: number): "cold" | "mild" | "warm" {
  if (month >= 6 && month <= 8) return "warm";
  return month === 4 || month === 5 || month === 9 ? "mild" : "cold";
}

export function makeList(rows: ListRow[], maker: ListMaker, a: Answers, pays: string[]): MadeList {
  type Option = { piece: ListPiece; off: number; tone: Tone };
  type Thing = { id: string; name: string; options: Option[] };

  // How far each option is from what they asked for: 0 is the piece on Gemma's own
  // board in that colour, 3 is the wrong colour altogether.
  const things: Thing[] = maker.things.flatMap((t) => {
    const row = rows.find((r) => r.id === t.id);
    if (!row || a.got.includes(t.id)) return [];
    const wanted = maker.seasonal?.id === t.id && a.month ? maker.seasonal[season(a.month)] : null;
    const first = a.tone === "any" || !t.start ? BOARD[a.tone] : Number(t.start["nsp".indexOf(a.tone)]);
    const options = [row, ...(row.others ?? [])].map((piece, i) => {
      const tone = (t.tones[i] ?? "n") as Tone;
      let off: number;
      if (wanted) off = piece.id === wanted ? 0 : 3;
      else if (i === first) off = 0;
      else if (a.tone === "any" || tone === a.tone || tone === "a") off = 0.5;
      else off = tone === "n" ? 1 : 3;
      return { piece, off, tone };
    });
    return [{ id: t.id, name: t.name, options }];
  });

  const closest = (options: Option[]) =>
    options.reduce((best, o) => (o.off < best.off || (o.off === best.off && pence(o.piece) < pence(best.piece)) ? o : best));

  // Fewer deliveries: the smallest set of shops that still sells one of everything.
  // Between equals, the one closest to their colours, then the one with more shops
  // that pay, then the cheaper.
  let shops: Set<string> | null = null;
  if (a.fewer && things.length) {
    const all = [...new Set(things.flatMap((t) => t.options.map((o) => o.piece.retailer)))];
    let best: number[] | null = null;
    for (let mask = 1; mask < 1 << all.length; mask++) {
      const set = new Set(all.filter((_, i) => mask & (1 << i)));
      const picked = things.map((t) => t.options.filter((o) => set.has(o.piece.retailer)));
      if (picked.some((o) => o.length === 0)) continue;
      const chosen = picked.map(closest);
      const score = [
        set.size,
        chosen.reduce((s, o) => s + o.off, 0),
        -[...set].filter((s) => pays.includes(s)).length,
        chosen.reduce((s, o) => s + pence(o.piece), 0),
      ];
      const first = best ? score.findIndex((n, i) => n !== best![i]) : 0;
      if (!best || (first >= 0 && score[first] < best[first])) {
        best = score;
        shops = set;
      }
    }
  }
  const open = things.map((t) => ({ ...t, options: t.options.filter((o) => !shops || shops.has(o.piece.retailer)) }));
  const ideal = new Map(open.map((t) => [t.id, closest(t.options)]));
  const list = new Map(ideal);
  const total = () => [...list.values()].reduce((s, o) => s + pence(o.piece), 0);

  if (a.budget !== null) {
    const limit = a.budget * 100;
    // First, cheaper versions that still go with their colours, taking the swap
    // that saves the most for the least change each time.
    while (total() > limit) {
      let swap: { id: string; to: Option; worth: number } | null = null;
      for (const t of open) {
        const now = list.get(t.id)!;
        for (const o of t.options) {
          const saves = pence(now.piece) - pence(o.piece);
          if (saves <= 0 || o.off > Math.max(1, now.off)) continue;
          const worth = saves / (0.2 + Math.max(0, o.off - now.off));
          if (!swap || worth > swap.worth) swap = { id: t.id, to: o, worth };
        }
      }
      if (!swap) break;
      list.set(swap.id, swap.to);
    }
    // Then leave things off, from the least pressing up.
    const dropped: { id: string; o: Option }[] = [];
    for (const t of [...open].reverse()) {
      if (total() <= limit) break;
      dropped.unshift({ id: t.id, o: list.get(t.id)! });
      list.delete(t.id);
    }
    // One big thing going can make room for smaller ones again.
    for (const { id, o } of dropped) if (total() + pence(o.piece) <= limit) list.set(id, o);
    // And for the version they'd have had in the first place.
    for (const t of open) {
      const now = list.get(t.id);
      const first = ideal.get(t.id)!;
      if (now && first.off < now.off && total() - pence(now.piece) + pence(first.piece) <= limit) list.set(t.id, first);
    }
  }

  const colour = a.tone;
  const seasonalId = maker.seasonal?.id;
  const kept = open.filter((t) => list.has(t.id));
  const tones = kept.filter((t) => t.id !== seasonalId).map((t) => list.get(t.id)!.tone);
  return {
    // In the list's own order, which is also how OurList writes them.
    keys: rows.flatMap((r) => (list.has(r.id) ? [list.get(r.id)!.piece.key] : [])),
    leftOff: open.filter((t) => !list.has(t.id)).map((t) => t.name),
    neutral: colour === "s" || colour === "p" ? tones.filter((t) => t === "n").length : 0,
    otherColour: colour === "any" ? 0 : tones.filter((t) => t !== colour && t !== "n" && t !== "a").length,
  };
}
