# Chinese General Hospital – Requirements site

Mobile-first site that replaces the paper requirement slips. Patients scan a QR code and see:
- Out-patient requirements (form ACCT/CCS-SD/FO-09)
- In-patient requirements (form ACCT/CCS-SD/FO-08)
- Promissory Note requirements (form ACCT/CCS-SD/FO-07)

Tagalog by default, with an English button and a bigger-text button.
All requirement text is in `lib/content.ts` (edit there when the hospital updates a form).

## Run locally
npm install
npm run dev        # http://localhost:3000

## Check before deploy
npm run typecheck
npm run build

## Deploy
Push to GitHub, then import the repo in Vercel (framework: Next.js, no settings needed).
Point the QR code at the home page URL.
