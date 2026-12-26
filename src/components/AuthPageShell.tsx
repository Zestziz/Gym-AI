import { ArrowUpRight, CalendarDays, Dumbbell, HeartPulse } from "lucide-react";

type AuthPageShellProps = {
  children: React.ReactNode;
  mode: "sign-in" | "sign-up";
};

const AuthPageShell = ({ children, mode }: AuthPageShellProps) => {
  const isSignUp = mode === "sign-up";
  const details = isSignUp
    ? ["Your training days", "The equipment you have", "Any movement limits"]
    : ["Your saved workout schedule", "Exercise sets and reps", "Your meal suggestions"];

  return (
    <section className="mx-auto grid min-h-[calc(100svh-12rem)] max-w-7xl items-center gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_0.88fr] lg:gap-16 lg:py-12">
      <div className="hidden max-w-xl lg:block">
        <div className="mb-8 flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl bg-foreground text-primary">
            <Dumbbell className="size-[18px]" strokeWidth={2.3} />
          </span>
          <span className="text-base font-extrabold tracking-[-0.06em]">
            gymtrainer<span className="text-muted-foreground">.ai</span>
          </span>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
          {isSignUp ? "Set up your training" : "Your training account"}
        </p>
        <h1 className="mt-4 max-w-lg text-5xl font-semibold leading-[1.02] tracking-[-0.065em]">
          {isSignUp ? "Start with the week you have." : "Pick up where you left off."}
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
          {isSignUp
            ? "Share your goal, your gym setup, and the days you can train. We’ll use that to shape your first routine."
            : "Sign in to see your saved workout schedule, exercise details, and meal suggestions."}
        </p>

        <div className="mt-9 max-w-md border-y border-border">
          {details.map((detail, index) => (
            <div
              key={detail}
              className="flex items-center gap-4 border-b border-border py-3.5 last:border-b-0"
            >
              <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                0{index + 1}
              </span>
              <span className="text-sm font-medium">{detail}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">A little stronger, one week at a time.</p>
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
                {isSignUp ? (
                  <HeartPulse className="size-4 text-foreground" />
                ) : (
                  <CalendarDays className="size-4 text-foreground" />
                )}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                {isSignUp ? "Create account" : "Sign in"}
              </span>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground" />
          </div>
          <div className="px-3 py-4 sm:px-6 sm:py-6">{children}</div>
        </div>
        <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">
          Your training plans are saved to your account.
        </p>
      </div>
    </section>
  );
};

export default AuthPageShell;
