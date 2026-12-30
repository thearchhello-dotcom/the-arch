import { site } from "@/lib/site";

/**
 * Off until Gemma has checked the data protection side (asked 28 December 2026).
 * While it is off, what people write in as "already got" prints on their own
 * list and goes nowhere else. Turning it on sends it to Kit with their email and
 * brings back the note by the sign-up button and the privacy page paragraph.
 */
export const SEND_ALREADY_GOT = false;

/**
 * Sends an address to Kit, which emails the person to confirm it.
 * `alreadyGot` is what they wrote in on a list to print. It goes in the custom
 * field "already_got", which has to exist in Kit first (Subscribers, any
 * subscriber, add a new field called "Already got") or Kit drops it.
 * `list` is the free printable they asked for. It goes in "signed_up_for", which stays
 * empty for somebody who only wants to hear about new edits, so that a later sign-up
 * in the ordinary box never wipes it. A second printable does replace the first.
 * The page they were on goes in "signed_up_page". Both fields have to exist in Kit too
 * ("Signed up for" and "Signed up page"), and the privacy page says they are kept.
 * "elsewhere" means Kit has taken over the page for a quick are-you-human check.
 */
export async function joinList(
  email: string,
  { list = "", alreadyGot = "" }: { list?: string; alreadyGot?: string } = {},
): Promise<"done" | "elsewhere" | "error"> {
  const body = new FormData();
  // Kit's form expects the field to be called email_address.
  body.set("email_address", email);
  if (list) body.set("fields[signed_up_for]", list);
  // The path only: anything after # is the list they have made, which stays with them.
  body.set("fields[signed_up_page]", window.location.pathname);
  if (SEND_ALREADY_GOT && alreadyGot) body.set("fields[already_got]", alreadyGot);
  try {
    const res = await fetch(site.newsletterEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    if (!res.ok) return "error";
    // Kit answers 200 even when it refuses an address, so read the verdict.
    const result = await res.json();
    if (result.status === "failed") return "error";
    // "quarantined" means Kit wants a quick are-you-human check before it sends
    // the confirmation email. Its own script shows that page; we send them to it.
    if (result.status === "quarantined" && typeof result.url === "string") {
      window.location.assign(result.url);
      return "elsewhere";
    }
    return "done";
  } catch {
    return "error";
  }
}
