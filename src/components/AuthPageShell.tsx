import { ArrowUpRight, CalendarDays, Dumbbell, HeartPulse } from "lucide-react";

type AuthPageShellProps = {
  children: React.ReactNode;
  mode: "sign-in" | "sign-up";
};

const AuthPageShell = ({ children, mode }: AuthPageShellProps) => {
  const isSignUp = mode === "sign-up";

  return (
    <section className="mx-auto grid min-h-[calc(100svh-12rem)] max-w-7xl items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:py-12">
      <div className="relative hidden min-h-[39rem] overflow-hidden rounded-[2rem] bg-[#1b2521] p-9 text-white sm:p-12 lg:flex lg:flex-col lg:justify-between">
        <img
          src="https://images.unsplash.com/photo-1697019921949-d5ec698cb6ca?auto=format&fit=crop&w=1500&q=80"
          alt=""
          className="absolute inset-0 size-full object-cover object-[55%_center] opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101712]/95 via-[#101712]/55 to-[#101712]/25" />

        <div className="relative z-10 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-primary text-foreground">
            <Dumbbell className="size-5" strokeWidth={2.3} />
          </span>
          <span className="text-lg font-extrabold tracking-[-0.06em]">
            gymtrainer<span className="text-white/60">.ai</span>
          </span>
        </div>

        <div className="relative z-10 max-w-lg">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" />
            Your training, your terms
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.06em] sm:text-5xl">
            {isSignUp ? "Build a routine that fits real life." : "Good to have you back."}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/70 sm:text-base">
            {isSignUp
              ? "Start with your goals, the gear you have, and the time you can make. Your plan begins there."
              : "Your goals and your next steps are right where you left them. Pick up at your pace."}
          </p>

          <div className="mt-8 grid gap-3">
            {[
              { icon: HeartPulse, text: "Built around your goals" },
              { icon: Dumbbell, text: "Gym or home equipment" },
              { icon: CalendarDays, text: "A schedule you can stick to" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm font-medium text-white/85">
                <span className="grid size-8 place-items-center rounded-xl bg-white/10">
                  <Icon className="size-4 text-primary" />
                </span>
                {text}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-5 text-xs text-white/60">
          <span>A little stronger, one week at a time.</span>
          <ArrowUpRight className="size-4" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[28rem]">
        <div className="mb-5 text-center lg:hidden">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-foreground text-primary">
            <Dumbbell className="size-5" />
          </span>
          <p className="mt-3 text-sm font-extrabold tracking-[-0.05em]">
            gymtrainer<span className="text-muted-foreground">.ai</span>
          </p>
        </div>
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_22px_70px_rgba(27,37,33,0.10)]">
          <div className="flex items-center justify-between border-b border-border/70 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-xl bg-primary">
                <Dumbbell className="size-4 text-foreground" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                Member access
              </span>
            </div>
            <span className="rounded-full bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              {isSignUp ? "Join us" : "Welcome back"}
            </span>
          </div>
          <div className="px-3 py-4 sm:px-6 sm:py-6">{children}</div>
        </div>
        <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
          Your training details stay in your account.
        </p>
      </div>
    </section>
  );
};

export default AuthPageShell;
