"use client";

import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { ArrowUpRight, Dumbbell } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  const { isSignedIn } = useUser();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Gymtrainer.ai home">
          <span className="grid size-9 place-items-center rounded-xl bg-foreground text-primary">
            <Dumbbell className="size-[18px]" strokeWidth={2.4} />
          </span>
          <span className="text-[17px] font-extrabold tracking-[-0.06em]">
            gymtrainer<span className="text-muted-foreground">.ai</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <Link href="/#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </Link>
          {isSignedIn && (
            <Link href="/profile" className="transition-colors hover:text-foreground">
              My plans
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2.5">
          {isSignedIn ? (
            <>
              <Button asChild size="sm" className="rounded-full px-4">
                <Link href="/generate-program">
                  Build a plan <ArrowUpRight className="ml-1 size-4" />
                </Link>
              </Button>
              <UserButton />
            </>
          ) : (
            <>
              <SignInButton>
                <Button variant="ghost" size="sm" className="rounded-full px-4">
                  Sign in
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button size="sm" className="rounded-full px-4">
                  Get started <ArrowUpRight className="ml-1 size-4" />
                </Button>
              </SignUpButton>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
