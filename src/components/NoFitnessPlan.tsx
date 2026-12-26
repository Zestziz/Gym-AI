import { ArrowUpRight, Dumbbell } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const NoFitnessPlan = () => {
  return (
    <div className="rounded-[1.75rem] border border-border bg-card px-6 py-14 text-center sm:px-10 sm:py-20">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary">
        <Dumbbell className="size-6" />
      </span>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
        Workout plans
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-[-0.05em]">No saved plans yet.</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        Tell us your goal, equipment, and training schedule to create your first weekly workout and
        food plan.
      </p>
      <Button asChild size="lg" className="mt-7 h-12 rounded-full px-6">
        <Link href="/generate-program">
          Build my first plan <ArrowUpRight className="ml-2 size-4" />
        </Link>
      </Button>
    </div>
  );
};

export default NoFitnessPlan;
