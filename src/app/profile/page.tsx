"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState } from "react";
import ProfileHeader from "@/components/ProfileHeader";
import NoFitnessPlan from "@/components/NoFitnessPlan";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Apple, Clock3, Dumbbell } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ProfilePage = () => {
  const { user } = useUser();
  const userId = user?.id as string;
  const allPlans = useQuery(api.plans.getUserPlans, { userId });
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const activePlan = allPlans?.find((plan) => plan.isActive);
  const currentPlan =
    (selectedPlanId ? allPlans?.find((plan) => plan._id === selectedPlanId) : undefined) ??
    activePlan ??
    allPlans?.[0];

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8 md:pt-12">
      <ProfileHeader user={user} />

      {allPlans === undefined ? (
        <div className="rounded-[1.75rem] border border-border bg-card px-6 py-12 text-center text-sm text-muted-foreground">
          Loading your plans…
        </div>
      ) : allPlans.length === 0 ? (
        <NoFitnessPlan />
      ) : (
        <div className="space-y-5">
          <div className="rounded-[1.75rem] border border-border bg-card p-5 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
                  Your library
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.05em]">Saved plans</h2>
              </div>
              <p className="text-sm text-muted-foreground">
                {allPlans.length} {allPlans.length === 1 ? "plan" : "plans"}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {allPlans.map((plan) => {
                const selected = currentPlan?._id === plan._id;
                return (
                  <button
                    key={plan._id}
                    onClick={() => setSelectedPlanId(plan._id)}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                      selected
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {plan.name}
                    {plan.isActive && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-foreground">
                        Current
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {currentPlan && (
            <div className="rounded-[1.75rem] border border-border bg-card p-5 sm:p-7">
              <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
                    Your current focus
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-[-0.05em]">{currentPlan.name}</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentPlan.workoutPlan.schedule.map((day) => (
                    <span
                      key={day}
                      className="rounded-full bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground"
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>

              <Tabs defaultValue="workout" className="mt-5">
                <TabsList className="grid h-auto w-full max-w-sm grid-cols-2 rounded-full bg-background p-1">
                  <TabsTrigger
                    value="workout"
                    className="rounded-full py-2.5 data-[state=active]:bg-foreground data-[state=active]:text-background"
                  >
                    <Dumbbell className="mr-2 size-4" /> Workout
                  </TabsTrigger>
                  <TabsTrigger
                    value="diet"
                    className="rounded-full py-2.5 data-[state=active]:bg-foreground data-[state=active]:text-background"
                  >
                    <Apple className="mr-2 size-4" /> Food plan
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="workout" className="mt-5">
                  <Accordion type="multiple" className="space-y-3">
                    {currentPlan.workoutPlan.exercises.map((exerciseDay) => (
                      <AccordionItem
                        key={exerciseDay.day}
                        value={exerciseDay.day}
                        className="overflow-hidden rounded-2xl border border-border px-4"
                      >
                        <AccordionTrigger className="py-4 text-left hover:no-underline">
                          <span className="flex flex-1 items-center justify-between gap-3 pr-2">
                            <span className="font-semibold">{exerciseDay.day}</span>
                            <span className="text-xs font-medium text-muted-foreground">
                              {exerciseDay.routines.length} exercises
                            </span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-4">
                          <div className="space-y-2">
                            {exerciseDay.routines.map((routine, index) => (
                              <div
                                key={`${routine.name}-${index}`}
                                className="rounded-xl bg-background p-4"
                              >
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                  <h3 className="font-semibold">{routine.name}</h3>
                                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                                    <span className="rounded-full bg-card px-3 py-1.5">
                                      {routine.sets} sets
                                    </span>
                                    <span className="rounded-full bg-card px-3 py-1.5">
                                      {routine.reps} reps
                                    </span>
                                    {routine.duration && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-card px-3 py-1.5">
                                        <Clock3 className="size-3.5" /> {routine.duration}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                {routine.description && (
                                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                    {routine.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </TabsContent>

                <TabsContent value="diet" className="mt-5">
                  <div className="mb-4 flex items-center justify-between rounded-2xl bg-foreground px-5 py-4 text-background">
                    <span className="text-sm text-background/70">Daily calorie target</span>
                    <span className="text-lg font-semibold">{currentPlan.dietPlan.dailyCalories} kcal</span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {currentPlan.dietPlan.meals.map((meal) => (
                      <article key={meal.name} className="rounded-2xl border border-border p-5">
                        <div className="flex items-center gap-2">
                          <span className="grid size-8 place-items-center rounded-lg bg-primary">
                            <Apple className="size-4" />
                          </span>
                          <h3 className="font-semibold">{meal.name}</h3>
                        </div>
                        <ul className="mt-4 space-y-2">
                          {meal.foods.map((food, index) => (
                            <li key={`${meal.name}-${index}`} className="text-sm text-muted-foreground">
                              {food}
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default ProfilePage;
