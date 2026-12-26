import { UserResource } from "@clerk/types";
import { ArrowUpRight, Dumbbell } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const ProfileHeader = ({ user }: { user: UserResource | null | undefined }) => {
  if (!user) return null;

  return (
    <div className="mb-8 flex flex-col gap-5 rounded-[1.75rem] border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex items-center gap-4">
        {user.imageUrl ? (
          <img
            src={user.imageUrl}
            alt={user.fullName || "Profile"}
            className="size-16 rounded-2xl object-cover sm:size-[4.5rem]"
          />
        ) : (
          <span className="grid size-16 place-items-center rounded-2xl bg-primary text-foreground sm:size-[4.5rem]">
            <Dumbbell className="size-7" />
          </span>
        )}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
            Your training space
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
            Hey, {user.firstName || "there"}.
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{user.primaryEmailAddress?.emailAddress}</p>
        </div>
      </div>
      <Button asChild className="h-11 rounded-full px-5">
        <Link href="/generate-program">
          Make a new plan <ArrowUpRight className="ml-1.5 size-4" />
        </Link>
      </Button>
    </div>
  );
};

export default ProfileHeader;
