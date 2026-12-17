import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Coming Home",
  description:
    "Coming Home: A celebration of legacy. Save the date Thursday, March 11, 2027 at 6pm at Life Center.",
};

export default function ComingHomePage() {
  return (
    <article className="mx-auto max-w-6xl px-6 py-16">
      <Image
        src="/images/events/coming-home-poster.jpg"
        alt="Coming Home: A celebration of legacy. Save the date Thursday, March 11, 2027, 6:00 PM, at Life Center."
        width={731}
        height={1024}
        priority
        sizes="(max-width: 672px) 100vw, 42rem"
        className="mx-auto h-auto w-full max-w-2xl"
      />
    </article>
  );
}
