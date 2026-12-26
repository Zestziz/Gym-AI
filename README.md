# Gymtrainer.ai

Build a workout plan around your goals, available equipment, schedule, and training experience. Gymtrainer.ai uses a voice conversation to collect the details and creates a personalized workout and food plan.

## Features

- Voice-led fitness intake with Vapi
- Workout plan generation with Gemini
- Equipment and session-time-aware routines
- Nutrition plans tailored to dietary restrictions
- User accounts with Clerk
- Saved plans stored in Convex
- Responsive desktop and mobile layouts

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add these browser and local development values to `.env.local`:

   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_VAPI_ASSISTANT_ID=
   NEXT_PUBLIC_VAPI_API_KEY=
   CONVEX_DEPLOYMENT=
   NEXT_PUBLIC_CONVEX_URL=
   ```

3. Log in to Convex and start its development deployment:

   ```bash
   npx convex dev
   ```

4. Set the server-side keys in Convex:

   ```bash
   npx convex env set GEMINI_API_KEY "your-gemini-key"
   npx convex env set CLERK_WEBHOOK_SECRET "your-clerk-webhook-secret"
   ```

5. Start the web app:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Services

- [Clerk](https://clerk.com/) for authentication
- [Convex](https://convex.dev/) for the database and HTTP actions
- [Vapi](https://vapi.ai/) for voice conversations
- [Google AI Studio](https://aistudio.google.com/app/apikey) for a Gemini API key
