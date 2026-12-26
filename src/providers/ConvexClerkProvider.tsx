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
          colorPrimary: "#c7eb79",
          colorPrimaryForeground: "#1b2521",
          colorText: "#1b2521",
          colorTextSecondary: "#6c756e",
          colorBackground: "#fffefa",
          colorInput: "#f4f3ed",
          colorInputForeground: "#1b2521",
          colorBorder: "#dedfd7",
          colorRing: "#8cae49",
          borderRadius: "0.8rem",
          fontFamily: "var(--font-geist-sans)",
        },
        elements: {
          card: {
            backgroundColor: "transparent",
            border: "0",
            boxShadow: "none",
            padding: "0.5rem",
          },
          headerTitle: {
            color: "#1b2521",
            fontSize: "1.65rem",
            fontWeight: "650",
            letterSpacing: "-0.045em",
          },
          headerSubtitle: { color: "#6c756e", fontSize: "0.875rem" },
          socialButtonsBlockButton: {
            height: "2.9rem",
            backgroundColor: "#fffefa",
            border: "1px solid #dedfd7",
            borderRadius: "0.85rem",
            boxShadow: "none",
            color: "#1b2521",
            fontWeight: "550",
            transition: "background-color 150ms ease, border-color 150ms ease",
          },
          dividerLine: { backgroundColor: "#dedfd7" },
          dividerText: { color: "#89918b", fontSize: "0.75rem" },
          formFieldLabel: {
            color: "#313b34",
            fontSize: "0.8rem",
            fontWeight: "600",
          },
          formFieldInput: {
            minHeight: "2.9rem",
            backgroundColor: "#f8f7f2",
            border: "1px solid #dedfd7",
            borderRadius: "0.85rem",
            boxShadow: "none",
            color: "#1b2521",
            paddingInline: "0.9rem",
          },
          formButtonPrimary: {
            minHeight: "3rem",
            backgroundColor: "#c7eb79",
            border: "1px solid #b5d968",
            borderRadius: "0.9rem",
            boxShadow: "0 5px 14px rgba(140, 174, 73, 0.16)",
            color: "#1b2521",
            fontSize: "0.9rem",
            fontWeight: "650",
            transition: "background-color 150ms ease, transform 150ms ease",
          },
          footer: { backgroundColor: "transparent" },
          footerActionText: { color: "#6c756e", fontSize: "0.85rem" },
          footerActionLink: { color: "#426b57", fontWeight: "650" },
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
