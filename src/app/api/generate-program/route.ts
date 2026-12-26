import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Sign in to save your plan." }, { status: 401 });
  }

  const { transcript } = await request.json();
  if (typeof transcript !== "string" || transcript.trim().length < 40) {
    return NextResponse.json(
      { error: "Talk with the coach a little longer before saving a plan." },
      { status: 400 }
    );
  }

  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!convexUrl) {
    return NextResponse.json({ error: "Plan service is not configured." }, { status: 503 });
  }

  const convexSiteUrl = new URL(convexUrl);
  convexSiteUrl.hostname = convexSiteUrl.hostname.replace(".convex.cloud", ".convex.site");
  const response = await fetch(new URL("/vapi/generate-program", convexSiteUrl), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, transcript }),
    cache: "no-store",
  });
  const result = await response.json();

  return NextResponse.json(result, { status: response.status });
}
