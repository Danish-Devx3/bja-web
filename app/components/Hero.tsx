import { PillButton, Eyebrow } from "./ui";
import { HeroLandscape } from "./illustrations";
import { ArrowRightIcon, GithubIcon } from "./icons";
import { REPO_URL } from "./site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 sm:pt-16">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Eyebrow className="justify-center">A roadmap for your job search</Eyebrow>

        <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          A roadmap to your
          <br />
          next job, <span className="italic text-primary">for everyone.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-7 text-ink-soft">
          <span className="font-medium text-ink">jobapply</span> scrapes hiring
          emails from LinkedIn Posts and sends a personalized application — with
          your résumé attached — to all of them, in batches. Take it with
          confidence.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PillButton href="#pathways">
            Get directions
            <ArrowRightIcon className="h-4 w-4" />
          </PillButton>
          <PillButton href={REPO_URL} variant="outline" external>
            <GithubIcon className="h-4 w-4" />
            View on GitHub
          </PillButton>
        </div>
      </div>

      {/* signature landscape */}
      <div className="relative mt-6 sm:mt-2">
        <HeroLandscape className="h-auto w-full text-ink/85" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent to-paper"
        />
      </div>
    </section>
  );
}
