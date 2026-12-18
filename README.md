# Wedding invitation

Use Node 24 LTS and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. Run `npm run typecheck`, `npm run lint`, `npm run build` and `npm start` for production checks.

## Before sharing

Edit [wedding.ts](src/config/wedding.ts). Keep the ceremony first, include UTC offsets in event timestamps and set the display time zone. Verify the venue, schedule and Maps destination with the hosts.

Use portrait images in public and update alt text. The two profile views use the left and right halves of the winter portrait. Adjust colors in src/app/globals.css. The invitation is public and indexable, including contact details. Obtain consent before publishing.

## Vercel

Push the project and lockfile to a Git repository. Import it in Vercel as a Next.js project using the repository root and default build settings. Deploy and check the production .vercel.app address. No secrets required. Metadata uses VERCEL_PROJECT_PRODUCTION_URL then VERCEL_URL. Set optional SITE_URL to the full public HTTPS origin and rebuild if automatic detection is unavailable. Test the published URL in WhatsApp before circulating. Check plan eligibility for paid client work.

