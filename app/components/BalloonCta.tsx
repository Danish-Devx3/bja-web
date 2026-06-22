import Reveal from "./Reveal";
import { PillButton } from "./ui";
import { BalloonBig } from "./illustrations";
import { ArrowRightIcon } from "./icons";

export default function BalloonCta() {
  return (
    <section className="px-5 py-8 sm:px-8">
      <Reveal>
        <div className="mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-3xl border border-line-strong bg-peach px-6 py-12 sm:px-12 lg:grid-cols-[1fr_auto]">
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              jobapply is here to simplify
              <br className="hidden sm:block" /> your job search.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-ink-soft lg:mx-0">
              Stop sending applications into the void. Find the people who are
              actually hiring, and reach all of them — personally — in one run.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start">
              <PillButton href="#questions" variant="accent">
                Get started
                <ArrowRightIcon className="h-4 w-4" />
              </PillButton>
              <PillButton href="#product" variant="outline">
                See the features
              </PillButton>
            </div>
          </div>

          <BalloonBig className="mx-auto h-56 w-auto sm:h-64 lg:h-72" />
        </div>
      </Reveal>
    </section>
  );
}
