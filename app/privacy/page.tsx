import { SEND_ALREADY_GOT } from "@/lib/kit";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Prose from "@/components/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy & cookies",
  description:
    "What The Arch collects, what it doesn't, and how cookies and affiliate tracking work on this site.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <Prose
        eyebrow="Privacy"
        title="Privacy & cookies"
        intro="What's collected, what isn't, and what you can do about it."
        updated={site.policiesUpdated}
      >
        <h2>Who runs this site</h2>
        <p>
          The Arch is a personal publication run by {site.owner}, based in {site.location}.
          For data protection purposes that makes her the data controller. She can be reached at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>What this site collects</h2>
        <p>
          Very little, and none of it deliberately identifying. The Arch has no accounts, no
          logins, no comments and no shop &mdash; there is nowhere to hand over personal
          information, and no database storing it.
        </p>
        <h3>If you email</h3>
        <p>
          Your message and address sit in an ordinary email inbox, used only to reply to you. They
          aren&apos;t added to any list without you asking.
        </p>
        <h3>If you sign up to the newsletter</h3>
        <p>
          Your email address is stored with Kit, the email service used to collect and send
          emails, solely to let you know when there is a new edit. You confirm your address by
          email first. There&apos;s an unsubscribe link on every email, and unsubscribing
          removes you. Your address is never sold, rented or passed to anyone else.
        </p>
        <p>
          I also keep a note, with your email address in Kit, of which page you signed up on and
          which free printable you asked for, if any. It tells me what you&apos;re interested in, so I can send
          you the edits that suit you. You can email me to have the note deleted.
        </p>
        <p>
          If you ask to print your own list, your picks are kept in your browser on that phone or
          computer so the list is there when you open the email. Any name or date you type on it stays
          on the page and isn&apos;t sent to me.{" "}
          {!SEND_ALREADY_GOT && <>Nor is anything you write in as already got. </>} Clearing your browser&apos;s data removes the list.
        </p>
        <p>
          If you use a list maker, your answers stay in your browser and aren&apos;t sent to me. The
          month your baby is due is only kept if you ask to print your list, with the list, on your
          own phone or computer.
        </p>
        {SEND_ALREADY_GOT && (
          <p>
            If you write in something you&apos;ve already got, that is sent with your email address and
            stored with Kit, so I can see what parents are choosing and plan the next edit. It&apos;s
            optional, and you can email me to have it deleted.
          </p>
        )}
        <h3>Hosting and server logs</h3>
        <p>
          Like every website, the host records basic technical information when a page is served
          &mdash; IP address, browser type, and which page was requested. This is standard security
          and diagnostics logging, kept briefly by the host and not used to build a profile of you.
        </p>

        <h2>Cookies</h2>
        <p>There are three kinds of cookie this site may involve.</p>
        <ul>
          <li>
            <strong>Essential.</strong> One small item stored in your browser remembering the cookie
            choice you made, so you&apos;re not asked on every page. Nothing else depends on it.
          </li>
          <li>
            <strong>Analytics.</strong> Aggregated counts of which edits get read and which
            shops people click through to, and which pieces are picked or taken off a list, used to decide what to write next. This is Google
            Analytics, provided by Google. Its cookies are set only if you tap &ldquo;Accept
            all&rdquo;; if you choose &ldquo;Essential only&rdquo;, it stores nothing on your
            device. Google&apos;s own privacy policy explains how it handles that data.
          </li>
          <li>
            <strong>Affiliate tracking.</strong> If you click through to a retailer, that retailer
            (or their affiliate network) may set a cookie so a purchase can be credited back here.
            That cookie is set by <strong>them</strong>, on <strong>their</strong> site, under their
            privacy policy &mdash; not by The Arch. It records that a click came from this
            site; it does not tell us who you are or what you bought.
          </li>
        </ul>
        <p>
          You can change your mind at any time by clearing this site&apos;s data in your browser
          settings, which resets the banner. Blocking cookies entirely won&apos;t break anything
          here.
        </p>

        <h2>What is never done</h2>
        <ul>
          <li>Your data is never sold, rented or traded. Not to anyone, ever.</li>
          <li>There is no advertising network on this site and no ad-targeting profile built.</li>
          <li>No content on this site is directed at children, and no data is knowingly collected from anyone under 13.</li>
        </ul>

        <h2>Your rights</h2>
        <p>
          Under UK GDPR you can ask what personal data is held about you, ask for it to be
          corrected, ask for it to be deleted, or object to it being used. In practice that mostly
          means your newsletter subscription or an email you sent. Write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> and it will be handled within one month.
        </p>
        <p>
          If you&apos;re unhappy with how a request was handled, you can complain to the
          Information Commissioner&apos;s Office at{" "}
          <a href="https://ico.org.uk" target="_blank" rel="noopener">
            ico.org.uk
          </a>
          .
        </p>

        <h2>Other sites</h2>
        <p>
          This site links out to retailers constantly. Once you follow a link you&apos;re on their
          site under their rules &mdash; their privacy policy governs what happens next, and The Arch has no control over or responsibility for it.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes, the date at the top changes with it. Material changes will be
          noted on the homepage.
        </p>
      </Prose>
      <Footer />
    </>
  );
}
