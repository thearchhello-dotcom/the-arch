import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MyList from "@/components/MyList";

/** Where Kit's confirm button lands. Not linked from the site or in the sitemap. */
export const metadata: Metadata = {
  title: "Your list to print",
  description: "Your list from The Arch, ready to print.",
  robots: { index: false, follow: true },
};

export default function MyListPage() {
  return (
    <>
      <div className="print:hidden">
        <Header />
      </div>
      <MyList />
      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}
