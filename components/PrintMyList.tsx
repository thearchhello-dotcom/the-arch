"use client";

import Link from "next/link";
import { useState } from "react";
import { joinList, SEND_ALREADY_GOT } from "@/lib/kit";
import { saveList, type SavedList } from "@/lib/myList";
import { site } from "@/lib/site";

/** Under the list: their list to print, with a name on, for joining the email list. */
export default function PrintMyList({ list, wroteIn, note, forChild }: { list: () => SavedList; wroteIn: boolean; note?: string; forChild?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setStatus("sending");
    const mine = list();
    saveList(mine);
    const result = await joinList(email, {
      list: mine.title,
      alreadyGot: mine.got.map((g) => `${g.thing}: ${g.what}`).join("; "),
    });
    if (result === "elsewhere") return;
    setStatus(result);
    if (result === "done") window.gtag?.("event", "sign_up", { method: "print_my_list" });
  }

  return (
    <div id="free-printable" className="mt-6 scroll-mt-24 rounded-[22px] bg-card p-5 sm:p-6">
      <h3 className="font-display text-xl font-semibold text-ink">Free printable: your own list</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
        Download the list you&apos;ve just made, with your prices{forChild ? " and your total" : ", your total and a space for who's buying what"}. {note && `${note} `}Pop your email in and it&apos;s yours. I&apos;ll also let you know when there&apos;s a new edit, and you can
        leave whenever you like.
      </p>
      {SEND_ALREADY_GOT && wroteIn && status !== "done" && (
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          What you&apos;ve written in as already got comes to me with your email. It helps me choose what
          to put in the next edit. Rather not? Clear the box first.
        </p>
      )}
      {status === "done" ? (
        <div role="status" className="mt-4">
          <Link
            href="/my-list"
            className="inline-block rounded-pill bg-ink px-6 py-3 font-display text-[15px] font-semibold text-cream"
          >
            Open my printable
          </Link>
          <p className="mt-3 text-[15px] leading-relaxed text-ink">
            I&apos;ve sent you an email too. Tap the button in it so I can let you know when there&apos;s a new
            edit. If it hasn&apos;t come, look in junk.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="print-list-email" className="sr-only">
            Email address
          </label>
          <input
            id="print-list-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="your@email.com"
            className="min-w-0 flex-1 rounded-pill border border-line bg-cream px-5 py-3 text-base text-ink placeholder:text-ink-faint focus:border-terracotta focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-pill bg-ink px-6 py-3 font-display text-[15px] font-semibold text-cream disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Get my free printable"}
          </button>
        </form>
      )}
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-ink">
          That didn&apos;t go through. Please try again, or email{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      )}
    </div>
  );
}
