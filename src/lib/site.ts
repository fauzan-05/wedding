const domain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const site = new URL(
  process.env.SITE_URL ||
    (domain ? "https://" + domain : "http://localhost:3000"),
);
