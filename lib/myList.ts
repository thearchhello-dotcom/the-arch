/**
 * The list a parent asked to print. It is kept in their own browser and nowhere
 * else: OurList.tsx saves it when they sign up, /my-list reads it back after
 * they confirm. Opened on another device there is nothing to read, so that page
 * offers the plain tick list instead.
 */
export interface SavedList {
  title: string;
  /** "March", when a list maker asked. */
  due?: string;
  /** The day it was made, because prices move. */
  date: string;
  rows: { group: string; name: string; retailer: string; price: number; sized: boolean }[];
  /** The heading over `off`, when it isn't "Not needed". */
  offTitle?: string;
  /** What they took off without saying they have one. */
  off: string[];
  /** What they took off and wrote in: "The baby bath", "Shnuggle". */
  got: { thing: string; what: string }[];
  /** Things to tick off that the edit doesn't sell. */
  extras: string[];
  /** Questions to ask, on a list that has them. */
  ask?: string[];
  /** For a child starting somewhere, so it asks for their first day, not a due date. */
  forChild?: boolean;
}

const KEY = "ta-my-list";

export function saveList(list: SavedList) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Private browsing can refuse; they get the plain tick list.
  }
}

export function readList(): SavedList | null {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return Array.isArray(list?.rows) && Array.isArray(list.got) && list.rows.length > 0 ? list : null;
  } catch {
    return null;
  }
}
