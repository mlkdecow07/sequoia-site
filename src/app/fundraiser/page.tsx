import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Race for Education",
  description:
    "Race for Education is a community fundraiser for Sequoia Christian School. Running After Christian Excellence.",
};

export default function FundraiserPage() {
  const phoneHref = `tel:+1${siteConfig.phone.replace(/\D/g, "")}`;

  return (
    <article className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="type-page-title">RACE FOR EDUCATION</h2>
      <p className="mt-3 text-center font-heading text-lg italic tracking-wide text-teal sm:text-xl">
        Running After Christian Excellence
      </p>

      <div className="mx-auto mt-10 w-full max-w-3xl overflow-hidden shadow-md">
        <div className="relative aspect-[16/9]">
          <Image
            src="/images/events/coming-home-bg.jpg"
            alt="Sequoia trees in a misty forest"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48rem"
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="type-body mx-auto mt-10 max-w-3xl space-y-4">
        <p>
          Each fall, the students and staff of Sequoia Christian School take part in a community
          event called the Race for Education.
        </p>
        <p>
          &ldquo;Running After Christian Excellence&rdquo; (R.A.C.E.) is a community fundraising
          event that encourages family, friends, business associates, and churches to support
          Christian education at Sequoia Christian School. Money raised supports student programs
          and school operations.
        </p>
        <p>Thank you for your support.</p>
      </div>

      <div className="mt-8 text-center">
        <a
          href={siteConfig.donateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded bg-teal px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:bg-teal-dark sm:px-8 sm:py-3 sm:text-sm"
        >
          Donate to the Race for Education
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      </div>

      <section className="mx-auto mt-16 max-w-3xl">
        <h3 className="type-subsection-title text-center">Other ways to give</h3>
        <div className="mt-6 overflow-hidden rounded-xl border border-teal/15 bg-white shadow-sm">
          <ul className="divide-y divide-teal/10">
            <li>
              <Link
                href="/eitc"
                className="block px-5 py-4 font-heading text-sm font-semibold tracking-wide text-teal transition hover:bg-cream sm:text-base"
              >
                EITC
                <span className="mt-1 block font-body text-sm font-normal tracking-normal text-gray-600">
                  Redirect Pennsylvania state income taxes to need-based scholarships.
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <p className="mx-auto mt-12 max-w-3xl text-center text-[10px] tracking-wide text-gray-400 sm:text-xs">
        <span className="whitespace-pre-line">{siteConfig.address}</span>
        {" | "}
        <a href={phoneHref} className="text-teal underline">
          {siteConfig.phone}
        </a>
      </p>
    </article>
  );
}
