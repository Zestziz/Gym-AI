"use client";

import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import { ArrowLeft, ArrowUpRight, Check, CircleStop, Dumbbell, Mic, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { vapi } from "@/lib/vapi";

type TranscriptMessage = {
  content: string;
  role: string;
};

const GenerateProgramPage = () => {
  const [callActive, setCallActive] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);
  const [callEnded, setCallEnded] = useState(false);
  const [savingPlan, setSavingPlan] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const { user } = useUser();
  const router = useRouter();
  const messageContainerRef = useRef<HTMLDivElement>(null);
  const transcriptRef = useRef<TranscriptMessage[]>([]);

  const savePlan = useCallback(async (transcriptMessages: TranscriptMessage[]) => {
    const transcript = transcriptMessages
      .map(({ role, content }) => `${role === "assistant" ? "Coach" : "User"}: ${content}`)
      .join("\n");
    if (!transcript.trim()) return;

    setSavingPlan(true);
    setSaveError(null);
    try {
      const response = await fetch("/api/generate-program", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "We couldn't save your plan. Please try again.");
      }
      setCallEnded(true);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "We couldn't save your plan.");
    } finally {
      setSavingPlan(false);
    }
  }, []);

  useEffect(() => {
    const handleCallStart = () => {
      setConnecting(false);
      setCallActive(true);
      setCallEnded(false);
      vapi.send({
        type: "add-message",
        message: {
          role: "system",
          content:
            "You are a practical gym and fitness coach. Keep the conversation focused on helping the user build a realistic workout routine. Ask one question at a time and collect their fitness goal, training experience, whether they train at a gym or at home, available equipment, days per week and time per session, injuries or movement limitations, and any exercise preferences. Ask follow-up questions when an answer is unclear. When calling the program generation tool, pass the equipment answer as equipment_access and the available time as session_duration. Use the user's equipment and schedule when suggesting exercises. Do not switch to unrelated topics; briefly redirect unrelated requests back to their fitness plan. Be encouraging and do not diagnose injuries.",
        },
      });
    };

    const handleCallEnd = async () => {
      setCallActive(false);
      setConnecting(false);
      setIsSpeaking(false);
      await savePlan(transcriptRef.current);
    };

    const handleMessage = (message: any) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const nextMessage = { content: message.transcript, role: message.role };
        transcriptRef.current = [...transcriptRef.current, nextMessage];
        setMessages((previous) => [
          ...previous,
          nextMessage,
        ]);
      }
    };

    const handleSpeechStart = () => setIsSpeaking(true);
    const handleSpeechEnd = () => setIsSpeaking(false);

    const handleError = (error: any) => {
      console.error("Gymtrainer voice session error", error);
      setConnecting(false);
      setCallActive(false);
      setIsSpeaking(false);
    };

    vapi
      .on("call-start", handleCallStart)
      .on("call-end", handleCallEnd)
      .on("speech-start", handleSpeechStart)
      .on("speech-end", handleSpeechEnd)
      .on("message", handleMessage)
      .on("error", handleError);

    return () => {
      vapi
        .off("call-start", handleCallStart)
        .off("call-end", handleCallEnd)
        .off("speech-start", handleSpeechStart)
        .off("speech-end", handleSpeechEnd)
        .off("message", handleMessage)
        .off("error", handleError);
    };
  }, [savePlan]);

  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (!callEnded) return;
    const redirectTimer = setTimeout(() => router.push("/profile"), 1500);
    return () => clearTimeout(redirectTimer);
  }, [callEnded, router]);

  const toggleCall = async () => {
    if (callActive) {
      vapi.stop();
      return;
    }

    try {
      setConnecting(true);
      setMessages([]);
      transcriptRef.current = [];
      setCallEnded(false);
      setSaveError(null);
      const fullName = user?.firstName
        ? `${user.firstName} ${user.lastName || ""}`.trim()
        : "There";

      await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!, {
        firstMessage: "Hey! I’m your AI gym coach. What fitness goal are you working toward right now?",
        variableValues: {
          full_name: fullName,
          user_id: user?.id,
        },
      });
    } catch (error) {
      console.error("Could not start the Gymtrainer voice session", error);
      setConnecting(false);
    }
  };

  const statusLabel = isSpeaking
    ? "Coach is speaking"
    : callActive
      ? "Listening to you"
      : connecting
        ? "Connecting"
        : savingPlan
          ? "Saving your plan"
          : callEnded
          ? "Plan complete"
          : "Ready when you are";

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 md:pt-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back home
      </Link>

      <div className="mt-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
          Workout plan
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
          Tell us how you train.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          Share your goal, equipment, available days, and session length. The coach will use those
          details to build your weekly routine.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <article className="flex min-h-[19rem] flex-col justify-between rounded-[1.75rem] bg-foreground p-6 text-background sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-primary text-foreground">
              <Dumbbell className="size-6" strokeWidth={2.2} />
            </span>
            <div
              className={`inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/75 ${
                callActive ? "bg-white/10" : "bg-transparent"
              }`}
            >
              <span
                className={`size-2 rounded-full ${
                  isSpeaking ? "bg-primary" : callActive ? "animate-pulse bg-primary" : "bg-white/40"
                }`}
              />
              {statusLabel}
            </div>
          </div>

          <div className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
              Voice coach
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.05em]">Gymtrainer.ai</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-white/65">
              Answer a few questions about your training. You can stop the conversation at any time.
            </p>
          </div>
        </article>

        <article className="flex min-h-[19rem] flex-col rounded-[1.75rem] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            {user?.imageUrl ? (
              <img
                src={user.imageUrl}
                alt={user.fullName || "Your profile"}
                className="size-11 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-11 place-items-center rounded-full bg-muted">
                <UserRound className="size-5 text-muted-foreground" />
              </span>
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Signed in as
              </p>
              <p className="mt-1 font-semibold">{user?.firstName || "You"}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Before we build your plan
            </p>
            <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              {["Your goal", "Gym or home setup", "Days and time", "Injuries or limits"].map((topic) => (
                <li key={topic} className="flex items-center gap-2.5">
                  <span className="grid size-5 place-items-center rounded-full bg-primary">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      <div className="mt-4 rounded-[1.75rem] border border-border bg-card p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Mic className="size-4 text-secondary" />
              <h2 className="font-semibold">Your conversation</h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {messages.length > 0
                ? "Your answers appear here as you talk."
                : "Start the conversation whenever you're ready."}
            </p>
          </div>
          <Button
            onClick={() => (saveError ? savePlan(transcriptRef.current) : toggleCall())}
            disabled={connecting || savingPlan || callEnded}
            size="lg"
            className={`h-12 w-full rounded-full px-6 text-sm font-semibold sm:w-auto ${
              callActive ? "bg-destructive text-white hover:bg-destructive/90" : ""
            }`}
          >
            {callActive ? (
              <>
                <CircleStop className="mr-2 size-4" /> End conversation
              </>
            ) : savingPlan ? (
              "Building and saving your plan…"
            ) : callEnded ? (
              <>Plan ready <ArrowUpRight className="ml-2 size-4" /></>
            ) : saveError ? (
              "Retry saving plan"
            ) : connecting ? (
              "Connecting…"
            ) : (
              <>
                <Mic className="mr-2 size-4" /> Start talking
              </>
            )}
          </Button>
        </div>

        <div
          ref={messageContainerRef}
          className="mt-5 max-h-72 min-h-24 overflow-y-auto rounded-2xl bg-background p-4 sm:p-5"
        >
          {messages.length === 0 ? (
            <p className="text-sm leading-6 text-muted-foreground">
              Your coach will begin with: <span className="font-medium text-foreground">“What fitness goal are you working toward right now?”</span>
            </p>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className="flex gap-3">
                  <span
                    className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full ${
                      message.role === "assistant" ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <Dumbbell className="size-3.5" />
                    ) : (
                      <UserRound className="size-3.5" />
                    )}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">
                      {message.role === "assistant" ? "Gymtrainer.ai" : "You"}
                    </p>
                    <p className="mt-1 text-sm leading-6">{message.content}</p>
                  </div>
                </div>
              ))}
              {savingPlan && (
                <p className="border-t border-border pt-4 text-sm font-medium text-foreground">
                  Turning your answers into a workout and food plan…
                </p>
              )}
              {callEnded && (
                <p className="border-t border-border pt-4 text-sm font-medium text-emerald-800">
                  Your plan is ready. Opening your profile…
                </p>
              )}
              {saveError && (
                <p role="alert" className="border-t border-border pt-4 text-sm font-medium text-destructive">
                  {saveError} Your answers are still here; retry the save when you&apos;re ready.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GenerateProgramPage;
