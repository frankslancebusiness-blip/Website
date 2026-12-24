# Rajuu Pest Control Services

A Next.js 15 website for **Rajuu Pest Control Services** (`No. 7/404, Mugappair West, Chennai - 600 037`).

## Run locally

```bash
npm install
npm run dev
```

## Email delivery via Gmail SMTP (or Resend)

Inspection form submissions post to `/api/enquiry` ([app/api/enquiry/route.ts](app/api/enquiry/route.ts)), which emails enquiries to `rajuupestcontrol@gmail.com`:

1. Sign in to `rajuupestcontrol@gmail.com` and enable **2-Step Verification** in Google Account Security.
2. Open [Google App Passwords](https://myaccount.google.com/apppasswords) and create an app password (name it e.g. `Rajuu Website`).
3. Copy `.env.example` to `.env.local` and set `GMAIL_USER` and `GMAIL_APP_PASSWORD`.
4. Restart `npm run dev` and test submitting the form.
