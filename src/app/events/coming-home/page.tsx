import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Coming Home",
  description:
    "Coming Home: A celebration of legacy. Save the date Thursday, March 11, 2027 at 6pm at Life Center.",
};

export default function ComingHomePage() {
  return (
    <article className="mx-auto max-w-6xl px-6 py-16">
      <div className="relative mx-auto w-full">
        <Image
          src="/images/events/coming-home-bg.jpg"
          alt=""
          width={1024}
          height={576}
          priority
          aria-hidden
          sizes="(max-width: 1152px) 100vw, 72rem"
          className="h-auto w-full"
        />

        <div className="absolute inset-0 flex items-center justify-center px-6 py-4 text-center text-[#3d3428] sm:px-16 sm:py-8">
          <div>
            <h2 className="font-heading text-3xl tracking-wide sm:text-5xl md:text-6xl">
              COMING HOME
            </h2>
            <p className="mt-1 font-heading text-lg italic tracking-wide sm:mt-2 sm:text-2xl md:text-3xl">
              a celebration of legacy
            </p>
            <p className="mt-3 font-heading text-xs tracking-[0.16em] sm:mt-8 sm:text-base">
              SAVE THE DATE
            </p>
              <div className="mx-auto mt-2 max-w-md italic sm:mt-4">
                <p className="text-xs leading-snug sm:text-sm md:text-base lg:text-lg">
                  Thursday, March 11, 2027
                </p>
                <p className="mt-1 text-xs leading-snug sm:text-sm md:text-base lg:text-lg">
                  6:00 PM
                </p>
              </div>
              <div className="mx-auto mt-3 max-w-md text-[10px] leading-snug tracking-wide text-[#6b5344] sm:mt-6 sm:text-xs">
                <p>Life Center</p>
                <p className="mt-1 whitespace-pre-line">{siteConfig.address}</p>
              </div>
            </div>
          </div>
        </div>
    </article>
  );
}
