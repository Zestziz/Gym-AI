"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

function ConvexClerkProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}
      appearance={{
        theme: "simple",
        layout: {
          logoPlacement: "none",
          socialButtonsVariant: "blockButton",
          socialButtonsPlacement: "top",
        },
        variables: {
          colorPrimary: "#1b2521",
          colorText: "#1b2521",
          colorTextSecondary: "#6c756e",
          colorBackground: "#fffefa",
          colorInput: "#f4f3ed",
          colorInputForeground: "#1b2521",
          colorBorder: "#dedfd7",
          colorRing: "#8cae49",
          borderRadius: "1rem",
          fontFamily: "var(--font-geist-sans)",
        },
        elements: {
          card: "border-0 bg-transparent p-1 shadow-none",
          headerTitle: "text-2xl font-semibold tracking-tight text-[#1b2521]",
          headerSubtitle: "text-sm text-[#6c756e]",
          socialButtonsBlockButton:
            "h-11 rounded-xl border border-[#dedfd7] bg-white font-medium text-[#1b2521] shadow-none hover:bg-[#f4f3ed]",
          dividerLine: "bg-[#dedfd7]",
          dividerText: "text-[#8a9089]",
          formFieldLabel: "text-sm font-medium text-[#313b34]",
          formFieldInput:
            "h-11 rounded-xl border-[#dedfd7] bg-[#f8f7f2] text-[#1b2521] shadow-none focus:border-[#8cae49] focus:ring-[#8cae49]/20",
          formButtonPrimary:
            "h-11 rounded-xl bg-[#c7eb79] font-semibold text-[#1b2521] shadow-none hover:bg-[#b8dc69]",
          footer: "bg-transparent",
          footerActionText: "text-[#6c756e]",
          footerActionLink: "font-semibold text-[#426b57] hover:text-[#1b2521]",
        },
      }}
      localization={{
        signIn: {
          start: {
            title: "Welcome back to gymtrainer.ai",
            subtitle: "Sign in to pick up where your training left off.",
          },
        },
        signUp: {
          start: {
            title: "Make room for a stronger you",
            subtitle: "Create an account to build your first plan.",
          },
        },
      }}
    >
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

export default ConvexClerkProvider;
