import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    title: "Choose a goal",
    description: "Build strength, gain muscle, lose weight, or get back into a routine.",
  },
  {
    number: "02",
    title: "Tell us what you have",
    description: "Share your equipment, training days, session length, and any movement limits.",
  },
  {
    number: "03",
    title: "Get your first plan",
    description: "See a weekly workout schedule, exercise sets and reps, and meal ideas.",
  },
];

const HomePage = () => {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:grid-cols-[1.02fr_0.98fr] md:gap-10 md:pb-28 md:pt-16">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            YOUR TRAINING WEEK, PLANNED
          </p>
          <h1 className="max-w-[12ch] text-[clamp(3.4rem,7.6vw,6.8rem)] font-semibold leading-[0.91] tracking-[-0.075em]">
            A plan for the <span className="text-secondary">days</span> you can train.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Pick a goal, tell us when you can train and what equipment you have. Get a routine built
            around those details.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-sm font-semibold">
              <Link href="/generate-program">
                Make my plan <ArrowUpRight className="ml-2 size-4" />
              </Link>
            </Button>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              How it works <ArrowRight className="size-4" />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-700" /> Gym or home
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-700" /> Your equipment
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-700" /> Your training days
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[36rem] md:ml-auto">
          <div className="absolute -right-3 -top-3 size-24 rounded-full bg-primary sm:-right-5 sm:-top-5 sm:size-32" />
          <div className="relative aspect-[0.91] overflow-hidden rounded-[2rem] bg-[#d5d0c2]">
            <img
              src="https://images.unsplash.com/photo-1697019921949-d5ec698cb6ca?auto=format&fit=crop&w=1800&q=85"
              alt="Athlete preparing for a barbell squat in a gym"
              className="absolute inset-0 size-full object-cover object-[52%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121a15]/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                Gym or home. Start where you are.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-card/70">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
                How it works
              </p>
              <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
                Three steps to your first week.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              No long forms. Just a short conversation about your goals and setup.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
            {steps.map(({ number, title, description }) => (
              <article
                key={number}
                className="border-t-2 border-foreground/10 pt-5 md:border-t-0 md:border-l-2 md:pl-6 md:pt-0"
              >
                <span className="text-sm font-semibold tabular-nums text-secondary">{number}</span>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-primary/35">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between md:py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              No gym membership needed
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              Train with what you have.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Bodyweight, a few dumbbells, or a full gym. Your equipment is part of the plan.
            </p>
          </div>
          <Button asChild size="lg" className="h-12 shrink-0 rounded-full px-6">
            <Link href="/generate-program">
              Build a workout plan <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
