import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Dumbbell,
  HeartPulse,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: HeartPulse,
    title: "Start with your goal",
    description: "Build strength, get moving again, or work toward something specific to you.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Set your real-life limits",
    description: "Tell us your equipment, available days, session length, and anything to work around.",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Get a week you can follow",
    description: "A practical workout and food plan made to fit the details you shared.",
  },
];

const HomePage = () => {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:grid-cols-[1.02fr_0.98fr] md:gap-10 md:pb-28 md:pt-16">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            <span className="size-2 rounded-full bg-secondary" />
            Training for your actual life
          </div>
          <h1 className="max-w-[11ch] text-[clamp(3.4rem,7.6vw,6.8rem)] font-semibold leading-[0.91] tracking-[-0.075em]">
            Stronger, on <span className="text-secondary">your</span> terms.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            A workout plan should fit your week, your equipment, and where you&apos;re starting from.
            Tell us what works for you and we&apos;ll build from there.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-sm font-semibold">
              <Link href="/generate-program">
                Build my plan <ArrowUpRight className="ml-2 size-4" />
              </Link>
            </Button>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              See how it works <ArrowDown className="size-4" />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-700" /> Home or gym
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-700" /> Your available time
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="size-4 text-emerald-700" /> Your experience level
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[36rem] md:ml-auto">
          <div className="absolute -right-3 -top-3 size-24 rounded-full bg-primary sm:-right-5 sm:-top-5 sm:size-32" />
          <div className="relative aspect-[0.91] overflow-hidden rounded-[2rem] bg-[#d5d0c2]">
            <img
              src="https://images.unsplash.com/photo-1697019921949-d5ec698cb6ca?auto=format&fit=crop&w=1800&q=85"
              alt="Athlete getting ready for a barbell squat in a gym"
              className="absolute inset-0 size-full object-cover object-[52%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121a15]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                Make room for movement
              </p>
              <p className="mt-2 max-w-sm text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">
                Progress starts with the week you have.
              </p>
            </div>
          </div>
          <div className="absolute -bottom-6 left-4 rounded-2xl border border-border bg-card p-4 shadow-[0_12px_36px_rgba(27,37,33,0.12)] sm:-left-8 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary">
                <Dumbbell className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Made around you
                </p>
                <p className="mt-1 text-sm font-semibold">Your goals. Your schedule.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-card/70">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
                A better place to start
              </p>
              <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
                Less guesswork. More showing up.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
              No perfect routine required. Just a few useful details so your plan feels doable from
              day one.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map(({ number, icon: Icon, title, description }) => (
              <article
                key={number}
                className="rounded-2xl border border-border bg-background p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-muted-foreground">
                    {number}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <div className="grid overflow-hidden rounded-[2rem] bg-foreground text-background md:grid-cols-[0.9fr_1.1fr]">
          <div className="p-7 sm:p-10 md:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Made to fit real life
            </p>
            <h2 className="mt-4 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.06em] sm:text-5xl">
              Your routine can meet you where you are.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-background/65 sm:text-base">
              Training at home with a pair of dumbbells? Getting back into the gym? Working with a
              tight schedule? Start with what you have.
            </p>
            <Button asChild size="lg" className="mt-8 h-12 rounded-full px-6">
              <Link href="/generate-program">
                Talk through your goals <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          <div className="relative min-h-[22rem] bg-[#394d40] p-6 sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(199,235,121,0.19),transparent_42%)]" />
            <div className="relative ml-auto max-w-md rounded-2xl bg-card p-5 text-foreground shadow-2xl sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    A few things we ask
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em]">Your training week</h3>
                </div>
                <span className="grid size-10 place-items-center rounded-xl bg-primary">
                  <CalendarDays className="size-5" />
                </span>
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
                  <span className="text-sm text-muted-foreground">Days you can train</span>
                  <span className="text-sm font-semibold">Your call</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
                  <span className="text-sm text-muted-foreground">Time per session</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <Clock3 className="size-4 text-secondary" /> What fits
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
                  <span className="text-sm text-muted-foreground">Equipment</span>
                  <span className="text-sm font-semibold">Gym or home</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
