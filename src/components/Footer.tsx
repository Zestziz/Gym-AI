import { Dumbbell } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-foreground text-primary">
            <Dumbbell className="size-4" strokeWidth={2.4} />
          </span>
          <span className="text-sm font-extrabold tracking-[-0.05em]">
            gymtrainer<span className="text-muted-foreground">.ai</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          A little stronger, one week at a time.
        </p>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} gymtrainer.ai</p>
      </div>
    </footer>
  );
};

export default Footer;
